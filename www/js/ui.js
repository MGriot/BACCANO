// Disegna i blocchi descritti dai giochi. Cambia solo quelli diversi, così chi sta scrivendo non perde il testo.
import { fit } from './fit.js';
import { LANGS, T, lang } from './i18n.js';
import { FAMILIES, KIND } from './kinds.js';
import { COLS, DIALS, TILES, tileName } from './colour.js';

export function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === false || v === null) continue;
    if (k === 'on') for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f);
    else if (k === 'fill') e.style.setProperty('--fill', v);
    else if (k === 'chip') e.style.setProperty('--chip', `var(--player-${v})`);
    else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat().filter(x => x !== null && x !== undefined && x !== false));
  return e;
}
const NS = 'http://www.w3.org/2000/svg', ICONS = {
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c3 3 4 6.5 4 10s-1 7-4 10c-3-3-4-6.5-4-10s1-7 4-10z',
  sliders: 'M3 7h9M18 7h3M3 17h3M12 17h9M12 4h6v6h-6zM6 14h6v6H6z',
};
export function icon(name) {
  const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'icon'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICONS[name]); s.append(p); return s;
}
// Il nome di un gioco come un manifesto: poche righe, ognuna larga quanto il foglio. Si sceglie il taglio con la riga più lunga più corta.
export function lines(name) {
  const w = name.split(' '), cut = (i, k) => k === 1 ? [[w.slice(i).join(' ')]] : w.slice(i + 1).flatMap((_, j) => i + 1 + j + k - 1 <= w.length ? cut(i + 1 + j, k - 1).map(r => [w.slice(i, i + 1 + j).join(' '), ...r]) : []);
  const best = k => cut(0, k).sort((a, b) => Math.max(...a.map(x => x.length)) - Math.max(...b.map(x => x.length)))[0], long = l => Math.max(...l.map(x => x.length));
  if (w.length < 2) return [name];
  const two = best(2), three = w.length > 2 && long(two) > 11 ? best(3) : null;
  return three && long(three) < long(two) ? three : two;
}
const poster = name => el('span', { className: 'name' }, lines(name).flatMap((x, i) => [i ? ' ' : null, el('span', { className: 'fit', 'data-grow': 1.9 }, x)]));
let family = 'all'; // filtro scelto: resta quando l'elenco si ridisegna
const tint = (c, className = 'tint') => el('span', { className, style: 'background:' + c });
const LETTERS = 'ABCDEFGH', E = {
  h: b => el('h2', {}, b.x),
  p: b => el('p', { className: b.m ? 'muted' : '' }, b.x),
  big: b => el('div', { className: 'stack' + (b.win ? ' win' : b.c ? ' you' : ''), chip: b.c }, el('p', { className: 'big' }, b.x), b.sub && el('p', {}, b.sub)),
  secret(b) {
    const t = el('span', { className: 'big' }), s = el('span', { className: 'muted' });
    const set = o => { btn.classList.toggle('open', o); btn.setAttribute('aria-pressed', o); t.textContent = o ? b.x : T.tapSee; s.textContent = o ? b.sub : T.tapHide; };
    const btn = el('button', { className: 'secret', type: 'button', on: { click: () => set(!btn.classList.contains('open')) } }, t, s); set(false); return btn;
  },
  opts: (b, act) => el('div', { className: 'opts' + (b.two ? ' two' : '') }, b.o.map(([v, label, x = {}], i) =>
    el('button', {
      type: 'button', className: (b.hot ? 'btn lg' : 'opt') + (b.huge ? ' huge' : '') + (x.hit ? ' hit' : ''), disabled: b.off || x.off, 'aria-pressed': b.hot ? null : String(b.sel === v), on: { click: () => act(b.a, v) },
    }, b.keys && el('span', { className: 'key k' + i % 4 }, LETTERS[i] ?? ''), x.c && el('span', { className: 'dot', chip: x.c }, label[0]), x.tint && tint(x.tint),
      el('span', {}, label, x.by && el('span', { className: 'small', style: 'display:block' }, x.by)), x.n > 0 && el('span', { className: 'n' }, String(x.n))))),
  ctl: (b, act) => el('div', { className: 'ctl' }, b.o.map(([a, label, cls = '', v]) => el('button', { type: 'button', className: 'btn ' + cls, on: { click: () => act('ctl:' + a, v) } }, label))),
  time(b) {
    const end = performance.now() + b.ms, i = el('i'), s = el('span', { role: 'timer' }), e = el('div', { className: 'time' }, i, s);
    const step = () => { const left = Math.max(0, end - performance.now()); s.textContent = Math.ceil(left / 1000); i.style.transform = `scaleX(${left / b.tot})`; if (!e.isConnected && e.seen) clearInterval(t); e.seen = e.isConnected; };
    const t = setInterval(step, 100); step(); return e;
  },
  rows: b => { const max = Math.max(1, ...b.rows.map(r => +r[2] || 0)); return el('ul', { className: 'rows' + (b.bar ? ' bars' : '') }, b.rows.map(([n, mid, v, c]) => el('li', { fill: b.bar && Math.max(0, v) / max, className: b.bar && v === max ? 'first' : '' }, c ? el('span', { className: 'dot', chip: c }, n[0]) : v === undefined ? el('b', {}, n) : el('span'), v === undefined ? el('span', {}, mid) : el('span', {}, el('b', {}, n), mid && el('span', { className: 'muted small' }, ' ' + mid)), v !== undefined && el('b', {}, String(v))))); },
  scale(b) {
    const s = el('div', { className: 'scale' }), g = el('span', { className: 'goal' }); g.style.left = b.goal[0] + '%'; g.style.width = b.goal[1] + '%'; s.append(g);
    b.pins.forEach(([n, x, c], k) => { const q = el('span', { className: 'pin dot', chip: c, title: n }, n.slice(0, 2)); q.style.left = Math.min(97, Math.max(3, x)) + '%'; q.style.bottom = (k % 2) * 32 + 'px'; s.append(q); });
    return el('div', { role: 'img', 'aria-label': T.scaleAria(b.l, b.r) }, s, el('div', { className: 'ends' }, el('span', {}, b.l), el('span', {}, b.r)));
  },
  range(b, act) {
    const show = b.max <= 10, out = el('output', { className: 'big' }), r = el('input', { type: 'range', className: 'range', 'aria-label': T.scaleAria(b.l, b.r) });
    r.min = b.min; r.max = b.max; r.value = b.v ?? Math.round((b.min + b.max) / 2);
    const set = () => { out.textContent = r.value; }; r.addEventListener('input', set); set();
    return el('div', { className: 'stack' }, show && out, r, el('div', { className: 'ends' }, el('span', {}, b.l), el('span', {}, b.r)),
      el('button', { type: 'button', className: 'btn lg', on: { click: () => act(b.a, +r.value) } }, b.v === undefined ? T.send : T.changeAnswer), b.v !== undefined && el('p', { className: 'muted' }, T.answerSent));
  },
  in(b, act) {
    const f = Array.from({ length: b.n }, (_, i) => el('input', { className: 'input', maxLength: b.max, placeholder: b.ph, 'aria-label': b.n > 1 ? T.nth(b.ph, i + 1, b.n) : b.ph, autocomplete: 'off', enterKeyHint: i < b.n - 1 ? 'next' : 'done' }));
    return el('form', { className: 'stack', on: { submit(e) { e.preventDefault(); const empty = f.find(x => !x.value.trim()); if (empty) return empty.focus(); act(b.a, f.map(x => x.value)); } } }, f, el('button', { className: 'btn lg' }, b.go));
  },
  photoin(b, act) {
    let src = null; const img = el('img', { className: 'preview', alt: T.yourPhoto, hidden: true }), err = el('p', { className: 'error', role: 'alert' }), name = el('input', { className: 'input', maxLength: 40, placeholder: T.whatIsIt, 'aria-label': T.whatIsIt });
    const pick = el('input', { type: 'file', accept: 'image/*', className: 'sr', id: 'pick', on: { async change() {
      err.textContent = ''; const file = pick.files[0]; if (!file) return;
      try { src = await shrink(file); img.src = src; img.hidden = false; } catch { err.textContent = T.photoBad; }
    } } });
    return el('form', { className: 'stack', on: { submit(e) { e.preventDefault(); if (!src) { err.textContent = T.photoFirst; return; } if (!name.value.trim()) return name.focus(); act(b.a, { src, x: name.value }); } } },
      pick, el('label', { className: 'btn secondary', htmlFor: 'pick' }, T.photoPick), img, name, err, el('button', { className: 'btn lg' }, T.photoSend), el('p', { className: 'muted small' }, T.photoPrivacy));
  },
  photo(b) {
    const c = el('canvas', { className: 'photo', role: 'img', 'aria-label': T.photoGuess }), im = new Image();
    im.onload = () => { const n = b.px || im.width; c.width = c.height = n; c.style.imageRendering = b.px ? 'pixelated' : 'auto'; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, n, n); };
    im.src = b.src; return c;
  },
  ticket: (b, act) => el('div', { className: 'ticket', role: 'group', 'aria-label': T.ticket }, b.rows.flat().map(n => n ? el('button', { type: 'button', 'aria-pressed': String(b.on.includes(n)), on: { click: () => act(b.a, n) } }, String(n)) : el('span'))),
  board: b => el('div', { className: 'board', role: 'img', 'aria-label': T.drawn(b.on.join(', ')) }, Array.from({ length: 90 }, (_, i) => el('span', { className: b.on.includes(i + 1) ? 'on' : '' }, String(i + 1)))),
  cards: (b, act) => el('div', { className: 'cards' }, b.cards.map(c => el(b.a ? 'button' : 'span', { className: 'card' + (c.dead ? ' dead' : '') + (c.mine ? ' mine' : ''), type: b.a && 'button', on: b.a && { click: () => act(b.a, c.v) } }, el('i', { 'aria-hidden': 'true' }, c.e), el('span', {}, c.x), c.sub && el('span', { className: 'muted' }, c.sub)))),
  // Colori: quello da raggiungere e, accanto, quello ottenuto.
  tints: b => el('ul', { className: 'tints' }, b.list.map(x => el('li', {}, el('div', { className: 'pair' }, tint(x.g, ''), x.c && tint(x.c, '')), (x.s || x.n) && el('p', {}, x.n && el('span', {}, x.n), x.s && el('b', {}, x.s))))),
  // Tessere trasparenti: accanto al bersaglio si sovrappongono tutte, verso destra se ne vede una in meno per volta.
  mix: b => el('div', {}, el('div', { className: 'mix', role: 'img', 'aria-label': T.layers(b.l.length, b.max) }, tint(b.g, ''), el('span', { className: 'pile' }, b.l.map((c, k) => { const i = tint(c, ''); i.style.width = 100 - (b.l.length - 1 - k) * 50 / b.max + '%'; return i; }))),
    el('div', { className: 'ends' }, el('span', {}, T.tintGoal), el('span', {}, T.layers(b.l.length, b.max)))),
  dial(b, act) {
    const { max, from, hex } = DIALS[b.mode], v = [...from], out = tint('', 'swatch'), names = b.mode === 'rgb' ? T.dialsRgb : T.dials;
    const bars = max.map(() => el('i', { 'aria-hidden': 'true' })), stops = max.map((m, k) => Array.from({ length: m === 360 ? 13 : 5 }, (_, i) => i * m / (m === 360 ? 12 : 4)));
    const set = () => { out.style.background = hex(v); bars.forEach((e, k) => { e.style.background = `linear-gradient(to right, ${stops[k].map(x => hex(v.map((y, j) => j === k ? x : y))).join(',')})`; }); };
    set();
    return el('div', { className: 'stack dial' }, out, names.map((label, k) => {
      const r = el('input', { type: 'range', className: 'range', min: 0, max: max[k], on: { input() { v[k] = +r.value; set(); }, change: () => act(b.a, v) } }); r.value = v[k];
      return el('label', {}, label, bars[k], r);
    }));
  },
  palette: (b, act) => el('div', { className: 'palette', role: 'group', 'aria-label': T.paletteAria, style: `--cols:${COLS}` }, TILES.map((c, k) => {
    const pins = b.pins?.filter(x => x[1] === k) ?? [], who = pins.map(x => x[0]).join(', ');
    return el(b.a ? 'button' : 'span', { type: b.a && 'button', className: k === b.goal ? 'goal' : '', style: 'background:' + c, title: who || null, 'aria-label': b.a || who || k === b.goal ? [tileName(k), k === b.goal && T.tintGoal, who].filter(Boolean).join(', ') : null, role: b.a ? null : 'img', 'aria-hidden': b.a || who || k === b.goal ? null : 'true', 'aria-pressed': b.a && String(b.sel === k), on: b.a && { click: () => act(b.a, k) } },
      pins.length > 0 && el('span', { className: 'dot', chip: pins[0][2] }, pins.length > 1 ? String(pins.length) : pins[0][0][0]));
  })),
  check: (b, act) => el('label', { className: 'check' }, el('input', { type: 'checkbox', checked: b.on, on: { change: () => act(b.a) } }), b.x),
  forbid: b => el('div', { className: 'forbid' }, el('p', { className: 'big' }, b.x), el('ul', { 'aria-label': T.forbidden }, b.no.map(x => el('li', {}, x)))),
  games(b, act) {
    const wall = el('div', { className: 'games' }, b.list.map(g => {
      const need = g.min - b.n, x = T.games[g.id], few = need > 0 && b.n > 0;
      return el('button', { type: 'button', className: `game poster ${KIND[g.id]}` + (few ? ' few' : ''), 'data-kind': KIND[g.id], on: { click: () => rules(g.id, need > 0 ? null : () => act('ctl:start', g.id)) } },
        poster(x.name), el('span', { className: 'how small' }, x.how), el('span', { className: 'need' }, need > 0 ? T.needN(g.min) : T.fromN(g.min)));
    }));
    const pick = k => { family = k; for (const c of bar.children) c.setAttribute('aria-pressed', String(c.dataset.kind === k)); for (const t of wall.children) t.hidden = k !== 'all' && t.dataset.kind !== k; if (wall.isConnected) fit(wall); };
    const bar = el('div', { className: 'filters', role: 'group', 'aria-label': T.pickGame }, ['all', ...FAMILIES].map(k => el('button', { type: 'button', className: 'filter ' + k, 'data-kind': k, on: { click: () => pick(k) } }, T.kinds[k])));
    pick(family); return el('div', { className: 'stack' }, bar, wall);
  },
};
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = url; await im.decode();
    const s = Math.min(im.naturalWidth, im.naturalHeight), c = el('canvas'); c.width = c.height = 560;
    c.getContext('2d').drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, 0, 0, 560, 560);
    return c.toDataURL('image/jpeg', .8);
  } finally { URL.revokeObjectURL(url); }
}
const sig = b => lang() + JSON.stringify(b.t === 'time' ? { t: b.t, k: b.k } : b);
export function paint(box, blocks, act) {
  const old = [...box.children]; let changed = false;
  blocks.forEach((b, i) => {
    const s = sig(b); if (old[i]?.sig === s) return;
    const e = E[b.t](b, act); e.sig = s; changed = true;
    old[i] ? old[i].replaceWith(e) : box.append(e);
  });
  for (const e of old.slice(blocks.length)) { e.remove(); changed = true; }
  if (changed) fit(box);
  return changed;
}
// Finestra unica della pagina: regole, inviti, aiuto.
export function sheet(...kids) {
  const d = document.getElementById('dlg');
  const all = kids.filter(Boolean), foot = k => k.classList.contains('foot');
  document.getElementById('dlg-body').replaceChildren(...all.filter(k => !foot(k)), el('div', { className: 'sheet-foot' }, all.filter(foot), el('button', { className: 'btn secondary', type: 'button', on: { click: () => d.close() } }, T.close)));
  d.onclick = e => { if (e.target === d) d.close(); };
  if (!d.open) d.showModal(); d.scrollTop = 0; fit(d);
}
// Regole complete di un gioco. Con "go" si può anche farlo partire da qui.
export function rules(id, go) {
  const g = T.games[id];
  sheet(el('h2', { className: 'poster ' + KIND[id] }, poster(g.name)), el('p', { className: 'lead' }, g.how), el('ol', { className: 'rules' }, g.rules.map(x => el('li', {}, x))),
    go && el('button', { className: 'btn foot', type: 'button', on: { click: () => { document.getElementById('dlg').close(); go(); } } }, T.play));
}
// Scelta della lingua: un tocco, ogni lingua scritta col suo nome. La pagina decide che cosa farne.
export const langPick = change => el('div', { className: 'langs', role: 'group', 'aria-label': T.language }, LANGS.map(([id, x]) => el('button', { type: 'button', lang: id, 'aria-pressed': String(id === lang()), on: { click: () => change(id) } }, x)));
export const langName = () => LANGS.find(([id]) => id === lang())[1];
export const langSheet = change => sheet(el('h2', {}, T.language), langPick(l => { document.getElementById('dlg').close(); change(l); }));
let hide;
export function toast(x, ms = 3200) { const s = document.getElementById('status'); s.textContent = x; s.hidden = false; clearTimeout(hide); if (ms) hide = setTimeout(() => { s.hidden = true; }, ms); }
export const untoast = () => { clearTimeout(hide); document.getElementById('status').hidden = true; };
export function me(v, act) {
  const n = document.getElementById('me-name'), m = document.getElementById('mission');
  n.textContent = v.me.n; n.parentElement.style.setProperty('--chip', `var(--player-${v.me.c})`);
  document.getElementById('me-score').textContent = T.points(v.me.s);
  const r = document.getElementById('me-rules'); r.hidden = !v.gid; r.onclick = () => rules(v.gid);
  m.hidden = !v.mission; const t = document.getElementById('mission-text');
  if (v.mission && t.textContent !== v.mission) { t.textContent = v.mission; m.open = false; }
  m.onclick = e => { const a = e.target.dataset?.m; if (a) act('mission', a); };
}
