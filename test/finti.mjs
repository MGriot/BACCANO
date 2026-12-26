// node test/finti.mjs [quanti] [porta]: collega giocatori finti che rispondono da soli. Per provare le schermate.
import { DIALS, TILES } from '../www/js/colour.js';
const NOMI = ['Nonna Pina', 'Luca', 'Sara', 'Zio Aldo', 'Marta', 'Teo', 'Giada', 'Ivan'], n = +process.argv[2] || 4, port = process.argv[3] || 4321;
for (let i = 0; i < n; i++) {
  const w = new WebSocket(`ws://127.0.0.1:${port}/ws`), send = o => w.send(JSON.stringify(o)); let view;
  const join = () => send({ join: { token: 'finto-giocatore-' + i, name: NOMI[i] || 'Ospite ' + i } }); w.onopen = join;
  w.onmessage = e => { const m = JSON.parse(e.data); if (m.who) join(); if (m.v) view = m.v; };
  setInterval(() => {
    send({ ping: 1 }); const l = view?.b.filter(b => b.a && !b.off && b.t !== 'check' && b.sel === undefined && b.v === undefined && !(b.a === 'x' || b.a === 'f' || b.a === 's')) || [], b = l[Math.floor(Math.random() * l.length)]; if (!b) return;
    const o = b.o?.[Math.floor(Math.random() * b.o.length)];
    if (b.t === 'opts' && o) send({ a: b.a, v: o[0] }); if (b.t === 'range') send({ a: b.a, v: b.min + Math.floor(Math.random() * (b.max - b.min)) });
    if (b.t === 'in') send({ a: b.a, v: Array.from({ length: b.n }, () => ['ciabatta', 'tostapane', 'gondola', 'parrucca'][Math.floor(Math.random() * 4)]) });
    if (b.t === 'dial') send({ a: b.a, v: DIALS[b.mode].max.map(m => Math.floor(Math.random() * m)) }); if (b.t === 'palette') send({ a: b.a, v: Math.floor(Math.random() * TILES.length) });
    if (b.t === 'ticket') send({ a: b.a, v: b.rows.flat().filter(Boolean)[Math.floor(Math.random() * 15)] }); if (b.t === 'cards') send({ a: b.a, v: b.cards[0]?.v });
  }, 1500 + i * 400);
}
