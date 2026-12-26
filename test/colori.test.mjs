// Giochi di colore: punteggi, segreti e varianti (tempo, insieme o in parallelo, indizio o memoria).
import test from 'node:test';
import assert from 'node:assert/strict';
import { COLS, DIALS, FILTERS, TILES, hsl, near, stack, steps, worth } from '../www/js/colour.js';
import { play, world } from './robots.mjs';

const find = (v, f) => v.b.find(typeof f === 'string' ? b => b.t === f : f), by = a => b => b.a === a;
const ids = w => [...w.phones.keys()], score = (w, i) => w.room.players.get('p' + i).score;
// Apre il gioco e porta le varianti a quelle chieste, coi pulsanti del tavolo.
function begin(n, id, want = {}, seed = 4) {
  const w = world(n, seed); w.room.hostAction('start', id);
  const set = w.room.saved[id], all = { time: true, par: false, alt: false, ...want };
  for (const k of Object.keys(all)) if (set[k] !== all[k]) w.room.hostAction(k);
  w.room.hostAction('next'); return w;
}
const clock = w => !!find(w.host, 'time');
const layers = goal => { const go = l => near(stack(l), goal) === 100 && stack(l) === goal ? l : l.length < 6 ? FILTERS.map((_, k) => k).filter(k => k >= (l.at(-1) ?? 0)).reduce((r, k) => r ?? go([...l, k]), null) : null; return go([]); };

test('colori: tavolozza, filtri e somiglianza', () => {
  assert.equal(new Set(TILES).size, TILES.length); for (const c of TILES) assert.match(c, /^#[0-9a-f]{6}$/);
  assert.equal(stack([]), '#ffffff'); assert.equal(stack([0, 1]), stack([1, 0])); assert.equal(hsl([0, 100, 50]), '#ff0000'); assert.equal(hsl([240, 100, 50]), '#0000ff');
  assert.equal(near('#336699', '#336699'), 100); assert.equal(near('#000000', '#ffffff'), 0);
  assert.deepEqual([100, 92, 91, 82, 81, 65, 64].map(worth), [3, 3, 2, 2, 1, 1, 0]);
  assert.deepEqual([steps(0, 0), steps(0, COLS + 1), steps(0, 2), steps(0, COLS - 1)], [0, 1, 2, COLS - 1]);
});
test('ogni variante arriva in fondo, con e senza tempo', () => {
  for (const id of ['tinta', 'filtri']) for (let k = 0; k < 8; k++) for (const n of [2, 5, 12]) {
    const w = world(n, 50 + k + n, { mix: true }); w.room.saved[id] = { time: !!(k & 1), par: !!(k & 2), alt: !!(k & 4) }; w.room.opt.rgb = n === 5; play(w, id);
  }
});
test('senza tempo non parte nessun orologio, col tempo sì', () => {
  for (const id of ['tinta', 'filtri']) for (const par of [false, true]) for (const alt of [false, true]) {
    let w = begin(3, id, { time: true, par, alt }); assert.ok(clock(w)); assert.ok(w.fire());
    w = begin(3, id, { time: false, par, alt }); assert.ok(!clock(w)); assert.equal(w.fire(), false);
  }
});
test('le varianti scelte restano per la partita dopo, le sceglie solo il tavolo', () => {
  const w = begin(3, 'filtri', { time: false, par: true }); w.room.quit(); w.room.hostAction('start', 'filtri');
  assert.deepEqual([w.room.saved.filtri.time, w.room.saved.filtri.par], [false, true]);
  w.act(2, 'time'); w.act(2, 'ctl:time'); assert.equal(w.room.saved.filtri.time, false); w.act(1, 'ctl:time'); assert.equal(w.room.saved.filtri.time, true);
});
test('Che tinta è?, con indizio: punti per distanza e colore segreto fino alla fine', () => {
  const w = begin(5, 'tinta', { time: false }), who = ids(w).find(i => find(w.phones.get(i), 'in')), goal = find(w.phones.get(who), 'palette').goal, rest = ids(w).filter(i => i !== who);
  const hidden = () => { for (const v of [w.host, ...rest.map(i => w.phones.get(i))]) assert.ok(!JSON.stringify(v).includes('"goal"') && !JSON.stringify(v).includes(TILES[goal])); };
  hidden(); w.act(who, 'c', ['mare']); hidden();
  const y = Math.floor(goal / COLS), x = goal % COLS, dx = x < COLS / 2 ? 1 : -1, at = d => y * COLS + x + dx * d;
  rest.forEach((i, d) => { w.act(i, 'v', at([0, 1, 3, 4][d])); assert.ok(find(w.phones.get(i), 'palette').a, 'si può ancora cambiare'); });
  rest.forEach(i => w.act(i, 'ok', 0));
  assert.equal(find(w.host, 'palette').goal, goal); assert.deepEqual(rest.map(i => score(w, i)), [3, 2, 1, 0]); assert.equal(score(w, who), 2);
});
test('Che tinta è?, in parallelo: tutti scrivono, ognuno indovina gli altri e mai sé stesso', () => {
  const w = begin(8, 'tinta', { par: true, time: false }); const goal = new Map(ids(w).map(i => [i, find(w.phones.get(i), 'palette').goal]));
  ids(w).forEach(i => w.act(i, 'c', ['indizio' + i])); const got = new Map();
  for (const i of ids(w)) for (let n = 0; n < 5; n++) {
    const from = +find(w.phones.get(i), 'big').x.match(/indizio(\d)/)[1]; assert.notEqual(from, i); got.set(from, (got.get(from) || 0) + 1);
    w.act(i, 'v', goal.get(from)); w.act(i, 'ok', n); w.act(i, 'ok', n);
  }
  assert.deepEqual([...got.values()], Array(8).fill(5)); for (let k = 0; k < 8; k++) w.room.hostAction('next');
  assert.equal(w.host.phase, 'end'); ids(w).forEach(i => assert.equal(score(w, i), 5 * 3 + 3));
});
test('Che tinta è?, a memoria: il colore sparisce, e sul tavolo non si vede mai', () => {
  for (const time of [true, false]) {
    const w = begin(2, 'tinta', { alt: true, time }), goal = find(w.phones.get(1), 'tints').list[0].g; assert.ok(!JSON.stringify(w.host).includes(goal));
    w.act(1, 'd', [1, 1, 1]); assert.ok(find(w.phones.get(1), 'tints'), 'non si comincia prima di averlo nascosto');
    if (time) w.fire(); else { w.act(1, 'seen', 0); assert.ok(find(w.phones.get(2), 'tints')); w.act(2, 'seen', 0); }
    for (const i of [1, 2]) { assert.ok(find(w.phones.get(i), 'dial')); assert.ok(!JSON.stringify(w.phones.get(i)).includes(goal)); }
    w.act(1, 'd', [0, 0, 0]); w.act(1, 'ok', 0); w.act(2, 'd', [200, 50, 50]); if (time) w.fire(); else w.room.hostAction('next');
    assert.deepEqual(find(w.host, 'tints').list.map(x => x.g), [goal, goal], 'allo scadere vale la prova non mandata');
  }
});
test('Che tinta è?, a memoria: cursori RGB scelti dalle impostazioni o prima di cominciare', () => {
  assert.equal(DIALS.rgb.hex([255, 0, 128]), '#ff0080');
  const w = world(2, 3); w.room.hostAction('start', 'tinta'); const has = () => find(w.host, 'ctl').o.some(o => o[0] === 'opt');
  assert.ok(!has(), 'con l\'indizio non serve'); w.room.hostAction('alt'); assert.ok(has()); w.act(1, 'ctl:opt', 'rgb'); assert.equal(w.room.opt.rgb, true);
  w.room.hostAction('next'); w.act(1, 'seen', 0); assert.equal(find(w.phones.get(1), 'dial').mode, 'rgb');
  w.room.setOpt('rgb'); assert.equal(find(w.phones.get(1), 'dial').mode, 'rgb', 'non cambia a partita in corso');
  w.act(1, 'd', [255, 999, 0]); w.act(1, 'ok', 0); assert.equal(find(w.phones.get(1), 'tints').list[0].c, '#ffff00');
});
test('Che tinta è?, a memoria: nella seconda metà si guardano più colori e si scopre dopo quale rifare', () => {
  const w = begin(2, 'tinta', { alt: true, time: false }), seen = [];
  for (let k = 0; k < 8; k++) {
    const list = find(w.phones.get(1), 'tints').list; seen.push(list.length); assert.equal(new Set(list.map(x => x.g)).size, list.length);
    for (const i of [1, 2]) w.act(i, 'seen', k);
    const n = JSON.stringify(w.phones.get(1).b).match(/colore (\d)/)?.[1]; assert.equal(!!n, list.length > 1);
    for (const i of [1, 2]) { w.act(i, 'd', [9, 50, 50]); w.act(i, 'ok', k); }
    assert.equal(find(w.host, 'tints').list[0].g, list[n ? n - 1 : 0].g); w.room.hostAction('next');
  }
  assert.deepEqual(seen, [1, 1, 1, 1, 2, 2, 3, 3]); assert.equal(w.host.phase, 'end');
});
test('Filtri colorati: ogni colore si può rifare esatto e vale 3 punti', () => {
  for (const par of [false, true]) for (let seed = 1; seed < 8; seed++) {
    const w = begin(2, 'filtri', { par, time: false }, seed);
    for (let k = 0; k < 8; k++) {
      const goal = find(w.phones.get(1), 'mix').g, l = layers(goal); assert.ok(l, goal);
      l.forEach(x => w.act(1, 't', x)); w.act(1, 'ok', k); assert.equal(score(w, 1), 3 * (k + 1));
      if (!par) { w.act(2, 't', 0); w.act(2, 'ok', k); w.room.hostAction('next'); }
    }
    // In parallelo chi è veloce finisce senza aspettare: l'altro è ancora al primo colore.
    if (par) { assert.equal(find(w.phones.get(1), 'tints').list.length, 8); assert.equal(find(w.host, 'rows').rows[1][2], 0); assert.ok(find(w.phones.get(2), 'mix')); w.room.hostAction('next'); w.room.hostAction('next'); }
    assert.equal(w.host.phase, 'end');
  }
});
test('Filtri colorati: al massimo sei tessere, si tolgono una alla volta o tutte', () => {
  const w = begin(2, 'filtri'), l = () => find(w.phones.get(1), 'mix').l.length;
  w.act(1, 'ok', 0); assert.ok(find(w.phones.get(1), 'mix'), 'senza tessere non si manda');
  for (let k = 0; k < 9; k++) w.act(1, 't', k % 4); assert.equal(l(), 6); assert.ok(find(w.phones.get(1), by('t')).off);
  w.act(1, 'u', 'one'); assert.equal(l(), 5); w.act(1, 'u', 'all'); assert.equal(l(), 0);
});
