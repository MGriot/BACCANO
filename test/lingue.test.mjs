// Lingue complete e regole che corrispondono a quelle scritte.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { PACKS } from '../www/js/i18n.js';
import { catalog } from '../www/js/room.js';
import { FAMILIES, KIND } from '../www/js/kinds.js';
import { lines } from '../www/js/ui.js';
import { LINGUE, world } from './robots.mjs';

const root = new URL('../', import.meta.url), read = p => readFileSync(new URL(p, root), 'utf8');
const content = Object.fromEntries(await Promise.all(LINGUE.map(async l => [l, await import(`../www/js/content/${l}.js`)])));

test('ogni lingua ha tutti i testi, i nomi e le regole', () => {
  const src = ['games', 'room', 'ui', 'player', 'host', 'sound'].map(f => read(`www/js/${f}.js`)).join('\n'), html = read('www/index.html') + read('www/host.html');
  const used = new Set([...src.matchAll(/\bT\.(\w+)/g), ...html.matchAll(/data-t[pa]?="(\w+)"/g)].map(m => m[1]));
  for (const l of LINGUE) {
    const p = PACKS[l];
    for (const k of used) assert.ok(k in p, `${l}: manca ${k}`);
    for (const k of Object.keys(PACKS.it)) { assert.equal(typeof p[k], typeof PACKS.it[k], `${l}: ${k}`); if (typeof p[k] === 'function') assert.equal(p[k].length, PACKS.it[k].length, `${l}: parametri di ${k}`); }
    assert.deepEqual(Object.keys(p.games).sort(), catalog.map(g => g.id).sort());
    for (const [id, g] of Object.entries(p.games)) { assert.ok(g.name && g.how, l + id); assert.ok(g.rules.length >= 4, `${l}: regole di ${id}`); assert.equal(g.rules.length, PACKS.it.games[id].rules.length); }
  }
  for (const k of Object.keys(PACKS.it)) if (k !== 'langName' && k !== 'games') assert.ok(used.has(k) || k === 'voice', 'testo mai usato: ' + k);
});
test('ogni gioco ha una famiglia, con il nome in ogni lingua', () => {
  assert.deepEqual(Object.keys(KIND).sort(), catalog.map(g => g.id).sort());
  for (const k of Object.values(KIND)) assert.ok(FAMILIES.includes(k), k);
  for (const l of LINGUE) assert.deepEqual(Object.keys(PACKS[l].kinds), ['all', ...FAMILIES], l);
});
test('i manifesti vanno a capo senza perdere parole', () => {
  for (const l of LINGUE) for (const g of Object.values(PACKS[l].games)) { const r = lines(g.name); assert.equal(r.join(' '), g.name); assert.ok(r.length <= 3, g.name); }
});
test('ogni lingua ha tutti i contenuti, nel formato giusto', () => {
  for (const l of LINGUE) {
    const c = content[l]; assert.deepEqual(Object.keys(c).sort(), Object.keys(content.it).sort());
    assert.equal(c.SMORFIA.length, 90); assert.equal(c.OGGETTI.length, 40); assert.equal(new Set(c.OGGETTI.map(o => o[1])).size, 40); assert.equal(new Set(c.OGGETTI.map(o => o[0])).size, 40);
    for (const q of [...c.QUIZ, ...c.DIFFICILI, ...c.CONOSCO, ...c.VIETATE]) { assert.equal(q.length, 5, `${l}: ${q}`); assert.equal(new Set(q).size, 5, `${l}: ${q}`); assert.ok(q.every(Boolean)); }
    for (const q of [...c.DILEMMI, ...c.SCALE, ...c.RARE]) assert.equal(q.length, 2, `${l}: ${q}`);
    for (const [k, v] of Object.entries(c.PAROLE)) assert.equal(new Set(v).size, 8, `${l}: ${k}`);
  }
});
test('Android ha gli stessi testi in ogni lingua', () => {
  const keys = d => [...read(`android/app/src/main/res/${d}/strings.xml`).matchAll(/name="(\w+)"/g)].map(m => m[1]).filter(k => k !== 'app_name');
  const dirs = readdirSync(new URL('android/app/src/main/res/', root)).filter(d => /^values(-..)?$/.test(d)); assert.equal(dirs.length, 5);
  for (const d of dirs) assert.deepEqual(keys(d), keys('values'), d);
});
test('ogni telefono legge nella sua lingua, le domande in quella del tavolo', () => {
  const w = world(5, 3, { lang: 'en', mix: true }); w.room.hostAction('start', 'verita');
  const who = [...w.phones].find(([, v]) => v.b.some(b => b.a === 'k'))[0]; w.act(who, 'k', 'v');
  const task = w.host.b.find(b => b.t === 'big').x; assert.ok(content.en.VERITA.includes(task));
  for (let i = 1; i <= 5; i++) { const b = w.phones.get(i).b, p = PACKS[LINGUE[i % 5]]; assert.equal(b[0].x, p.tdKind.v); assert.ok(b.some(x => x.x === task)); }
  w.room.message(1, JSON.stringify({ lang: 'fr' })); assert.equal(w.phones.get(1).b[0].x, PACKS.fr.tdKind.v);
  w.room.setLang('de'); assert.equal(w.host.b[0].x.split(': ')[1], PACKS.en.tdKind.v, 'la lingua del tavolo non cambia a partita in corso');
  w.room.quit(); w.room.setLang('de'); w.room.hostAction('start', 'quiz'); assert.ok(content.de.QUIZ.some(q => q[0] === w.host.b.find(b => b.t === 'big').x));
  w.msgs = []; w.room.message(70, JSON.stringify({ join: { token: 'un-altro-token', name: 'gioc1', lang: 'es' } })); assert.equal(w.msgs.at(-1)[1].err, PACKS.es.nameTaken('gioc1'));
});
test('L\'impostore: punti come da regole', () => {
  for (const [voto, guess, bad, other] of [['giusto', true, 2, 1], ['giusto', false, 0, 2], ['sbagliato', null, 3, 0]]) {
    const w = world(4, 9); w.room.hostAction('start', 'impostore'); const spy = [...w.phones].find(([, v]) => v.b.some(b => b.x === 'Sei l\'impostore'))[0], ids = [1, 2, 3, 4], good = ids.filter(i => i !== spy);
    const word = w.phones.get(good[0]).b.find(b => b.t === 'secret').x; w.room.hostAction('next');
    for (const i of ids) w.act(i, 'v', 'p' + (voto === 'giusto' && i !== spy ? spy : good.find(x => x !== i)));
    if (voto === 'giusto') { const o = w.phones.get(spy).b.find(b => b.a === 'w').o.map(x => x[0]); assert.ok(o.includes(word)); w.act(spy, 'w', guess ? word : o.find(x => x !== word)); }
    const s = i => w.room.players.get('p' + i).score; assert.equal(s(spy), bad); good.forEach(i => assert.equal(s(i), other));
  }
});
test('Simon dice: si ubbidisce solo se lo dice Simon', () => {
  const w = world(4, 11); w.room.hostAction('start', 'simon'); let seen = new Set();
  for (let k = 0; k < 40 && w.host.phase === 'game'; k++) {
    w.fire(); const o = w.host.b.find(b => b.t === 'big')?.x ?? ''; if (!/tocca/i.test(o)) continue;
    const real = o.startsWith('Simon dice'), not = o.includes('NON'), cards = w.phones.get(1).b.find(b => b.t === 'cards')?.cards; if (!cards) break;
    const goal = cards.find(c => o.toLowerCase().includes(c.x.toLowerCase())).x, alt = cards.find(c => c.x !== goal).x; seen.add(real + '' + not);
    // il giocatore 1 ubbidisce sempre bene: non deve mai uscire
    if (real) w.act(1, 't', not ? alt : goal); w.act(2, 't', goal);
    w.fire(); if (w.host.phase === 'game') assert.ok(w.phones.get(1).b.some(b => b.x === 'Sei ancora in gioco'));
  }
  assert.ok(seen.size > 1); assert.equal(w.host.phase, 'end'); assert.ok(w.room.players.get('p1').score > w.room.players.get('p2').score);
});
test('Mercante in fiera: due mazzi da 40, tutte le monete tornano', () => {
  for (const n of [3, 5, 8, 14, 20]) {
    const w = world(n, n); w.room.hostAction('start', 'mercante'); const mine = () => [...w.phones.values()].flatMap(v => v.b.find(b => b.t === 'cards').cards.map(c => c.x));
    const dealt = mine(); assert.equal(new Set(dealt).size, dealt.length, 'nessuna carta doppia'); assert.ok(dealt.length < 40 && dealt.length % n === 0);
    w.room.hostAction('next'); for (let k = 0; k < 5 && w.phones.get(1).b.some(b => b.a === 'b'); k++) { const o = w.phones.get(1 + k % n).b.find(b => b.a === 'b')?.o[0]; if (o) w.act(1 + k % n, 'b', o[0]); w.fire(); }
    let bank = 0, last = ''; while (w.host.b.every(b => b.t !== 'ctl' || b.o[0][0] !== 'next')) { w.fire(); const x = w.host.b.find(b => b.t === 'big').x; if (x !== last && / restano al banco/.test(x)) bank += +x.match(/, (\d+) restano/)[1]; last = x; }
    const coins = w.host.b.find(b => b.t === 'rows').rows.reduce((s, r) => s + r[2], 0); assert.equal(coins + bank, 40 * n);
  }
});
test('Il gioco del dizionario: un punto a chi indovina e uno per ogni voto ricevuto', () => {
  const w = world(3, 5); w.room.hostAction('start', 'dizionario'); for (let i = 1; i <= 3; i++) w.act(i, 'd', ['falsa ' + i]);
  const o = w.phones.get(1).b.find(b => b.a === 'v').o, vera = o.find(x => !x[1].startsWith('falsa'))[0], di2 = o.find(x => x[1] === 'falsa 2')[0];
  w.act(1, 'v', vera); w.act(2, 'v', di2); w.act(2, 'v', vera); w.act(3, 'v', di2);
  assert.deepEqual([1, 2, 3].map(i => w.room.players.get('p' + i).score), [1, 2, 0]);
});
test('Obbligo o verità: chi si rifiuta paga pegno', () => {
  for (const [ok, pts] of [['si', 0], ['no', -1]]) {
    const w = world(3, 2); w.room.hostAction('start', 'verita'); const who = [...w.phones].find(([, v]) => v.b.some(b => b.a === 'k'))[0];
    w.act(who, 'k', 's'); w.act(who, 'k', 'p'); assert.equal(w.phones.get(who).b[0].x, 'Penitenza'); for (const i of [1, 2, 3]) w.act(i, 'j', ok);
    assert.equal(w.room.players.get('p' + who).score, pts);
  }
});
