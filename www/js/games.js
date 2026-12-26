// Ogni gioco è start(g) -> { host(), phone(id), on(id, azione, valore), check?() }.
// host() e phone() restituiscono blocchi che ui.js sa disegnare. id === null: comando dal tavolo.
// T = testi nella lingua di chi guarda. C = domande e parole nella lingua del tavolo.
// Un testo composto durante la partita va tenuto come funzione, così ogni telefono lo legge nella sua lingua.
import { T } from './i18n.js';
import { C } from './content.js';
import { DIALS, FILTERS, LAYERS, TILES, hsl, near, stack, steps, worth } from './colour.js';

const h = x => ({ t: 'h', x }), p = (x, m) => ({ t: 'p', x, m }), big = (x, sub) => ({ t: 'big', x, sub });
const secret = (x, sub) => ({ t: 'secret', x, sub });
const opts = (a, o, more) => ({ t: 'opts', a, o, ...more });
const ctl = (...o) => ({ t: 'ctl', o });
const next = label => ctl(['next', label ?? T.next]);
const inc = (m, k, n = 1) => m.set(k, (m.get(k) || 0) + n);
const clamp = (v, a, b) => Math.min(b, Math.max(a, Math.round(+v) || 0));
const text = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const others = (g, not, a, sel, off) => opts(a, g.ids.filter(i => i !== not).map(i => [i, g.name(i), { c: g.color(i) }]), { sel, off });
const top = m => { const best = Math.max(0, ...m.values()); return best ? [...m].filter(([, n]) => n === best).map(([k]) => k) : []; };

// Un turno a testa; chi è scollegato viene saltato.
function turns(g, each = 1) {
  const q = Array.from({ length: each }, () => g.shuffle(g.ids)).flat();
  return { next: () => { while (q.length) { const i = q.shift(); if (g.on(i)) return i; } return null; }, get left() { return q.length; } };
}

// Quanti turni a testa: due se si è in pochi, uno in più nelle partite lunghe.
const giri = g => (g.ids.length > 6 ? 1 : 2) + g.many(0, 1);

// Due squadre che si alternano. Ogni componente parla a rotazione.
function squadre(g) {
  const mix = g.shuffle(g.ids), t = [[], []], pts = [0, 0], at = [0, 0];
  mix.forEach((i, n) => t[n % 2].push(i));
  let side = 1;
  return {
    pts, of: i => t[0].includes(i) ? 0 : 1, get side() { return side; }, label: (n = side) => T.teams[n],
    turn() {
      side = 1 - side;
      const m = t[side];
      for (let k = 0; k < m.length; k++) { const i = m[at[side]++ % m.length]; if (g.on(i)) return i; }
      return m[0];
    },
    lists: () => ({ t: 'rows', rows: t.map((m, n) => [T.teams[n], m.map(g.name).join(', ')]) }),
    score: () => ({ t: 'rows', rows: pts.map((x, n) => [T.teams[n], '', x]) }),
    pay() {
      const best = Math.max(...pts);
      t.forEach((m, n) => { if (pts[n] === best) m.forEach(i => g.add(i, pts[0] === pts[1] ? 2 : 5)); });
    },
  };
}

// Sondaggio con voto segreto: chi sta con la maggioranza prende un punto.
function sondaggio(g, { rounds, ask, after }) {
  let n = 0, q, votes, phase, win;
  const open = () => {
    if (n++ >= rounds) return g.end();
    q = ask(); votes = new Map(); phase = 'vote'; g.timer(40000, show);
  };
  const show = () => {
    phase = 'show'; g.stop();
    const m = new Map(); votes.forEach(v => inc(m, v)); win = top(m);
    votes.forEach((v, i) => win.includes(v) && g.add(i, 1)); g.fx('ok');
  };
  open();
  const result = () => opts('', q.o.map(([v, l, x]) => [v, l, { ...x, n: [...votes.values()].filter(k => k === v).length, hit: win.includes(v) }]), { off: true });
  return {
    host: () => phase === 'vote' ? [p(T.roundOf(n, rounds), 1), big(q.x()), g.clock(), p(T.votes(votes.size, g.live()), 1), next(T.closeVote)]
      : [p(T.roundOf(n, rounds), 1), big(q.x()), result(), after && p(after()), next(n < rounds ? T.next : T.standings)],
    phone: i => phase === 'vote' ? [h(q.x()), g.clock(), opts('v', q.o, { sel: votes.get(i) })]
      : [h(q.x()), result(), p(!votes.has(i) ? T.noVote : win.includes(votes.get(i)) ? T.majority : T.minority)],
    on(i, a, v) {
      if (i === null) return phase === 'vote' ? show() : open();
      if (a === 'v' && phase === 'vote' && q.o.some(o => o[0] === v)) votes.set(i, v);
    },
    check: () => phase === 'vote' && g.all(votes) && show(),
  };
}

// Il tavolo giudica la prova di chi è di turno.
const giudizio = (g, who, votes, i) => i === who ? [h(T.judging), p(T.judgingSub, 1)]
  : [h(T.judgeQ(g.name(who))), opts('j', [['si', T.pass], ['no', T.fail]], { sel: votes.get(i), two: 1 })];
const passa = votes => { const v = [...votes.values()]; return v.filter(x => x === 'si').length * 2 >= v.length; };

// Prima di cominciare il tavolo sceglie le varianti: col tempo o senza, tutti insieme o in parallelo.
// Le scelte restano per la partita dopo. "sfida" è la variante propria del gioco: [testo, spiegazione].
function preparo(g, sfida, play) {
  const set = g.saved; set.time ??= true; set.par ??= false; set.alt ??= false;
  let game = null;
  const how = () => [sfida && p(sfida[1](set.alt)), p(T.setParHow(set.par))];
  return {
    host: () => game ? game.host() : [h(T.setHow), ...how(), ctl(['next', T.begin], ...(sfida ? [['alt', sfida[0](set.alt), 'secondary']] : []), ['time', T.setTime(set.time), 'secondary'], ['par', T.setPar(set.par), 'secondary'], ...(sfida && set.alt ? [['opt', T.setRgb(g.opt.rgb), 'secondary', 'rgb']] : []))],
    phone: i => game ? game.phone(i) : [h(T.setHow), ...how(), p(T.setTime(set.time))],
    on(i, a, v) {
      if (game) return game.on(i, a, v);
      if (i !== null) return;
      if (a === 'time' || a === 'par' || (a === 'alt' && sfida)) set[a] = !set[a]; else if (a === 'next') game = play(set);
    },
    check: () => game?.check(),
  };
}

// Gli stessi colori per tutti, da rifare ognuno sul suo telefono. Insieme: uno alla volta. In parallelo: ognuno va avanti da solo.
// make(k, R) dà il colore da raggiungere al giro k di R, draft(prova, azione, valore) aggiorna la prova, colour(prova) dice che colore è, panel(...) la disegna.
function serie(g, { time, par }, { look = 0, each, make, draft, colour, panel }) {
  const R = g.many(8, 12), goals = Array.from({ length: R }, (_, k) => make(k, R)), done = goals.map(() => new Map()), me = new Map();
  let n = 0, phase, hidden;
  // A memoria, nella seconda metà si vedono due o tre colori insieme: quale rifare si scopre dopo.
  const crowd = goals.map((c, k) => {
    const l = [c], many = !look || k < R / 2 ? 1 : k < R * .75 ? 2 : 3;
    while (l.length < many) { const x = make(k, R); if (l.every(y => near(x, y) < 82)) l.push(x); }
    return g.shuffle(l);
  });
  const which = k => crowd[k].length > 1 ? crowd[k].indexOf(goals[k]) + 1 : 0;
  const at = i => par ? done.filter(m => m.has(i)).length : n, last = () => done[par ? R - 1 : n];
  const fresh = i => me.set(i, { seen: !look, v: null });
  const open = () => {
    phase = 'play'; hidden = !look; g.ids.forEach(fresh); g.stop();
    if (time) par ? g.timer(R * (each + look), show) : g.timer(look ? (n < R / 2 ? Math.max(3000, look - n * 500) : look) : each, look ? hide : show);
  };
  const hide = () => { hidden = true; me.forEach(x => { x.seen = true; }); g.timer(each, show); };
  const send = i => {
    const k = at(i), c = colour(me.get(i).v), s = near(goals[k], c);
    done[k].set(i, { c, s }); g.add(i, worth(s));
    if (par) { fresh(i); g.toast(i, () => T.nearBy(s, worth(s))); }
  };
  // Allo scadere vale quello che si è fatto fin lì.
  const show = () => { g.ids.forEach(i => me.get(i).v && !last().has(i) && send(i)); phase = 'show'; g.stop(); g.fx('ok'); };
  const tint = (k, i, name) => { const r = done[k].get(i); return { g: goals[k], c: r.c, s: r.s + '%', n: name }; };
  const mine = i => ({ t: 'tints', list: done.flatMap((m, k) => (par || k === n) && m.has(i) ? [{ ...tint(k, i), s: par ? done[k].get(i).s + '%' : '' }] : []) });
  const best = m => [...m].sort((a, b) => b[1].s - a[1].s).map(([i]) => i);
  open();
  return {
    host: () => phase === 'show' ? [par ? h(T.tintBest) : p(T.roundOf(n + 1, R), 1),
      { t: 'tints', list: par ? done.flatMap((m, k) => best(m).slice(0, 1).map(i => tint(k, i, g.name(i)))) : best(done[n]).map(i => tint(n, i, g.name(i))) },
      g.table(), next(par || n === R - 1 ? T.standings : T.next)]
      : par ? [big(T.ownPace), g.clock(), { t: 'rows', bar: 1, rows: g.ids.map(i => [g.name(i), '', at(i), g.color(i)]) }, next(T.enough)]
      // Il colore da ricordare si vede solo sui telefoni, altrimenti basterebbe guardare il tavolo.
      : [p(T.roundOf(n + 1, R), 1), look ? big(T.eyesDown) : { t: 'tints', list: [{ g: goals[n] }] }, g.clock(), p(T.answers(done[n].size, g.live()), 1), next(T.reveal)],
    phone: i => {
      if (phase === 'show' || last().has(i)) return [mine(i).list.length ? mine(i) : p(T.noAnswer), !par && done[n].has(i) && p(T.nearBy(done[n].get(i).s, worth(done[n].get(i).s))), phase === 'show' ? par && g.table() : p(T.waitOthers)];
      const k = at(i), x = me.get(i);
      if (!x.seen) return [p(T.roundOf(k + 1, R), 1), g.clock(), h(which(k) ? T.memMany : T.memLook), { t: 'tints', list: crowd[k].map((c, j) => ({ g: c, n: which(k) ? String(j + 1) : '' })) }, opts('seen', [[k, T.memHide]], { hot: 1 })];
      return [p(T.roundOf(k + 1, R), 1), g.clock(), ...panel(x.v, goals[k], k, which(k)), opts('ok', [[k, T.send]], { hot: 1, off: !x.v })];
    },
    on(i, a, v) {
      if (i === null) return phase === 'play' ? show() : par || n === R - 1 ? g.end() : (n++, open());
      if (phase !== 'play' || last().has(i)) return;
      const x = me.get(i);
      if (a === 'seen' && v === at(i)) x.seen = true;
      else if (a === 'ok' && x.v && v === at(i)) send(i);
      else if (x.seen) x.v = draft(x.v, a, v);
    },
    check: () => {
      if (phase !== 'play') return;
      if (g.all(last())) show();
      else if (time && !par && !hidden && g.ids.some(g.on) && g.ids.every(i => me.get(i).seen || !g.on(i))) hide();
    },
  };
}

// Un indizio porta a una casella della tavolozza. Insieme: un indizio alla volta. In parallelo: scrivono tutti, poi ognuno indovina quelli degli altri.
function indizi(g, { time, par }) {
  const PT = [3, 2, 1, 1], MANY = 5, laps = giri(g), t = turns(g, laps); let batch, todo, pick, phase, k, lap = 0;
  const cur = i => todo.get(i).find(r => !r.ans.has(i)), count = i => todo.get(i).filter(r => r.ans.has(i)).length;
  const open = () => {
    const who = !par ? [t.next()].filter(Boolean) : lap++ < laps ? g.shuffle(g.ids.filter(g.on)) : [];
    if (!who.length) return g.end();
    batch = who.map(i => ({ who: i, goal: Math.floor(g.rand() * TILES.length), clue: '', ans: new Map() }));
    phase = 'clue'; time ? g.timer(90000, guess) : g.stop();
  };
  const guess = () => {
    batch = batch.filter(r => r.clue); if (!batch.length) return open();
    // A ognuno gli indizi di chi lo segue nel giro: così tutti ne ricevono lo stesso numero.
    todo = new Map(g.ids.map(i => { const at = batch.findIndex(r => r.who === i); return [i, batch.map((_, j) => batch[(at + 1 + j) % batch.length]).filter(r => r.who !== i).slice(0, MANY)]; }));
    pick = new Map(); phase = 'guess'; const most = Math.max(...[...todo.values()].map(l => l.length));
    time ? g.timer(45000 * Math.max(1, par ? most * .7 : 1), close) : g.stop();
  };
  const send = i => { cur(i).ans.set(i, pick.get(i)); pick.delete(i); };
  const close = () => { [...pick.keys()].forEach(i => cur(i) && send(i)); k = 0; show(); };
  const show = () => {
    phase = 'show'; g.stop(); const r = batch[k]; let good = 0;
    r.ans.forEach((v, i) => { const d = steps(v, r.goal); g.add(i, PT[d] ?? 0); if (d < 2) good++; });
    g.add(r.who, Math.min(3, good)); g.fx(good ? 'ok' : 'no');
  };
  open();
  const quote = r => big(`"${r.clue}"`), palette = more => ({ t: 'palette', ...more });
  const shown = () => { const r = batch[k]; return palette({ goal: r.goal, pins: [...r.ans].map(([i, v]) => [g.name(i), v, g.color(i)]) }); };
  return {
    host: () => phase === 'clue' ? [big(par ? T.allWrite : T.clueBy(g.name(batch[0].who))), g.clock(), palette(), par && p(T.answers(batch.filter(r => r.clue).length, batch.length), 1), par ? next(T.enough) : ctl(['next', T.skipTurn, 'secondary'])]
      : phase === 'guess' ? (par ? [big(T.allGuess), g.clock(), { t: 'rows', bar: 1, rows: g.ids.map(i => [g.name(i), '', count(i), g.color(i)]) }, next(T.reveal)]
        : [quote(batch[0]), g.clock(), palette(), p(T.answers(batch[0].ans.size, g.live([batch[0].who])), 1), next(T.reveal)])
      : [p(T.clueBy(g.name(batch[k].who)), 1), quote(batch[k]), shown(), g.table(), next(k < batch.length - 1 || (par ? lap < laps : t.left) ? T.next : T.standings)],
    phone: i => {
      if (phase === 'clue') {
        const r = batch.find(x => x.who === i);
        return !r ? [h(T.clueBy(g.name(batch[0].who))), p(T.tintWait)] : r.clue ? [big(T.clueSent), p(T.waitOthers)]
          : [h(T.tintYours), g.clock(), { t: 'tints', list: [{ g: TILES[r.goal] }] }, p(T.tintRule), { t: 'in', a: 'c', n: 1, max: 40, ph: T.yourClue, go: T.send }, palette({ goal: r.goal })];
      }
      if (phase === 'guess') {
        const r = cur(i), n = count(i);
        if (!r) return !par && batch[0].who === i ? [quote(batch[0]), p(T.pokerFace), palette({ goal: batch[0].goal })] : [big(T.answerSent), p(T.waitOthers)];
        return [par && p(T.roundOf(n + 1, todo.get(i).length), 1), quote(r), g.clock(), palette({ a: 'v', sel: pick.get(i), k: n }), opts('ok', [[n, T.send]], { hot: 1, off: !pick.has(i) })];
      }
      const r = batch[k], v = r.ans.get(i);
      return [quote(r), shown(), r.who !== i && p(v === undefined ? T.noAnswer : T.points(PT[steps(v, r.goal)] ?? 0))];
    },
    on(i, a, v) {
      if (i === null) return phase === 'clue' ? guess() : phase === 'guess' ? close() : ++k < batch.length ? show() : open();
      if (a === 'c' && phase === 'clue' && text(v?.[0], 40)) { const r = batch.find(x => x.who === i); if (r && !r.clue) r.clue = text(v[0], 40); }
      if (phase !== 'guess' || !cur(i)) return;
      if (a === 'v' && Number.isInteger(v) && TILES[v]) pick.set(i, v);
      if (a === 'ok' && pick.has(i) && v === count(i)) send(i);
    },
    check: () => {
      if (phase === 'clue' && batch.some(r => r.clue) && batch.every(r => r.clue || !g.on(r.who))) guess();
      else if (phase === 'guess' && batch.some(r => r.ans.size) && g.ids.every(i => !g.on(i) || !cur(i))) close();
    },
  };
}

const GAMES = [
{
  id: 'impostore', min: 3,
  start(g) {
    const R = g.many(5, 8); let n = 0, cat, word, bad, first, phase, votes, out, pick;
    const open = () => {
      if (n++ >= R) return g.end();
      cat = g.draw('cat', Object.keys(C.PAROLE)); word = g.one(C.PAROLE[cat]);
      const live = g.ids.filter(g.on); bad = g.one(live); first = g.one(live);
      phase = 'talk'; votes = new Map(); g.stop();
    };
    const list = C.PAROLE;
    const vote = () => { phase = 'vote'; g.timer(60000, count); };
    const count = () => {
      const m = new Map(); votes.forEach(v => inc(m, v));
      out = top(m); pick = null;
      if (out.length === 1 && out[0] === bad) { phase = 'guess'; g.timer(30000, () => done(null)); g.fx('ok'); }
      else { phase = 'end'; g.stop(); g.add(bad, 3); g.fx('no'); }
    };
    const done = w => {
      pick = w; phase = 'end'; g.stop();
      if (w === word) { g.add(bad, 2); g.ids.forEach(i => votes.get(i) === bad && g.add(i, 1)); }
      else g.ids.forEach(i => i !== bad && g.add(i, 2));
      g.fx('ok');
    };
    open();
    const verdict = () => out.length !== 1 || out[0] !== bad ? T.impFree(g.name(bad)) : pick === word ? T.impGuessed(g.name(bad)) : T.impLost(g.name(bad));
    return {
      host: () => phase === 'talk' ? [p(T.roundOf(n, R), 1), h(cat), big(T.starts(g.name(first))), p(T.impHow), next(T.impVote)]
        : phase === 'vote' ? [h(T.impWho), g.clock(), p(T.votes(votes.size, g.live()), 1), next(T.closeVote)]
        : phase === 'guess' ? [big(T.impCaught(g.name(bad))), p(T.impLast), g.clock()]
        : [big(verdict()), p(T.impWord(word)), g.table(), next(n < R ? T.nextRound : T.standings)],
      phone: i => phase === 'talk' ? [h(cat), i === bad ? secret(T.impYou, T.impYouSub) : secret(word, T.impWordSub), p(T.starts(g.name(first)), 1)]
        : phase === 'vote' ? [h(T.impWho), g.clock(), others(g, i, 'v', votes.get(i))]
        : phase === 'guess' ? (i === bad ? [h(T.impYourGuess), g.clock(), opts('w', list[cat].map(w => [w, w]), { two: 1 })] : [big(T.impCaught(g.name(bad))), p(T.impWait)])
        : [big(verdict()), p(T.impWord(word))],
      on(i, a, v) {
        if (i === null) return { talk: vote, vote: count, guess: () => done(null), end: open }[phase]();
        if (a === 'v' && phase === 'vote' && v !== i && g.ids.includes(v)) votes.set(i, v);
        if (a === 'w' && phase === 'guess' && i === bad) done(v);
      },
      check: () => phase === 'vote' && g.all(votes) && count(),
    };
  },
},
{
  id: 'tombola', min: 2,
  start(g) {
    const NEED = [2, 3, 4, 5, 15, 15], POINTS = [1, 2, 3, 4, 10, 5], smorfia = C.SMORFIA;
    const bag = g.shuffle(Array.from({ length: 90 }, (_, i) => i + 1)), out = [], cards = new Map(), marks = new Map(), auto = new Set(), full = new Set();
    let level = 0, claimed = new Set(), news = () => T.tomReady, running = false;
    g.ids.forEach(i => { cards.set(i, [ticket(g.rand), ticket(g.rand)]); marks.set(i, new Set()); });
    const over = () => (level === 5 && claimed.size > 0) || !bag.length;
    const draw = () => {
      if (over()) return;
      // Chi vince con lo stesso numero divide il premio: il premio successivo si apre dopo l'estrazione.
      if (claimed.size) { level++; claimed = new Set(); }
      const k = bag.pop(); out.push(k); news = null;
      auto.forEach(i => marks.get(i).add(k));
      g.fx('tick'); g.say(`${k}. ${smorfia[k - 1]}`);
      if (running && !over()) g.timer(6000, draw); else g.stop();
    };
    const hit = (i, r) => r.filter(k => k && out.includes(k) && marks.get(i).has(k)).length;
    const winner = i => cards.get(i).findIndex((c, k) => level < 4 ? c.some(r => hit(i, r) >= NEED[level]) : !full.has(i + k) && c.reduce((s, r) => s + hit(i, r), 0) === 15);
    const last = () => out[out.length - 1];
    return {
      host: () => [
        out.length ? big(String(last()), smorfia[last() - 1]) : big(T.tom[4]), news && p(news()),
        running && !over() && g.clock(), { t: 'board', on: [...out] },
        over() ? next(T.standings) : ctl(['draw', out.length ? T.tomDraw : T.tomFirst], ['auto', running ? T.tomStop : T.tomAuto, 'secondary']),
        !over() && p(T.tomPrize(T.tom[level]), 1)],
      phone: i => [
        out.length ? big(String(last()), smorfia[last() - 1]) : h(T.tomCards), news && p(news()),
        ...cards.get(i).map(c => ({ t: 'ticket', a: 'm', rows: c, on: [...marks.get(i)] })),
        !claimed.has(i) && opts('claim', [['x', `${T.tom[level]}!`]], { hot: 1 }),
        { t: 'check', a: 'auto', x: T.tomMark, on: auto.has(i) }],
      on(i, a, v) {
        if (i === null) {
          if (over()) return g.end();
          if (a === 'auto') { running = !running; return running ? draw() : g.stop(); }
          return draw();
        }
        const m = marks.get(i);
        if (a === 'm') { v = +v; if (m.has(v)) m.delete(v); else if (out.includes(v) && cards.get(i).flat(2).includes(v)) m.add(v); else g.toast(i, () => T.tomNotYet); }
        if (a === 'auto') { if (auto.delete(i)) return; auto.add(i); cards.get(i).flat(2).forEach(k => k && out.includes(k) && m.add(k)); }
        if (a === 'claim' && !claimed.has(i)) {
          const lv = level, k = winner(i);
          if (k < 0) return g.toast(i, () => T.tomBad(T.tom[lv]));
          if (lv > 3) full.add(i + k);
          claimed.add(i); g.add(i, POINTS[lv]); g.fx('boom');
          const who = [...claimed]; news = () => T.tomWin(T.tom[lv], who.map(g.name).join(', '), POINTS[lv]); g.say(news());
          if (over()) { running = false; g.stop(); }
        }
      },
    };
  },
},
{
  id: 'quiz', min: 2,
  start(g) {
    const R = g.many(15, 25), HARD = g.many(5, 10); let n = 0, q, o, ans, phase, fast; // le ultime sono difficili
    const open = () => {
      if (n++ >= R) return g.end();
      q = n > R - HARD ? g.draw('difficili', C.DIFFICILI) : g.draw('quiz', C.QUIZ); o = g.shuffle(q.slice(1)); ans = new Map(); phase = 'ask'; fast = null; g.timer(20000, show);
    };
    const show = () => {
      phase = 'show'; fast = [...ans].find(([, v]) => v === q[1])?.[0] ?? null;
      ans.forEach((v, i) => v === q[1] && g.add(i, i === fast ? 3 : 2)); g.fx(fast ? 'ok' : 'no'); g.timer(9000, open);
    };
    open();
    const list = i => opts('r', o.map(x => [x, x, phase === 'show' ? { hit: x === q[1], n: [...ans.values()].filter(v => v === x).length } : {}]), { keys: 1, sel: ans.get(i), off: phase === 'show' });
    return {
      host: () => [p(T.questionOf(n, R), 1), big(q[0]), g.clock(), list(), phase === 'show' && p(fast ? T.fastest(g.name(fast)) : T.nobodyKnew), next(phase === 'ask' ? T.timeUp : T.next)],
      phone: i => [h(q[0]), g.clock(), list(i), phase === 'show' && p(ans.get(i) === q[1] ? (i === fast ? T.rightFast : T.right) : ans.has(i) ? T.wrong : T.noAnswer)],
      on(i, a, v) {
        if (i === null) return phase === 'ask' ? show() : open();
        if (a === 'r' && phase === 'ask' && !ans.has(i) && o.includes(v)) ans.set(i, v);
      },
      check: () => phase === 'ask' && g.all(ans) && show(),
    };
  },
},
{
  id: 'vietate', min: 4,
  start(g) {
    const s = squadre(g), R = g.many(8, 12); let n = 0, who, card, k = 0, phase = 'teams', log = [], skips;
    const ready = () => { if (n++ >= R) { s.pay(); return g.end(); } who = s.turn(); phase = 'ready'; g.stop(); };
    const go = () => { phase = 'play'; log = []; skips = 3; deal(); g.timer(60000, () => { phase = 'sum'; g.stop(); g.fx('boom'); }); };
    const deal = () => { card = g.draw('vietate', C.VIETATE); k++; };
    const show = () => ({ t: 'forbid', x: card[0], no: card.slice(1) });
    const lines = () => log.map(([w, r]) => p(`${w}: ${T.forbidLog[r]}`));
    return {
      host: () => phase === 'teams' ? [h(T.theTeams), s.lists(), next(T.begin)]
        : phase === 'ready' ? [p(`${T.turnOf(n, R)}: ${s.label()}`, 1), big(T.toPlay(g.name(who))), s.score(), next(T.startMinute)]
        : phase === 'play' ? [p(s.label(), 1), big(T.speaks(g.name(who))), g.clock(), s.score(), ...lines().slice(-1), next(T.endTurn)]
        : [h(T.timeUp), ...lines(), s.score(), next(n < R ? T.nextTurn : T.standings)],
      phone: i => phase === 'teams' ? [h(T.yourTeam(s.label(s.of(i)))), s.lists()]
        : phase === 'ready' ? (i === who ? [big(T.yourTurn), p(T.whenReady), opts('go', [['x', T.go]], { hot: 1 })] : [h(T.toPlay(g.name(who))), s.score()])
        : phase === 'play' ? (i === who ? [g.clock(), show(), opts('y', [[k, T.guessed]], { hot: 1 }), opts('s', [[k, T.skipN(skips)]], { off: !skips })]
          : s.of(i) === s.side ? [g.clock(), big(T.guessNow), p(T.listenTo(g.name(who)))]
          : [g.clock(), show(), opts('f', [[k, T.foul]], { hot: 1 })])
        : [h(T.timeUp), ...lines(), s.score()],
      on(i, a, v) {
        if (i === null) return { teams: ready, ready: go, play: () => { phase = 'sum'; g.stop(); }, sum: ready }[phase]();
        if (a === 'go' && phase === 'ready' && i === who) return go();
        if (phase !== 'play' || +v !== k) return;
        if (a === 'y' && i === who) { s.pts[s.side]++; log.push([card[0], 0]); g.fx('ok'); deal(); }
        if (a === 's' && i === who && skips) { skips--; log.push([card[0], 1]); deal(); }
        if (a === 'f' && s.of(i) !== s.side) { s.pts[s.side]--; log.push([card[0], 2]); g.fx('no'); deal(); }
      },
    };
  },
},
{
  id: 'verita', min: 3, spicy: 1,
  start(g) {
    const t = turns(g, giri(g)); let who, phase, kind, task, votes, ok;
    const open = () => { who = t.next(); if (!who) return g.end(); phase = 'pick'; votes = new Map(); g.stop(); };
    // Verità +1, obbligo +2. Chi si rifiuta paga pegno: nessun punto se lo fa, -1 se non lo fa.
    const close = () => { phase = 'end'; ok = passa(votes); g.add(who, kind === 'p' ? (ok ? 0 : -1) : ok ? (kind === 'v' ? 1 : 2) : 0); g.fx(ok ? 'ok' : 'no'); };
    const choose = v => { kind = v; task = v === 'v' ? g.draw('verita', C.VERITA) : g.draw('sfide', C.SFIDE); phase = 'do'; votes = new Map(); };
    open();
    return {
      host: () => phase === 'pick' ? [big(T.toPlay(g.name(who))), p(T.tdPick), ctl(['next', T.skipTurn, 'secondary'])]
        : phase === 'do' ? [h(`${g.name(who)}: ${T.tdKind[kind]}`), big(task), p(T.judged(votes.size, g.live([who])), 1), next(T.closeVote)]
        : [big(ok ? T.passed(g.name(who)) : T.failed(g.name(who))), g.table(), next()],
      phone: i => phase === 'pick' ? (i === who ? [big(T.tdQuestion), opts('k', [['v', T.tdTruth], ['s', T.tdDare]], { hot: 1 })] : [h(T.choosing(g.name(who)))])
        : phase === 'do' ? [h(T.tdKind[kind]), big(task), ...giudizio(g, who, votes, i), i === who && kind !== 'p' && opts('k', [['p', T.tdRefuse]])] : [big(ok ? T.pass : T.fail)],
      on(i, a, v) {
        if (i === null) return { pick: open, do: close, end: open }[phase]();
        if (a === 'k' && i === who && phase === 'pick') choose(v === 's' ? 's' : 'v');
        else if (a === 'k' && i === who && phase === 'do' && v === 'p' && kind !== 'p') choose('p');
        if (a === 'j' && phase === 'do' && i !== who) votes.set(i, v);
      },
      check: () => phase === 'do' && g.all(votes, [who]) && close(),
    };
  },
},
{
  id: 'cappello', min: 4,
  start(g) {
    const s = squadre(g), words = new Map(), each = g.ids.length > 10 ? 1 : g.ids.length > 6 ? 2 : 3; let all, pool, giro = 0, who, w, phase = 'write', got = 0, k = 0;
    const begin = () => {
      all = [...words.values()].flat(); while (all.length < 12) all.push(g.draw('indovina', C.INDOVINA));
      all = [...new Set(all)]; pool = g.shuffle(all); ready();
    };
    const ready = () => { who = s.turn(); phase = 'ready'; g.stop(); };
    const go = () => { phase = 'play'; got = 0; w = pool.pop(); k++; g.timer(60000, () => { pool.unshift(w); phase = 'sum'; g.stop(); g.fx('boom'); }); };
    const after = () => {
      if (pool.length) return ready();
      if (++giro === 3) { s.pay(); return g.end(); }
      pool = g.shuffle(all); ready();
    };
    return {
      host: () => phase === 'write' ? [h(T.hatWrite(each)), p(T.hatWriteSub), p(T.doneOf(words.size, g.live()), 1), s.lists(), next(T.enough)]
        : phase === 'ready' ? [p(T.roundOf(giro + 1, 3), 1), h(T.hatRounds[giro]), big(T.toPlay(g.name(who))), p(`${s.label()}. ${T.hatLeft(pool.length)}`), s.score(), next(T.go)]
        : phase === 'play' ? [h(T.hatRounds[giro]), big(g.name(who)), g.clock(), s.score(), next(T.endTurn)]
        : [big(T.hatGot(got)), s.score(), next()],
      phone: i => phase === 'write' ? (words.has(i) ? [big(T.hatIn), p(T.waitOthers)] : [h(T.hatWrite(each)), { t: 'in', a: 'w', n: each, max: 30, ph: T.aWord, go: T.hatPut }])
        : phase === 'ready' ? (i === who ? [h(T.hatRounds[giro]), big(T.yourTurn), opts('go', [['x', T.go]], { hot: 1 })] : [h(T.toPlay(g.name(who))), p(T.hatRounds[giro])])
        : phase === 'play' ? (i === who ? [g.clock(), p(T.hatRounds[giro], 1), big(w), opts('y', [[k, T.guessed]], { hot: 1 }), opts('s', [[k, T.later]], { off: !pool.length })]
          : [g.clock(), big(s.of(i) === s.side ? T.guessNow : T.hushWatch)])
        : [big(T.hatGot(got)), s.score()],
      on(i, a, v) {
        if (i === null) return { write: begin, ready: go, play: () => { pool.unshift(w); phase = 'sum'; g.stop(); }, sum: after }[phase]();
        if (a === 'w' && phase === 'write' && Array.isArray(v)) words.set(i, v.map(x => text(x, 30)).filter(Boolean).slice(0, each));
        if (a === 'go' && phase === 'ready' && i === who) return go();
        if (phase !== 'play' || i !== who || +v !== k) return;
        if (a === 'y') { got++; s.pts[s.side]++; g.fx('ok'); k++; if (pool.length) w = pool.pop(); else { phase = 'sum'; g.stop(); } }
        if (a === 's' && pool.length) { pool.unshift(w); w = pool.pop(); k++; }
      },
      check: () => phase === 'write' && g.all(words) && begin(),
    };
  },
},
{
  id: 'chisono', min: 3,
  start(g) {
    const t = turns(g, giri(g)); let who, w, k = 0, got, phase;
    const open = () => { who = t.next(); if (!who) return g.end(); phase = 'ready'; g.stop(); };
    const deal = () => { w = g.draw('indovina', C.INDOVINA); k++; };
    const go = () => { phase = 'play'; got = 0; deal(); g.timer(90000, end); };
    const end = () => { phase = 'sum'; g.stop(); g.fx('boom'); };
    open();
    return {
      host: () => phase === 'ready' ? [big(T.toPlay(g.name(who))), p(T.whoHow), next(T.go)]
        : phase === 'play' ? [big(g.name(who)), g.clock(), p(T.guessedN(got)), next(T.endTurn)]
        : [big(`${g.name(who)}: ${T.points(got)}`), g.table(), next(t.left ? T.next : T.standings)],
      phone: i => phase === 'ready' ? [i === who ? big(T.yourTurn) : h(T.toPlay(g.name(who))), p(i === who ? T.whoYou : T.whoOthers)]
        : phase === 'play' ? (i === who ? [g.clock(), big(T.whoAsk), p(T.whoAskSub)] : [g.clock(), big(w), p(T.whoYesNo, 1), opts('y', [[k, T.guessed]], { hot: 1 }), opts('s', [[k, T.changeWord]])])
        : [big(`${g.name(who)}: ${T.points(got)}`)],
      on(i, a, v) {
        if (i === null) return { ready: go, play: end, sum: open }[phase]();
        if (phase !== 'play' || i === who || +v !== k) return;
        if (a === 'y') { got++; g.add(who, 1); g.fx('ok'); deal(); }
        if (a === 's') deal();
      },
    };
  },
},
{
  id: 'probabile', min: 3, spicy: 1,
  start: g => sondaggio(g, { rounds: g.many(12, 18), ask: () => { const x = C.likely(g.draw('probabile', C.PROBABILE)); return { x: () => x, o: g.ids.map(i => [i, g.name(i), { c: g.color(i) }]) }; } }),
},
{
  id: 'patata', min: 3,
  start(g) {
    let cat, who, phase, hops, n = 0;
    const ord = g.shuffle(g.ids), out = new Set(), quick = ord.length > 8;
    const alive = () => ord.filter(i => !out.has(i) && g.on(i));
    const after = i => { for (let k = 1; k <= ord.length; k++) { const x = ord[(ord.indexOf(i) + k) % ord.length]; if (!out.has(x) && g.on(x)) return x; } return i; };
    const ready = () => {
      const l = alive();
      if (l.length < 2) { l.forEach(i => g.add(i, 3)); return g.end(); }
      n++; cat = g.draw('categorie', C.CATEGORIE); phase = 'ready'; who = who ? after(who) : l[0]; g.stop();
    };
    const go = () => { phase = 'play'; hops = 0; g.fx('music'); g.timer((quick ? 7000 : 12000) + g.rand() * (quick ? 12000 : 25000), boom, true); };
    const boom = () => { phase = 'boom'; g.stop(); g.fx('hush'); g.fx('boom'); out.add(who); ord.forEach(i => !out.has(i) && g.add(i, 1)); };
    ready();
    return {
      host: () => phase === 'ready' ? [p(T.stillIn(alive().length), 1), h(cat), big(T.starts(g.name(who))), next(T.potLight)]
        : phase === 'play' ? [h(cat), big(T.potHas(g.name(who))), p(T.potHops(hops), 1)]
        : [big(T.potOut(g.name(who))), p(T.potOutSub), g.table(), next(alive().length > 1 ? T.nextRound : T.standings)],
      phone: i => out.has(i) && phase !== 'boom' ? [big(T.youreOut), p(T.watchOthers)]
        : phase === 'ready' ? [h(cat), i === who ? big(T.youStart) : p(T.starts(g.name(who)))]
        : phase === 'play' ? (i === who ? [h(cat), opts('p', [[hops, T.potPass]], { hot: 1, huge: 1 })] : [h(cat), big(T.potHas(g.name(who))), after(who) === i && p(T.youreNext)])
        : [big(i === who ? T.potBurnt : out.has(i) ? T.youreOut : T.potSafe)],
      on(i, a, v) {
        if (i === null) { if (phase === 'play') return; return phase === 'ready' ? go() : ready(); }
        if (a === 'p' && phase === 'play' && i === who && +v === hops) { hops++; who = after(who); }
      },
      check: () => { if (phase === 'play' && !g.on(who)) who = after(who); },
    };
  },
},
{
  id: 'uno10', min: 3,
  start(g) {
    const t = turns(g, giri(g)); let who, num, sit, ans, phase;
    const open = () => { who = t.next(); if (!who) return g.end(); num = 1 + Math.floor(g.rand() * 10); sit = g.draw('volume', C.VOLUME); ans = new Map(); phase = 'act'; g.stop(); };
    const show = () => {
      phase = 'show'; let good = 0;
      ans.forEach((v, i) => { const d = Math.abs(v - num); if (d < 2) { g.add(i, d ? 1 : 3); good++; } });
      if (good) g.add(who, Math.min(3, good)); g.fx(good ? 'ok' : 'no');
    };
    open();
    const scale = () => ({ t: 'scale', l: '1', r: '10', goal: [(num - 1) * 10, 10], pins: [...ans].map(([i, v]) => [g.name(i), (v - .5) * 10, g.color(i)]) });
    return {
      host: () => phase === 'act' ? [h(sit), big(T.acts(g.name(who))), p(T.scaleHow), p(T.answers(ans.size, g.live([who])), 1), next(T.reveal)]
        : [big(T.itWas(num)), scale(), g.table(), next(t.left ? T.next : T.standings)],
      phone: i => phase === 'act' ? (i === who ? [h(sit), secret(String(num), T.scaleYou)]
        : [h(sit), { t: 'range', a: 'v', min: 1, max: 10, l: '1', r: '10', v: ans.get(i) }]) : [big(T.itWas(num)), scale()],
      on(i, a, v) {
        if (i === null) return phase === 'act' ? show() : open();
        if (a === 'v' && phase === 'act' && i !== who) ans.set(i, clamp(v, 1, 10));
      },
      check: () => phase === 'act' && g.all(ans, [who]) && show(),
    };
  },
},
{
  id: 'conosci', min: 3,
  start(g) {
    const t = turns(g, giri(g)); let who, q, ans, phase;
    const open = () => { who = t.next(); if (!who) return g.end(); q = g.draw('conosco', C.CONOSCO); ans = new Map(); phase = 'ask'; g.stop(); };
    const show = () => {
      if (!ans.has(who)) return open();
      phase = 'show'; let good = 0;
      ans.forEach((v, i) => { if (i !== who && v === ans.get(who)) { g.add(i, 2); good++; } });
      if (good * 2 >= ans.size - 1 && good) g.add(who, 1); g.fx(good ? 'ok' : 'no');
    };
    open();
    const list = i => opts('r', q.slice(1).map(x => [x, x, phase === 'show' ? { hit: x === ans.get(who), n: [...ans].filter(([k, v]) => k !== who && v === x).length } : {}]), { sel: ans.get(i), off: phase === 'show' });
    return {
      host: () => [h(T.about(g.name(who))), big(q[0]), list(), phase === 'ask' ? p(T.answers(ans.size, g.live()), 1) : g.table(), next(phase === 'ask' ? T.reveal : t.left ? T.next : T.standings)],
      phone: i => [p(i === who ? T.aboutYou : T.aboutGuess(g.name(who))), h(q[0]), list(i), phase === 'show' && i !== who && p(ans.get(i) === ans.get(who) ? T.knowYes : T.knowNo)],
      on(i, a, v) {
        if (i === null) return phase === 'ask' ? show() : open();
        if (a === 'r' && phase === 'ask' && q.includes(v, 1)) ans.set(i, v);
      },
      check: () => phase === 'ask' && g.all(ans) && show(),
    };
  },
},
{
  id: 'foto', min: 3,
  start(g) {
    const LV = [4, 6, 9, 13, 20, 32, 56, 0], pics = new Map(); let q, who, lv, phase = 'load', buzz, outs, res;
    const open = () => { who = q.shift(); if (!who) return g.end(); lv = 0; outs = new Set(); phase = 'show'; buzz = null; tick(); };
    const tick = () => g.timer(4000, () => { if (lv < LV.length - 1) { lv++; tick(); } else finish(null); });
    const finish = i => { phase = 'end'; g.stop(); res = i; if (i) { g.add(i, Math.max(1, 5 - Math.floor(lv / 2))); g.add(who, 1); } g.fx(i ? 'ok' : 'no'); };
    return {
      host: () => phase === 'load' ? [h(T.picChoose), p(T.picHow), p(T.picCount(pics.size), 1), next(pics.size ? T.begin : T.backToGames)]
        : [p(T.picOf(g.name(who)), 1), { t: 'photo', src: pics.get(who).src, px: phase === 'end' ? 0 : LV[lv] },
          phase === 'buzz' ? big(T.picAsk(g.name(buzz))) : phase === 'end' ? big(pics.get(who).x, res ? T.picBy(g.name(res)) : T.picNobody) : g.clock(),
          next(phase === 'end' ? T.next : T.reveal)],
      phone: i => phase === 'load' ? (pics.has(i) ? [big(T.picReady), p(T.picSecret)] : [h(T.picUpload), { t: 'photoin', a: 'foto' }])
        : phase === 'end' ? [big(pics.get(who).x)]
        : i === who ? (phase === 'buzz' ? [h(T.picJudge(g.name(buzz))), p(T.picAnswer(pics.get(who).x)), opts('ok', [['si', T.correct], ['no', T.incorrect]], { two: 1 })] : [h(T.picYours), p(T.pokerFace)])
        : phase === 'buzz' ? [big(buzz === i ? T.sayIt : T.picAnswering(g.name(buzz)))]
        : [opts('b', [['x', outs.has(i) ? T.alreadyWrong : T.gotIt]], { hot: 1, huge: 1, off: outs.has(i) })],
      on(i, a, v) {
        if (i === null) {
          if (phase === 'load') { if (!pics.size) return g.quit(); q = g.shuffle([...pics.keys()]); return open(); }
          return phase === 'end' ? open() : finish(null);
        }
        if (a === 'foto' && phase === 'load' && typeof v?.src === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v.src)) pics.set(i, { src: v.src, x: text(v.x, 40) || '?' });
        if (a === 'b' && phase === 'show' && i !== who && !outs.has(i)) { buzz = i; phase = 'buzz'; g.stop(); g.fx('tick'); }
        if (a === 'ok' && phase === 'buzz' && i === who) { if (v === 'si') finish(buzz); else { outs.add(buzz); phase = 'show'; g.fx('no'); g.ids.every(x => x === who || outs.has(x) || !g.on(x)) ? finish(null) : tick(); } }
      },
    };
  },
},
{
  id: 'fortuna', min: 2,
  start(g) {
    const ROUNDS = g.many(7, 10), bank = new Map(g.ids.map(i => [i, 0])); let n = 0, step, inside, pot, pick, phase, bad, risk;
    const round = () => { if (n++ >= ROUNDS) { g.podium(bank); return g.end(); } inside = new Set(g.ids.filter(g.on)); pot = 0; step = 0; ask(); };
    const ask = () => { step++; risk = Math.min(.6, .05 + step * .07); pick = new Map(); phase = 'ask'; g.timer(15000, roll); };
    const roll = () => {
      inside.forEach(i => { if (pick.get(i) !== 'go') { inside.delete(i); inc(bank, i, pot); } });
      if (!inside.size) { bad = false; phase = 'end'; g.stop(); return; }
      bad = g.rand() < risk;
      if (bad) { phase = 'end'; g.stop(); g.fx('boom'); } else { pot += step + 1; g.fx('ok'); ask(); }
    };
    round();
    const table = () => ({ t: 'rows', rows: [...bank].sort((a, b) => b[1] - a[1]).map(([i, v]) => [g.name(i), inside.has(i) && phase === 'ask' ? T.inPlay : '', v, g.color(i)]) });
    const pct = () => `${Math.round(risk * 100)}%`;
    return {
      host: () => phase === 'ask' ? [p(T.roundOf(n, ROUNDS), 1), big(T.pot(pot)), p(T.olive(step, pct())), g.clock(), table()]
        : [big(bad ? T.oliveHot : T.allSafe), p(bad ? T.emptyHanded([...inside].map(g.name).join(', ')) : T.allSafeSub), table(), next(n < ROUNDS ? T.nextRound : T.standings)],
      phone: i => phase === 'ask' ? (inside.has(i) ? [big(T.pot(pot)), p(T.risk(pct())), g.clock(), opts('c', [['go', T.goOn], ['stop', T.stopWith(pot)]], { sel: pick.get(i) })] : [big(T.safeWith(bank.get(i))), p(T.watchOthers)])
        : [big(bad && inside.has(i) ? T.burnt : T.youHave(bank.get(i) ?? 0))],
      on(i, a, v) {
        if (i === null) return phase === 'end' ? round() : roll();
        if (a === 'c' && phase === 'ask' && inside.has(i)) pick.set(i, v);
      },
      check: () => { if (phase === 'ask' && [...inside].every(i => pick.has(i) || !g.on(i)) && [...inside].some(g.on)) roll(); },
    };
  },
},
{
  id: 'ventuno', min: 3,
  start(g) {
    const MAX = 6, rules = [], bag = g.shuffle(C.REGOLE); let phase = 'count', who, three, news = () => T.twStart;
    const add = r => { rules.push(r); g.ids.forEach(k => g.add(k, 1)); g.fx('ok'); g.say(r); news = () => T.twRestart; phase = 'count'; if (rules.length >= MAX) phase = 'last'; };
    const list = () => rules.length ? { t: 'rows', rows: rules.map((r, k) => [String(k + 1), r]) } : p(T.twNoRules);
    return {
      host: () => phase === 'rule' ? [big(T.twSaid(g.name(who))), p(T.twChoosing), list(), ctl(['next', T.twPickForMe, 'secondary'])]
        : [p(T.twCount(rules.length, MAX), 1), big(news()), list(), next(T.finish)],
      phone: i => phase === 'rule' ? (i === who ? [h(T.twYourRule), opts('r', three.map((r, k) => [k, r])), p(T.twOwn), { t: 'in', a: 'own', n: 1, max: 80, ph: T.twOwnPh, go: T.twAdd }] : [big(T.twSaid(g.name(who))), p(T.twChoosing)])
        : [h(T.twInForce), list(), phase === 'count' && opts('said', [['x', T.twMe]], { hot: 1 }), p(T.twWrong), others(g, null, 'x')],
      on(i, a, v) {
        if (i === null) return phase === 'rule' ? add(three[0]) : g.end();
        if (a === 'said' && phase === 'count') { who = i; three = [0, 1, 2].map(() => bag.length ? bag.pop() : g.draw('regole', C.REGOLE)); phase = 'rule'; g.fx('tick'); }
        if (phase === 'rule' && i === who) { if (a === 'r' && three[v]) add(three[v]); if (a === 'own' && text(v?.[0], 80)) add(text(v[0], 80)); return; }
        if (a === 'x' && phase !== 'rule' && g.ids.includes(v)) { g.add(v, -1); news = () => T.twMistake(g.name(v)); g.fx('no'); }
      },
    };
  },
},
{
  id: 'simon', min: 2,
  start(g) {
    const MAX = 25, inside = new Set(g.ids); let n = 0, phase = 'wait', real, not, goal, grid, ans, gone = [], last = [], order;
    const open = () => {
      const live = [...inside].filter(g.on);
      if (live.length < 2 || n >= MAX) return finish(live);
      n++; const some = g.shuffle(C.OGGETTI).slice(0, n > 12 ? 12 : n > 6 ? 9 : 6); goal = some[0]; real = g.rand() < .65; not = g.rand() < .25;
      order = C.order(real, not, goal[2]); grid = g.shuffle(some); ans = new Map(); phase = 'go';
      g.timer(Math.max(2300, 5600 - n * 220), close); g.fx('tick'); g.say(order);
    };
    // Vince l'ultimo rimasto. Se escono tutti insieme vince Simon, e gli ultimi si consolano.
    const finish = live => { live.forEach(i => g.add(i, 5)); gone.forEach(i => g.add(i, 2)); g.end(); };
    const good = v => real ? v !== undefined && (not ? v !== goal[1] : v === goal[1]) : v === undefined;
    const close = () => {
      phase = 'res'; last = [...inside].filter(i => !good(ans.get(i)));
      last.forEach(i => inside.delete(i)); if (last.length) gone = last; inside.forEach(i => g.add(i, 1));
      g.fx(last.length ? 'no' : 'ok'); g.timer(4000, open);
    };
    g.timer(5000, open);
    return {
      host: () => phase === 'wait' ? [big(T.fingersReady), p(T.simonHow(C.simon)), g.clock()]
        : phase === 'go' ? [p(T.stillIn(inside.size), 1), big(order), g.clock()]
        : [big(real ? T.simonReal : T.simonTrap), p(last.length ? T.simonOut(last.map(g.name).join(', ')) : T.simonNone), p(T.stillIn(inside.size), 1)],
      phone: i => phase === 'wait' ? [big(T.fingersReady), p(T.simonHow(C.simon)), g.clock()]
        : !inside.has(i) ? [big(T.youreOut), p(T.watchOthers)]
        : phase === 'go' ? [h(order), g.clock(), { t: 'cards', a: 't', cards: grid.map(([e, x]) => ({ e, x, v: x, mine: ans.get(i) === x })) }]
        : [big(T.stillInYou), p(order)],
      on(i, a, v) {
        if (i === null) return;
        if (a === 't' && phase === 'go' && inside.has(i) && !ans.has(i) && grid.some(c => c[1] === v)) ans.set(i, v);
      },
      check: () => phase === 'go' && real && [...inside].some(g.on) && [...inside].every(i => ans.has(i) || !g.on(i)) && close(),
    };
  },
},
{
  id: 'mercante', min: 3,
  start(g) {
    // Due mazzi uguali da 40: uno si distribuisce e si vende, dall'altro escono i premi coperti.
    const deck = C.OGGETTI, N = g.ids.length, each = N < 6 ? 4 : N < 9 ? 3 : N < 14 ? 2 : 1, STAKE = 10;
    const SHARE = N < 8 ? [50, 30, 20] : N < 13 ? [40, 30, 20, 10] : [40, 25, 15, 12, 8];
    const icon = new Map(deck.map(([e, x]) => [x, e])), hand = g.shuffle(deck.map(c => c[1])), own = new Map(), coins = new Map(g.ids.map(i => [i, 40 - STAKE]));
    let at = 0; for (let k = 0; k < each; k++) g.ids.forEach(i => own.set(hand[at++], i));
    const rest = hand.slice(at), size = Math.ceil(rest.length / 5), lots = Array.from({ length: 5 }, (_, k) => ({ c: rest.slice(k * size, (k + 1) * size), blind: g.rand() < .4 })).filter(l => l.c.length);
    const red = g.shuffle(hand), prizes = red.slice(0, SHARE.length), fall = red.slice(SHARE.length), dead = new Set(), sale = new Map(), picked = new Map();
    let pot = STAKE * N, phase = 'deal', lot = -1, bid = 0, by = null, news = () => '', paused = false, pays;
    const name = x => `${icon.get(x)} ${x}`;
    const open = () => {
      if (++lot >= lots.length) {
        phase = 'fall'; pays = SHARE.map(s => Math.floor(pot * s / 100)); pays[0] += pot - pays.reduce((a, b) => a + b, 0);
        news = () => T.merFall; return g.timer(6000, drop);
      }
      bid = 0; by = null; phase = 'bid'; g.timer(14000, sold);
    };
    const sold = () => { if (by) { inc(coins, by, -bid); pot += bid; lots[lot].c.forEach(c => own.set(c, by)); g.fx('ok'); } open(); };
    const close = c => { dead.add(c); sale.delete(c); picked.forEach((v, i) => v === c && picked.delete(i)); };
    const drop = () => {
      if (!fall.length) return prize();
      const l = fall.splice(-(fall.length > 10 ? 2 : 1)); l.forEach(close); g.fx('tick');
      news = () => T.merOut(l.map(name).join(', ')); g.timer(fall.length > 10 ? 3500 : 5500, drop);
    };
    const prize = () => {
      phase = 'prize'; sale.clear(); picked.clear(); const k = prizes.length - 1, c = prizes.pop(), i = own.get(c), v = pays[k]; close(c); if (i) inc(coins, i, v);
      news = () => i ? T.merWin(name(c), g.name(i), v, k + 1) : T.merNone(name(c), v); g.fx('boom');
      if (k) g.timer(6000, prize); else { phase = 'end'; g.stop(); g.podium(coins); }
    };
    const mine = i => [...own].filter(([, o]) => o === i).map(([c]) => c);
    const card = (x, more) => ({ e: icon.get(x), x, v: x, dead: dead.has(x), ...more });
    const board = () => ({ t: 'cards', cards: deck.map(([, x]) => card(x, { sub: own.has(x) ? g.name(own.get(x)) : '' })) });
    const purse = () => ({ t: 'rows', rows: [...coins].sort((a, b) => b[1] - a[1]).map(([i, v]) => [g.name(i), T.nCards(mine(i).filter(c => !dead.has(c)).length), v, g.color(i)]) });
    const prizeList = () => ({ t: 'rows', rows: pays.map((v, k) => [T.prizeN(k + 1), '', v]) });
    const lotText = () => lots[lot].blind ? T.merBlind(lots[lot].c.length) : lots[lot].c.map(name).join(', ');
    return {
      host: () => phase === 'deal' ? [h(T.merDealt), p(T.merHow(STAKE, SHARE.length)), big(T.merPot(pot)), purse(), next(T.merOpen)]
        : phase === 'bid' ? [p(`${T.merLot(lot + 1, lots.length)}. ${T.merPot(pot)}`, 1), big(lotText()), h(by ? T.merBid(g.name(by), bid) : T.merWhoBids), g.clock(), purse()]
        : phase === 'fall' ? [big(news()), p(T.merLeft(fall.length + prizes.length, prizes.length), 1), ctl(['pause', paused ? T.merResume : T.merPause, 'secondary']), prizeList(), board()]
        : [big(news()), purse(), phase === 'end' && next(T.standings)],
      phone: i => [p(T.youHaveCoins(coins.get(i))),
        phase === 'bid' && h(T.merAuction(lotText())), phase === 'bid' && g.clock(),
        phase === 'bid' && (by === i ? p(T.merLead(bid)) : opts('b', [1, 3, 10].map(k => [bid + k, T.merOffer(bid + k)]).filter(([k]) => k <= coins.get(i)))),
        phase !== 'deal' && phase !== 'bid' && h(news()),
        phase === 'fall' && sale.size > 0 && opts('buy', [...sale].filter(([c]) => own.get(c) !== i).map(([c, v]) => [c, T.merBuy(name(c), g.name(own.get(c)), v), { off: v > coins.get(i) }])),
        { t: 'cards', a: phase === 'fall' ? 'pick' : undefined, cards: mine(i).map(c => card(c, { mine: picked.get(i) === c, sub: sale.has(c) ? T.merOnSale(sale.get(c)) : '' })) },
        phase === 'fall' && (picked.has(i) ? opts('sell', [5, 10, 20, 40].map(v => [v, T.merSell(picked.get(i), v)]), { two: 1 }) : p(T.merTapToSell, 1))].filter(Boolean),
      on(i, a, v) {
        if (i === null) {
          if (phase === 'deal') open(); else if (phase === 'end') g.end();
          else if (phase === 'fall' && a === 'pause') { paused = !paused; paused ? g.stop() : g.timer(2500, drop); }
          return;
        }
        if (a === 'b' && phase === 'bid' && by !== i && Number.isInteger(v) && v > bid && v <= bid + 10 && v <= coins.get(i)) { bid = v; by = i; g.timer(6000, sold); }
        if (phase !== 'fall') return;
        if (a === 'pick' && own.get(v) === i && !dead.has(v)) { if (sale.delete(v)) return; picked.get(i) === v ? picked.delete(i) : picked.set(i, v); }
        if (a === 'sell' && picked.has(i) && [5, 10, 20, 40].includes(v)) { sale.set(picked.get(i), v); picked.delete(i); }
        if (a === 'buy' && sale.has(v) && own.get(v) !== i && sale.get(v) <= coins.get(i)) { inc(coins, i, -sale.get(v)); inc(coins, own.get(v), sale.get(v)); own.set(v, i); sale.delete(v); g.fx('ok'); }
      },
    };
  },
},
{
  id: 'sintonia', min: 3,
  start(g) {
    const t = turns(g, giri(g)); let who, s, goal, clue, ans, phase;
    const open = () => { who = t.next(); if (!who) return g.end(); s = g.draw('scale', C.SCALE); goal = 6 + Math.floor(g.rand() * 89); clue = ''; ans = new Map(); phase = 'clue'; g.stop(); };
    const show = () => {
      phase = 'show'; let sum = 0;
      ans.forEach((v, i) => { const d = Math.abs(v - goal); sum += d; g.add(i, d <= 5 ? 4 : d <= 11 ? 3 : d <= 20 ? 2 : 0); });
      if (ans.size) g.add(who, sum / ans.size <= 11 ? 3 : sum / ans.size <= 20 ? 1 : 0); g.fx('ok');
    };
    open();
    const scale = pins => ({ t: 'scale', l: s[0], r: s[1], goal: [goal - 5, 10], pins: pins ? [...ans].map(([i, v]) => [g.name(i), v, g.color(i)]) : [] });
    return {
      host: () => phase === 'clue' ? [h(`${s[0]} / ${s[1]}`), big(T.clueBy(g.name(who))), ctl(['next', T.skipTurn, 'secondary'])]
        : phase === 'guess' ? [h(`${s[0]} / ${s[1]}`), big(`"${clue}"`), p(T.answers(ans.size, g.live([who])), 1), next(T.reveal)]
        : [big(`"${clue}"`), scale(1), g.table(), next(t.left ? T.next : T.standings)],
      phone: i => phase === 'clue' ? (i === who ? [h(T.targetHere), scale(), p(T.clueHow), { t: 'in', a: 'c', n: 1, max: 40, ph: T.yourClue, go: T.send }] : [h(T.clueBy(g.name(who))), p(`${s[0]} / ${s[1]}`)])
        : phase === 'guess' ? (i === who ? [big(`"${clue}"`), scale(), p(T.pokerFace)] : [big(`"${clue}"`), { t: 'range', a: 'v', min: 0, max: 100, l: s[0], r: s[1], v: ans.get(i) }])
        : [big(`"${clue}"`), scale(1)],
      on(i, a, v) {
        if (i === null) return { clue: open, guess: show, show: open }[phase]();
        if (a === 'c' && phase === 'clue' && i === who && text(v?.[0], 40)) { clue = text(v[0], 40); phase = 'guess'; }
        if (a === 'v' && phase === 'guess' && i !== who) ans.set(i, clamp(v, 0, 100));
      },
      check: () => phase === 'guess' && g.all(ans, [who]) && show(),
    };
  },
},
{
  id: 'preferiresti', min: 3, spicy: 1,
  start: g => sondaggio(g, { rounds: g.many(12, 18), after: () => T.defend, ask: () => { const d = g.draw('dilemmi', C.DILEMMI); return { x: () => T.wouldYou, o: [['a', d[0]], ['b', d[1]]] }; } }),
},
{
  id: 'trecose', min: 3,
  start(g) {
    const t = turns(g, giri(g) + 1), played = new Map(), secs = () => Math.max(5, 9 - played.get(who)); let who, x, votes, phase, ok;
    const open = () => { who = t.next(); if (!who) return g.end(); inc(played, who); x = g.draw('tre', C.TRE); votes = new Map(); phase = 'ready'; g.stop(); };
    const go = () => { phase = 'go'; g.timer(secs() * 1000, () => { phase = 'judge'; g.stop(); g.fx('boom'); }); };
    const close = () => { phase = 'end'; ok = passa(votes); if (ok) g.add(who, 2); g.fx(ok ? 'ok' : 'no'); };
    open();
    return {
      host: () => phase === 'ready' ? [big(T.toPlay(g.name(who))), p(T.threeReady(secs())), next(T.go)]
        : phase === 'go' ? [p(T.threeSay(g.name(who)), 1), big(x), g.clock()]
        : phase === 'judge' ? [h(x), big(T.threeValid), p(T.judged(votes.size, g.live([who])), 1), next(T.closeVote)]
        : [big(ok ? T.passed(g.name(who)) : T.failed(g.name(who))), g.table(), next(t.left ? T.next : T.standings)],
      phone: i => phase === 'ready' ? (i === who ? [big(T.yourTurn), opts('go', [['x', T.go]], { hot: 1 })] : [h(T.toPlay(g.name(who)))])
        : phase === 'go' ? [p(T.threeSay(g.name(who))), big(x), g.clock()]
        : phase === 'judge' ? [p(x), ...giudizio(g, who, votes, i)] : [big(ok ? T.pass : T.fail)],
      on(i, a, v) {
        if (i === null) return { ready: go, go() {}, judge: close, end: open }[phase]();
        if (a === 'go' && phase === 'ready' && i === who) go();
        if (a === 'j' && phase === 'judge' && i !== who) votes.set(i, v);
      },
      check: () => phase === 'judge' && g.all(votes, [who]) && close(),
    };
  },
},
{
  id: 'dizionario', min: 3,
  start(g) {
    const R = g.many(5, 8); let n = 0, w, fakes, list, votes, phase;
    const open = () => { if (n++ >= R) return g.end(); w = g.draw('rare', C.RARE); fakes = new Map(); votes = new Map(); phase = 'write'; g.timer(180000, vote); };
    const vote = () => { list = g.shuffle([['vero', w[1]], ...fakes]); phase = 'vote'; g.timer(90000, show); };
    // Un punto a chi trova la definizione vera, uno all'autore per ogni voto ricevuto.
    const show = () => { phase = 'show'; g.stop(); votes.forEach((v, i) => g.add(v === 'vero' ? i : v, 1)); g.fx('ok'); };
    open();
    const res = () => opts('', list.map(([k, x]) => [k, x, { hit: k === 'vero', n: [...votes.values()].filter(v => v === k).length, by: k === 'vero' ? T.dicTrue : T.dicBy(g.name(k)) }]), { off: true });
    return {
      host: () => [p(T.roundOf(n, R), 1), big(w[0]), phase !== 'show' && g.clock(),
        phase === 'write' ? p(T.answers(fakes.size, g.live()), 1) : phase === 'vote' ? opts('', list.map(([k, x]) => [k, x]), { off: true, keys: 1 }) : res(),
        next(phase === 'write' ? T.impVote : phase === 'vote' ? T.reveal : n < R ? T.nextRound : T.standings)],
      phone: i => phase === 'write' ? (fakes.has(i) ? [big(w[0]), p(T.dicIn)] : [big(w[0]), g.clock(), p(T.dicHow), { t: 'in', a: 'd', n: 1, max: 90, ph: T.dicPh, go: T.send }])
        // Le chiavi sono posizioni: l'id dell'autore non deve arrivare sui telefoni prima del voto.
        : phase === 'vote' ? [h(T.dicWhich(w[0])), g.clock(), opts('v', list.map(([k, x], j) => [j, x, { off: k === i }]), { keys: 1, sel: votes.has(i) ? list.findIndex(l => l[0] === votes.get(i)) : undefined })]
        : [h(w[0]), res()],
      on(i, a, v) {
        if (i === null) return { write: vote, vote: show, show: open }[phase]();
        if (a === 'd' && phase === 'write' && text(v?.[0], 90)) fakes.set(i, text(v[0], 90));
        if (a === 'v' && phase === 'vote' && list[v] && list[v][0] !== i) votes.set(i, list[v][0]);
      },
      check: () => { if (phase === 'write' && g.all(fakes)) vote(); else if (phase === 'vote' && g.all(votes)) show(); },
    };
  },
},
{
  id: 'tinta', min: 2,
  start: g => preparo(g, [T.setAlt, T.setAltHow], set => {
    if (!set.alt) return indizi(g, set);
    const mode = g.opt.rgb ? 'rgb' : 'hsl', dial = DIALS[mode]; // chi cambia impostazione a partita iniziata la trova alla prossima
    return serie(g, set, {
      look: 5000, each: 40000, make: () => hsl([360, 60, 45].map((x, k) => [0, 35, 30][k] + Math.floor(g.rand() * x))), colour: dial.hex,
      draft: (x, a, v) => a === 'd' && Array.isArray(v) ? dial.max.map((m, k) => clamp(v[k], 0, m)) : x,
      panel: (x, goal, k, which) => [h(which ? T.memWhich(which) : T.memBuild), { t: 'dial', a: 'd', k, mode }],
    });
  }),
},
{
  id: 'filtri', min: 2,
  // Il colore nasce sovrapponendo le stesse tessere che hanno i giocatori: si può sempre rifare esatto.
  start: g => preparo(g, null, set => serie(g, set, {
    each: 60000, colour: stack,
    // Da due a sei tessere, di tipi diversi. Si scartano i colori quasi neri, dove una tessera in più non si nota.
    make: (k, R) => {
      const n = 2 + Math.round(k * 4 / (R - 1)); let l, tries = 0;
      do l = Array.from({ length: n }, () => Math.floor(g.rand() * FILTERS.length)); while ((new Set(l).size < Math.min(3, 1 + Math.floor(n / 2)) || near(stack(l), '#000000') > 20) && ++tries < 50);
      return stack(l);
    },
    draft: (x, a, v) => {
      if (a === 't' && Number.isInteger(v) && FILTERS[v] && (x?.length ?? 0) < LAYERS) return [...x ?? [], v];
      if (a === 'u' && x) return v === 'all' || x.length < 2 ? null : x.slice(0, -1);
      return x;
    },
    panel: (x, goal) => [{ t: 'mix', g: goal, l: (x ?? []).map(k => FILTERS[k]), max: LAYERS },
      opts('t', FILTERS.map((c, k) => [k, T.filters[k], { tint: c }]), { two: 1, off: x?.length === LAYERS }), opts('u', [['one', T.layerOff], ['all', T.layersOff]], { two: 1, off: !x })],
  })),
},
];

// Cartella della tombola: 3 righe da 5 numeri, da 1 a 3 numeri per colonna, decine in ordine.
export function ticket(rand = Math.random) {
  const rows = [0, 1, 2].map(() => Array(9).fill(0)), count = Array(9).fill(1), fill = [0, 0, 0];
  for (let left = 6; left;) { const c = Math.floor(rand() * 9); if (count[c] < 3) { count[c]++; left--; } }
  count.forEach((n, c) => {
    const lo = c ? c * 10 : 1, hi = c === 8 ? 90 : c * 10 + 9, set = new Set();
    while (set.size < n) set.add(lo + Math.floor(rand() * (hi - lo + 1)));
    const nums = [...set].sort((a, b) => a - b);
    [0, 1, 2].map(r => [fill[r] + rand() * .5, r]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]).sort().forEach((r, k) => { rows[r][c] = nums[k]; fill[r]++; });
  });
  return rows;
}
export default GAMES;
