import test from 'node:test';
import { catalog } from '../www/js/room.js';
import { LINGUE, play, world } from './robots.mjs';

const mine = catalog.filter((_, i) => i % 4 === 0);
for (const g of mine) test(`${g.id}: finisce sempre, da ${g.min} a 20 giocatori`, () => {
  for (const n of [g.min, 5, 9, 20]) for (let s = 1; s <= 6; s++) { if (n < g.min) continue; play(world(n, s * 100 + n, { lang: LINGUE[s % 5], mix: true }), g.id); }
});
for (const g of mine) test(`${g.id}: regge chi si scollega e rientra`, () => {
  for (let s = 1; s <= 10; s++) play(world(6, s, { lang: LINGUE[s % 5], mix: true }), g.id, { drops: true });
});

