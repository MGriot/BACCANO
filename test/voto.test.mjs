// Voto veloce e ritorno dopo una pausa del tavolo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCAL, catalog } from '../www/js/room.js';
import { LINGUE, check, world } from './robots.mjs';

const ballot = (w, i = 1) => w.phones.get(i).b.find(b => b.a === 'g').o.map(x => x[0]);
const sane = w => { check(w.host.b); w.phones.forEach(v => check(v.b)); };

test('vince il gioco più votato e parte da solo', () => {
  const w = world(5, 4, { mix: true }); w.act(2, 'ctl:vote'); assert.equal(w.host.phase, 'lobby', 'solo chi comanda apre il voto');
  w.act(1, 'ctl:vote'); assert.equal(w.host.phase, 'vote'); sane(w);
  const o = ballot(w); assert.equal(new Set(o).size, 4); for (let i = 2; i <= 5; i++) assert.deepEqual(ballot(w, i), o);
  for (const bad of [null, 'x', '__proto__', {}, 3]) w.act(2, 'g', bad); assert.equal(w.room.ballot.v.size, 0);
  w.act(1, 'g', o[0]); w.act(1, 'g', o[2]); w.act(2, 'g', o[2]); w.act(3, 'g', o[1]); w.act(4, 'g', o[2]); sane(w);
  assert.deepEqual(w.host.b.find(b => b.t === 'rows').rows.map(r => r[2]), [0, 1, 3, 0]); assert.equal(w.host.phase, 'vote');
  w.act(5, 'g', o[3]); assert.equal(w.room.ballot.won, o[2]); sane(w); w.act(3, 'g', o[0]); assert.equal(w.room.ballot.won, o[2], 'a voto chiuso non si cambia');
  w.fire(); assert.equal(w.host.phase, 'game'); assert.equal(w.host.gid, o[2]);
});
test('allo scadere del tempo si parte comunque, anche a pari voti o senza voti', () => {
  const won = new Set();
  for (let s = 0; s < 40; s++) { const w = world(4, s); w.room.hostAction('vote'); const o = ballot(w); w.act(1, 'g', o[0]); w.act(2, 'g', o[1]); w.fire(); assert.ok(o.slice(0, 2).includes(w.room.ballot.won)); won.add(o.indexOf(w.room.ballot.won)); w.fire(); assert.equal(w.host.phase, 'game'); }
  assert.equal(won.size, 2);
  const w = world(3, 1); w.room.hostAction('vote'); w.fire(); w.fire(); assert.equal(w.host.phase, 'game');
});
test('solo giochi adatti al numero di persone, prima quelli non fatti da poco', () => {
  for (let n = 2; n <= 6; n++) for (let s = 0; s < 20; s++) {
    const w = world(n, s); w.room.lastGames = ['quiz', 'tombola']; w.room.hostAction('vote'); const o = ballot(w);
    assert.ok(o.every(id => catalog.find(g => g.id === id).min <= n)); if (catalog.filter(g => g.min <= n).length >= 6) assert.ok(!o.includes('quiz') && !o.includes('tombola'));
  }
  const w = world(1, 1); w.room.hostAction('vote'); assert.equal(w.host.phase, 'lobby'); assert.match(w.host.news, /2/);
});
test('durante il voto: chi esce non blocca, chi entra vota, si può annullare', () => {
  const w = world(3, 2); w.room.hostAction('vote'); const o = ballot(w); w.act(1, 'g', o[0]); w.act(2, 'g', o[0]); w.join(4); assert.deepEqual(ballot(w, 4), o);
  w.room.close(3); assert.equal(w.room.ballot.won, null); w.room.close(4); assert.equal(w.room.ballot.won, o[0]);
  const v = world(3, 2); v.room.hostAction('vote'); v.act(2, 'ctl:quit'); assert.equal(v.host.phase, 'vote'); v.act(1, 'ctl:quit'); assert.equal(v.host.phase, 'lobby'); v.fire(); assert.equal(v.host.phase, 'lobby');
  const z = world(3, 2); z.room.hostAction('vote'); const p = ballot(z); z.room.hostAction('start', 'tombola'); assert.equal(z.host.phase, 'game'); z.fire(); assert.equal(z.host.gid, 'tombola');
  const y = world(3, 2); y.room.hostAction('vote'); const q = ballot(y); for (const i of [1, 2, 3]) y.act(i, 'g', q[0]); y.room.close(2); y.room.close(3); y.fire(); assert.notEqual(y.host.phase, 'vote', 'se restano in pochi non ci si blocca'); void p;
});
test('chi ospita e gioca vota anche lui, in ogni lingua', () => {
  for (const lang of LINGUE) { const w = world(2, 3, { lang, mix: true }); w.room.addLocal('Oste'); w.room.hostAction('vote'); sane(w); check(w.host.local.b); const o = ballot(w); w.act(1, 'g', o[0]); w.act(2, 'g', o[1]); assert.equal(w.room.ballot.won, null); w.room.act(LOCAL, 'g', o[1]); assert.equal(w.room.ballot.won, o[1]); }
});
test('gioco a caso senza abbastanza persone: lo dice invece di non fare nulla', () => {
  const w = world(1, 1); w.room.hostAction('random'); assert.equal(w.host.phase, 'lobby'); assert.match(w.host.news, /almeno 2 giocatori/);
});
test('dopo una partita si può votare la prossima', () => {
  const w = world(3, 2); w.room.hostAction('start', 'quiz'); while (w.fire() && w.host.phase === 'game'); assert.equal(w.host.phase, 'end');
  assert.ok(w.host.b.find(b => b.t === 'ctl').o.some(x => x[0] === 'vote')); w.act(1, 'ctl:vote'); assert.equal(w.host.phase, 'vote'); assert.equal(w.host.gid, null);
});
test('se è il tavolo ad aver dormito nessuno risulta assente; chi tace davvero sì', () => {
  const w = world(3, 1); w.room.sweep(); w.advance(5000); w.room.sweep(); w.advance(60000); w.room.sweep(); assert.ok(w.host.roster.every(x => x.on));
  for (let k = 0; k < 7; k++) { w.advance(5000); w.act(1, 'zitto'); w.room.sweep(); } assert.deepEqual(w.host.roster.map(x => x.on), [true, false, false]);
});
