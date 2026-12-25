// Telefono del giocatore: si collega, manda i tocchi, disegna quello che dice il tavolo.
import { icon, langPick, langSheet, me, paint, toast, untoast } from './ui.js';
import { T, deviceLang, known, lang, localize, setLang } from './i18n.js';
import { autofit, fit } from './fit.js';

const $ = id => document.getElementById(id), store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* navigazione privata */ } } };
// crypto.randomUUID non esiste sulle pagine http, getRandomValues sì.
let token = store.get('baccano-token');
if (!token) { token = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''); store.set('baccano-token', token); }
setLang(known(store.get('baccano-lingua')) ?? deviceLang());
let ws, name = store.get('baccano-nome') || '', stop = false, wait = 500, retry, lastPhase;

const send = o => ws?.readyState === 1 && ws.send(JSON.stringify(o));
const act = (a, v) => { if (ws?.readyState !== 1) return toast(T.waitLink); send({ a, v }); navigator.vibrate?.(15); };
const join = () => send({ join: { token, name, lang: lang() } });
function form(err) {
  $('join').hidden = false; $('view').hidden = $('me').hidden = $('mission').hidden = true;
  $('name').value ||= name; $('join-err').textContent = err || ''; $('join-err').hidden = !err; fit();
}
function final(x) { stop = true; ws.close(); $('join').hidden = $('me').hidden = $('mission').hidden = true; $('view').hidden = false; paint($('view'), [{ t: 'big', x }, { t: 'p', x: T.back }], act); }
function connect() {
  clearTimeout(retry); if (stop || ws?.readyState === 0 || ws?.readyState === 1) return;
  const s = ws = new WebSocket(`ws://${location.host}/ws`);
  s.onopen = () => { wait = 500; untoast(); join(); };
  s.onmessage = e => {
    if (s !== ws) return;
    const m = JSON.parse(e.data);
    if (m.dup) return final(T.otherTab);
    if (m.kick) return final(T.kicked);
    if (m.toast) return toast(m.toast);
    if (m.err) return form(m.err);
    if (m.who) return name ? join() : form();
    if (!m.v) return;
    $('join').hidden = true; $('view').hidden = $('me').hidden = false;
    me(m.v, act); const hot = m.v.b.some(b => b.hot), was = $('view').querySelector('.btn.lg');
    if (paint($('view'), m.v.b, act) && hot && !was) navigator.vibrate?.([60, 40, 60]);
    if (m.v.phase !== lastPhase) { lastPhase = m.v.phase; scrollTo(0, 0); }
  };
  s.onclose = () => { if (stop || s !== ws) return; toast(T.lost, 0); retry = setTimeout(connect, wait); wait = Math.min(wait * 1.6, 4000); };
}
$('join').addEventListener('submit', e => { e.preventDefault(); const n = $('name').value.trim(); if (!n) return $('name').focus(); name = n; store.set('baccano-nome', n); if (ws?.readyState === 1) join(); else connect(); });
setInterval(() => send({ ping: 1 }), 8000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { send({ ping: 1 }); connect(); } });
addEventListener('online', connect);
function language(l) {
  if (l) { setLang(l); store.set('baccano-lingua', l); send({ lang: l }); $('join-err').hidden = true; }
  localize(); $('lang').replaceChildren(langPick(language)); fit();
}
$('me-lang').append(icon('globe')); $('me-lang').onclick = () => langSheet(language);
language();
if (!name) form();
connect(); autofit();
