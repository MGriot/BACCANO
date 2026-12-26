// Regole della stanza, segreti e casi limite.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCAL, Room, catalog } from '../www/js/room.js';
import { ticket } from '../www/js/games.js';
import { DIFFICILI } from '../www/js/content/it.js';
import { check, pick, play, rng, world } from './robots.mjs';

test('con soli valori malevoli non si rompe niente', () => {
  const bad = [null, undefined, -1, 1e9, '', 'x', [], [null], {}, { src: 'javascript:alert(1)', x: 1 }, '__proto__', ['a', 'b'], true];
  for (const g of catalog) {
    const w = world(5, 7); w.room.hostAction('start', g.id);
    for (let k = 0; k < 400 && w.host.phase === 'game'; k++) {
      for (const a of ['v', 'r', 'j', 'k', 'm', 'b', 's', 'w', 'c', 'x', 'y', 'f', 'p', 't', 'd', 'go', 'ok', 'foto', 'claim', 'auto', 'seen', 'u', 'ctl:quit', 'ctl:kick', 'mission']) if (a.startsWith('ctl') || a === 'x') w.act(3, a, pick(w.rand, bad)); else w.act(1 + k % 5, a, pick(w.rand, bad));
      check(w.host.b); w.phones.forEach(v => check(v.b));
      if (k % 5 === 0) w.fire(); if (k % 7 === 0) w.room.hostAction('next');
    }
  }
  const w = world(3, 1); for (const s of ['', '{', '[]', 'null', '1', '{"join":1}', '{"join":{}}']) { w.room.message(1, s); w.room.message(99, s); }
});

test('L\'impostore: solo l\'impostore non riceve la parola', () => {
  const w = world(6, 3); w.room.hostAction('start', 'impostore');
  const s = [...w.phones.values()].map(v => v.b.find(b => b.t === 'secret').x), bad = s.filter(x => x === 'Sei l\'impostore');
  assert.equal(bad.length, 1); assert.equal(new Set(s).size, 2);
  const word = s.find(x => x !== bad[0]);
  const spy = [...w.phones.values()].find(v => v.b.some(b => b.x === bad[0]));
  assert.ok(!JSON.stringify(spy).includes(word)); assert.ok(!JSON.stringify(w.host).includes(word));
});
test('Chi sono?: il personaggio non arriva a chi deve indovinarlo né al tavolo', () => {
  const w = world(4, 5); w.room.hostAction('start', 'chisono'); w.room.hostAction('next');
  const views = [...w.phones.values()], dark = views.find(v => v.b.some(b => b.x === 'Chi sono?')), word = views.find(v => v !== dark).b.find(b => b.t === 'big').x;
  assert.ok(!JSON.stringify(dark).includes(word)); assert.ok(!JSON.stringify(w.host).includes(word));
});
test('Il gioco del dizionario: prima del voto non si capisce chi ha scritto cosa', () => {
  const w = world(4, 5); w.room.hostAction('start', 'dizionario');
  for (let i = 1; i <= 4; i++) w.act(i, 'd', ['falsa ' + i]);
  const o = w.phones.get(1).b.find(b => b.t === 'opts').o;
  assert.equal(o.length, 5); assert.ok(o.every(x => typeof x[0] === 'number'));
});
test('comandi del tavolo: solo il capitano, e il capitano passa di mano', () => {
  const w = world(4, 1);
  w.act(2, 'ctl:start', 'simon'); assert.equal(w.host.phase, 'lobby');
  w.act(1, 'ctl:start', 'simon'); assert.equal(w.host.phase, 'game');
  w.room.close(1); w.act(2, 'ctl:quit'); assert.equal(w.host.phase, 'lobby');
  assert.equal(w.room.addLocal('Tavolo'), undefined); assert.equal(w.room.captain(), LOCAL);
  w.act(2, 'ctl:start', 'simon'); assert.equal(w.host.phase, 'lobby');
});
test('ingressi: nomi doppi, stanza piena, rientro con gli stessi punti, telefono muto', () => {
  const w = world(20, 1); w.msgs = [];
  w.room.message(50, JSON.stringify({ join: { token: 'altro-token-lungo', name: 'Nuovo' } })); assert.match(w.msgs.at(-1)[1].err, /piena/);
  const v = world(3, 1); v.msgs = [];
  v.room.message(9, JSON.stringify({ join: { token: 'altro-token-lungo', name: 'gioc1' } })); assert.match(v.msgs.at(-1)[1].err, /C'è già/);
  v.room.players.get('p1').score = 7; v.room.close(1); v.room.message(8, JSON.stringify({ join: { token: 'token-numero-1' } }));
  assert.equal(v.phones.get(8).me.s, 7); assert.equal(v.room.players.size, 3);
  v.advance(30000); v.act(2, 'zitto'); v.room.sweep(); assert.deepEqual(v.host.roster.map(x => x.on), [false, true, false]);
  v.room.kick('p2'); assert.equal(v.room.players.size, 2);
});
test('partite lunghe: tutti i giochi arrivano in fondo e i round aumentano', () => {
  for (const g of catalog) for (const n of [g.min, 7]) { const w = world(n, 70 + n, { mix: true }); w.room.setOpt('long'); play(w, g.id); }
  const rounds = (id, long) => { const w = world(4, 5); if (long) w.room.setOpt('long'); w.room.hostAction('start', id); let max = 0; for (let k = 0; k < 400 && w.host.phase === 'game'; k++) { max = Math.max(max, +(JSON.stringify(w.host.b).match(/\d+ (?:di|su) (\d+)/)?.[1] || 0)); w.room.hostAction('next'); } return max; };
  assert.deepEqual(['quiz', 'preferiresti', 'dizionario'].map(id => [rounds(id, false), rounds(id, true)]), [[15, 25], [12, 18], [5, 8]]);
});
test('quiz: le difficili arrivano solo alla fine', () => {
  const w = world(2, 6), hard = new Set(DIFFICILI.map(q => q[0])), got = []; w.room.hostAction('start', 'quiz');
  while (w.host.phase === 'game') { got.push(hard.has(w.host.b.find(b => b.t === 'big').x)); w.room.hostAction('next'); w.room.hostAction('next'); }
  assert.deepEqual(got, Array.from({ length: 15 }, (_, k) => k >= 10));
});
test('missioni segrete e domande pepate', () => {
  const w = world(3, 2); w.room.setOpt('missions'); const m = w.phones.get(2).mission; assert.ok(m);
  assert.ok(!JSON.stringify(w.host).includes(m)); w.act(2, 'mission', 'done'); assert.equal(w.phones.get(2).me.s, 2); assert.notEqual(w.phones.get(2).mission, m);
  const seen = new Set(); for (let k = 0; k < 200; k++) seen.add(w.room.draw('t', ['a', '*b'])); assert.deepEqual([...seen], ['a']);
  w.room.setOpt('spicy'); for (let k = 0; k < 10; k++) seen.add(w.room.draw('t', ['a', '*b'])); assert.ok(seen.has('b'));
});
test('cartelle della tombola valide', () => {
  const r = rng(4);
  for (let k = 0; k < 5000; k++) {
    const t = ticket(r), all = t.flat().filter(Boolean); assert.equal(new Set(all).size, 15);
    t.forEach(row => { assert.equal(row.filter(Boolean).length, 5); row.forEach((n, c) => n && assert.equal(Math.min(8, Math.floor(n / 10)), c)); });
    for (let c = 0; c < 9; c++) { const col = t.map(x => x[c]).filter(Boolean); assert.ok(col.length >= 1); assert.deepEqual(col, [...col].sort((a, b) => a - b)); }
  }
});
test('con gli orologi veri del browser i giochi a tempo partono e si fermano', () => {
  const keep = globalThis.clearTimeout; // nel browser clearTimeout rifiuta un "this" estraneo
  globalThis.clearTimeout = function (i) { if (this !== undefined && this !== globalThis) throw new TypeError('Illegal invocation'); return keep(i); };
  try { const r = new Room({ send() {}, onHost() {} }); r.addLocal('Io'); r.message(1, JSON.stringify({ join: { token: 'token-lungo', name: 'Tu' } })); r.hostAction('start', 'simon'); assert.equal(r.phase, 'game'); r.quit(); }
  finally { globalThis.clearTimeout = keep; }
});
