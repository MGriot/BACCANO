// Tavolo: qui gira la stanza. Il ponte di rete (relay) porta i messaggi dei telefoni.
import { Room, LOCAL, catalog } from './room.js';
import { el, icon, langName, langPick, langSheet, me, paint, rules, sheet as dialog, toast } from './ui.js';
import { T, deviceLang, known, localize } from './i18n.js';
import { autofit, fit } from './fit.js';
import { play, say } from './sound.js';
import qrcode from '../vendor/qrcode.mjs';

const $ = id => document.getElementById(id), key = new URLSearchParams(location.search).get('k'), native = window.Native;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const pref = { voice: true, sound: true, ...load('baccano-pref', {}) };
const startLang = known(load('baccano-lingua-tavolo', null) ?? load('baccano-lingua', null)) ?? deviceLang();
let ws, tab = 'table', info = null, net = null, spot = null, lastPhase;

const room = new Room({
  send: (cid, o) => { if (ws?.readyState === 1) { ws.send(`s|${cid}|${JSON.stringify(o)}`); if (o.kick || o.dup) setTimeout(() => ws.send(`k|${cid}`), 300); } },
  onHost: draw,
  onFx: (k, x) => k === 'say' ? pref.voice && say(x) : k === 'toast' ? toast(x) : pref.sound && play(k),
});
const old = load('baccano-punti', null);
if (old && Date.now() - old.at < 3 * 3600e3) old.p.forEach(([t, s]) => room.memory.set(t, s));

function connect() {
  const s = ws = new WebSocket(`ws://${location.host}/ws?host=${key}`);
  s.onopen = () => { if (lastPhase === undefined) room.render(); };
  s.onmessage = e => {
    const m = e.data, a = m.indexOf('|'), b = m.indexOf('|', a + 1), cid = +m.slice(a + 1, b < 0 ? undefined : b);
    if (m[0] === 'm') room.message(cid, m.slice(b + 1)); else if (m[0] === 'c') room.close(cid); else room.send(cid, { who: 1 });
  };
  s.onclose = e => { if (e.code === 4003 || e.code === 4001) return toast(T.otherWindow, 0); setTimeout(connect, 800); };
}
const act = (a, v) => a.startsWith('ctl:') ? room.hostAction(a.slice(4), v) : room.act(LOCAL, a, v);

function draw(v) {
  const lobby = v.phase === 'lobby', local = !!v.local;
  if (v.phase !== lastPhase) { if (v.phase === 'game' && lastPhase !== undefined) tab = 'table'; if (v.phase === 'vote') tab = 'mine'; lastPhase = v.phase; scrollTo(0, 0); }
  document.body.classList.toggle('with-tabs', local && !lobby); $('tabs').hidden = !local || lobby;
  const mine = local && !lobby && tab === 'mine';
  $('lobby').hidden = !lobby; $('table').hidden = lobby || mine; $('mine').hidden = !mine;
  for (const b of $('tabs').children) b.setAttribute('aria-pressed', String(b.dataset.tab === tab));
  if (lobby) {
    $('count').textContent = v.roster.length ? T.playersN(v.n) : T.nobodyYet;
    $('roster').replaceChildren(...v.roster.map(p => el('button', { className: 'chip' + (p.on ? '' : ' off'), type: 'button', title: T.manage(p.n), on: { click: () => manage(p) } }, p.n, el('span', {}, String(p.s)))));
    $('roster').querySelectorAll('.chip').forEach((c, i) => c.style.setProperty('--chip', `var(--player-${v.roster[i].c})`));
    $('me-too').hidden = local; $('news').textContent = v.news; $('news').hidden = !v.news;
    for (const c of document.querySelectorAll('[data-opt]')) c.checked = v.opt[c.dataset.opt];
    paint($('games'), [{ t: 'games', n: v.n, list: catalog }], act); fit($('lobby'));
  } else { $('game-name').textContent = v.gid ? T.games[v.gid].name : T.vote; $('rules').hidden = !v.gid; $('rules').onclick = () => rules(v.gid); paint($('stage'), v.b, act); }
  if (local && !lobby) { me(v.local, act); if (mine) paint($('view'), v.local.b, act); }
  const io = room.players.get(LOCAL);
  save('baccano-punti', { at: Date.now(), io: io && !io.gone ? { n: io.name, s: io.score } : null, p: [...room.players.values()].filter(p => p.token).map(p => [p.token, p.score]) });
}

// Invito: indirizzo, QR e aiuto quando manca la rete
const qr = text => { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(), ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path'); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; s.setAttribute('viewBox', `-1 -1 ${n + 2} ${n + 2}`); s.setAttribute('shape-rendering', 'crispEdges'); p.setAttribute('d', d); s.append(p); return s; };
const wifiText = s => `WIFI:T:WPA;S:${s.ssid.replace(/([\\;,:"])/g, '\\$1')};P:${s.pass.replace(/([\\;,:"])/g, '\\$1')};;`;
const code = (label, text) => el('div', { className: 'qr', role: 'img', 'aria-label': label }, qr(text));
const step = (title, qr, ...text) => el('div', { className: 'step' }, el('h2', {}, title), qr, el('div', { className: 'stack' }, text));
function inviteBlocks() {
  const list = info?.nets ?? [], cur = list.find(n => n.ip === net) ?? list[0];
  if (!cur) return [el('p', { className: 'big' }, T.noNet), el('p', {}, T.noNetSub), el('button', { className: 'btn', type: 'button', on: { click: help } }, T.makeNet)];
  const url = `http://${cur.ip}:${info.port}`;
  return [
    spot && step(T.step1, code(T.qrWifi, wifiText(spot)), el('p', {}, T.netInfo(spot.ssid, spot.pass))),
    step(spot ? T.step2 : T.scan, code(T.qrGame(url), url), el('p', { className: 'address fit', 'data-grow': 1.4 }, url.replace('http://', '')), !spot && el('p', { className: 'muted' }, T.sameNet)),
    el('button', { className: 'btn ghost sm', type: 'button', on: { click: help } }, T.noOpen)];
}
let shown = '';
function invite(force) { const s = JSON.stringify([info, net, spot]); if (s === shown && !force) return; shown = s; $('invite').replaceChildren(...inviteBlocks().filter(Boolean)); fit($('invite')); }
async function refresh() { try { info = await (await fetch(`/info?k=${key}`)).json(); invite(); } catch { /* riprova al giro dopo */ } }

function help() {
  const go = (label, what) => native?.open && el('button', { className: 'btn secondary', type: 'button', on: { click: () => native.open(what) } }, label);
  const list = info?.nets ?? [], firewall = !native?.hotspot;
  dialog(el('h2', {}, T.helpTitle), el('p', {}, T.help1),
    firewall && el('p', {}, T.helpFirewall),
    list.length > 1 && el('label', { className: 'field' }, T.helpNet, el('select', { className: 'input', on: { change: e => { net = e.target.value; invite(true); } } }, list.map(n => el('option', { value: n.ip, selected: n.ip === (net ?? list[0].ip) }, `${n.name} (${n.ip})`)))),
    el('h2', {}, T.helpNoWifi),
    native?.hotspot && el('p', {}, T.helpOwn),
    native?.hotspot && el('button', { className: 'btn', type: 'button', on: { click: () => { $('dlg').close(); toast(T.making, 0); native.hotspot(); } } }, T.helpOwnGo),
    el('h3', {}, 'Hotspot'), el('p', {}, native?.hotspot ? T.helpSpotPhone : T.helpSpotPc), go(T.openSpot, 'tether'),
    el('h3', {}, 'Bluetooth'), el('p', {}, native?.hotspot ? T.helpBtPhone : T.helpBtPc), go(T.openBt, 'bluetooth'),
    el('p', { className: 'muted small' }, T.helpAuto));
}
window.onHotspot = r => { if (r.error) return toast(r.error, 6000); spot = r; net = r.ip || null; toast(T.netReady); refresh().then(() => invite(true)); };
window.onHotspotStop = () => { spot = null; net = null; refresh(); };
function manage(p) { dialog(el('h2', {}, p.n), el('p', {}, p.on ? T.hasPoints(p.s) : T.offline), el('button', { className: 'btn danger', type: 'button', on: { click: () => { room.kick(p.id); $('dlg').close(); } } }, T.kick)); }

$('show-invite').onclick = () => dialog(...inviteBlocks());
$('quit').onclick = () => room.quit(); $('random').onclick = () => room.hostAction('random'); $('vote').onclick = () => room.hostAction('vote');
$('me-too').onclick = () => {
  const i = el('input', { className: 'input', maxLength: 16, placeholder: T.yourName, value: load('baccano-io', '') }), err = el('p', { className: 'error', role: 'alert' });
  dialog(el('h2', {}, T.askName), el('p', {}, T.twoScreens), el('form', { className: 'stack', on: { submit(e) { e.preventDefault(); const bad = room.addLocal(i.value); if (bad) { err.textContent = bad; return; } save('baccano-io', i.value.trim()); $('dlg').close(); } } }, i, err, el('button', { className: 'btn' }, T.meTooGo)));
  i.focus();
};
$('tabs').onclick = e => { if (e.target.dataset.tab) { tab = e.target.dataset.tab; room.render(); scrollTo(0, 0); } };
// Impostazioni: lingua per prima, poi gli interruttori. A partita in corso la lingua resta quella con cui è cominciata.
function settings() {
  const turn = (label, on, change, opt) => el('label', { className: 'check switch' }, el('span', {}, label), el('input', { type: 'checkbox', role: 'switch', checked: on, 'data-opt': opt, on: { change } }));
  const pf = (k, label) => turn(label, pref[k], e => { pref[k] = e.target.checked; save('baccano-pref', pref); }), opt = (k, label) => turn(label, room.opt[k], () => room.setOpt(k), k), playing = room.phase === 'game';
  dialog(el('h2', {}, T.settings), el('h3', {}, T.language),
    !playing && langPick(l => { language(l); settings(); document.querySelector('#dlg .langs [aria-pressed="true"]')?.focus(); }), el('p', { className: 'muted small' }, playing ? T.langLater : T.langNote),
    el('div', { className: 'switches' }, pf('sound', T.optSound), pf('voice', T.optVoice), opt('long', T.optLong), opt('missions', T.optMissions), opt('spicy', T.optSpicy), opt('rgb', T.optRgb)),
    el('button', { className: 'btn danger sm', type: 'button', on: { click: () => { room.hostAction('zero'); $('dlg').close(); toast(T.zeroed); } } }, T.zero));
}
$('settings-btn').onclick = $('table-settings').onclick = settings; $('table-settings').append(icon('sliders'));
$('lang-btn').onclick = () => langSheet(language);
setInterval(() => room.sweep(), 5000); setInterval(refresh, 5000);
function language(l) {
  if (room.phase === 'game') return;
  room.setLang(l); save('baccano-lingua-tavolo', l); localize(); invite(true);
  $('lang-btn').replaceChildren(icon('globe'), langName()); $('lang-btn').setAttribute('aria-label', `${T.language}: ${langName()}`);
  $('settings-btn').replaceChildren(icon('sliders'), el('span', { className: 'label' }, T.settings)); $('settings-btn').setAttribute('aria-label', T.settings); fit();
}
refresh(); connect(); language(startLang); autofit();
// Se la pagina si è riavviata, chi giocava da qui ritrova posto e punti come gli altri.
if (old?.io && Date.now() - old.at < 3 * 3600e3 && !room.addLocal(old.io.n)) { room.players.get(LOCAL).score = old.io.s; room.render(); }
