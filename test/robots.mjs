// Partite intere giocate da robot che premono a caso, con orologio finto e risultati ripetibili.
import assert from 'node:assert/strict';
import { Room } from '../www/js/room.js';
import { DIALS, TILES } from '../www/js/colour.js';

export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const KNOWN = new Set(['h', 'p', 'big', 'secret', 'opts', 'ctl', 'time', 'rows', 'scale', 'range', 'in', 'photoin', 'photo', 'ticket', 'board', 'cards', 'check', 'forbid', 'games', 'tints', 'mix', 'dial', 'palette']);

export const LINGUE = ['it', 'en', 'es', 'fr', 'de'];
// lang è la lingua del tavolo; con mix ogni telefono ne usa una diversa.
export function world(n, seed, { lang = 'it', mix = false } = {}) {
  const rand = rng(seed); let now = 0, timers = [], id = 0; const phones = new Map(), w = { host: null, rand, phones };
  w.room = new Room({
    rand, now: () => now, onHost: v => { w.host = v; }, send: (cid, o) => { if (o.v) phones.set(cid, o.v); else (w.msgs ??= []).push([cid, o]); },
    setTimer: (f, ms) => { timers.push({ id: ++id, at: now + ms, f }); return id; }, clearTimer: i => { timers = timers.filter(t => t.id !== i); },
  });
  w.fire = () => { if (!timers.length) return false; timers.sort((a, b) => a.at - b.at); const t = timers.shift(); now = t.at; t.f(); return true; };
  w.advance = ms => { now += ms; };
  w.join = i => w.room.message(i, JSON.stringify({ join: { token: 'token-numero-' + i, name: 'Gioc' + i, lang: mix ? LINGUE[i % 5] : lang } }));
  w.act = (i, a, v) => w.room.message(i, JSON.stringify({ a, v }));
  w.room.setLang(lang);
  for (let i = 1; i <= n; i++) w.join(i);
  return w;
}
export const check = blocks => { for (const b of blocks) { assert.ok(b && KNOWN.has(b.t), 'blocco sconosciuto ' + JSON.stringify(b)); assert.doesNotMatch(JSON.stringify(b), /undefined|NaN|\[object|null,null/); } };
export const pick = (r, l) => l[Math.floor(r() * l.length)];

export function play(w, gameId, { drops = false } = {}) {
  const r = w.rand, down = new Set();
  w.room.hostAction('start', gameId);
  assert.equal(w.host.phase, 'game', gameId + ' non parte');
  for (let step = 0; step < 60000; step++) {
    if (w.host.phase !== 'game') return step;
    check(w.host.b); w.phones.forEach(v => check(v.b));
    if (drops && r() < .02) { const i = 1 + Math.floor(r() * w.phones.size); if (down.has(i)) { down.delete(i); w.join(i); } else if (down.size < w.phones.size - 2) { down.add(i); w.room.close(i); } }
    const x = r();
    if (x < .12) { w.fire(); continue; }
    if (x < .2) { const c = w.host.b.find(b => b.t === 'ctl'); if (c) { const o = pick(r, c.o); w.room.hostAction(o[0], o[3]); } continue; }
    const i = 1 + Math.floor(r() * w.phones.size); if (down.has(i)) continue;
    const b = pick(r, w.phones.get(i).b.filter(b => b.a && !b.off));
    if (!b) continue;
    if (b.t === 'opts') { const o = pick(r, b.o); if (o) w.act(i, b.a, o[0]); }
    if (b.t === 'range') w.act(i, b.a, Math.floor(r() * 101));
    if (b.t === 'dial') w.act(i, b.a, DIALS[b.mode].max.map(m => Math.floor(r() * m)));
    if (b.t === 'palette') w.act(i, b.a, Math.floor(r() * TILES.length));
    if (b.t === 'in') w.act(i, b.a, Array.from({ length: b.n }, () => 'cosa' + Math.floor(r() * 1e6)));
    if (b.t === 'photoin') w.act(i, b.a, { src: 'data:image/jpeg;base64,AAAA', x: 'Zia' });
    if (b.t === 'ticket') w.act(i, b.a, pick(r, b.rows.flat()));
    if (b.t === 'cards') w.act(i, b.a, pick(r, b.cards)?.v);
    if (b.t === 'check') w.act(i, b.a);
  }
  assert.fail(gameId + ' non finisce mai');
}

