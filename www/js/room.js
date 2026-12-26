// La stanza: giocatori, punti, scelta del gioco. Non sa nulla di rete né di schermi.
// send(cid, oggetto) parla a un telefono; onHost(vista) aggiorna il tavolo; onFx(tipo, testo) suona o parla.
import GAMES from './games.js';
import { C, setTable } from './content.js';
import { T, known, setLang, withLang } from './i18n.js';

const MAX_PLAYERS = 20, COLORS = 12, VOTE = { games: 4, ms: 20000, reveal: 3000 };
export const LOCAL = 'local';
const clean = s => String(s ?? '').replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, 16);
export const catalog = GAMES.map(({ id, min, spicy }) => ({ id, min, spicy }));

export class Room {
  constructor({ send, onHost, onFx = () => {}, rand = Math.random, setTimer = (f, ms) => setTimeout(f, ms), clearTimer = i => clearTimeout(i), now = () => Date.now() }) {
    Object.assign(this, { send, onHost, onFx, rand, setTimer, clearTimer, now });
    this.players = new Map(); this.byCid = new Map(); this.decks = new Map();
    this.opt = { spicy: false, missions: false, long: false, rgb: false };
    this.phase = 'lobby'; this.game = null; this.def = null; this.seq = 0; this.clockId = 0; this.lastGames = []; this.news = null;
    this.saved = {}; // varianti scelte per ogni gioco
    this.memory = new Map(); // punti per token, per ritrovarli se il tavolo si riavvia
  }

  // Lingua del tavolo: vale anche per domande e parole. Non cambia a partita in corso.
  setLang(l) {
    if (this.phase === 'game') return;
    setTable(setLang(l)); this.decks.clear(); this.news = null;
    this.players.forEach(x => { if (x.mission) x.mission = this.draw('missioni', C.MISSIONI); });
    this.render();
  }

  // Connessioni
  open() {}
  message(cid, raw) {
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    const pid = this.byCid.get(cid);
    if (m.join) return withLang(m.join.lang, () => this.join(cid, m.join));
    if (!pid) return this.send(cid, { who: 1 });
    const pl = this.players.get(pid);
    pl.seen = this.now();
    if (!pl.online) { pl.online = true; this.render(); }
    if (known(m.lang)) { pl.lang = known(m.lang); this.render(); }
    if (m.a) this.act(pid, String(m.a), m.v);
  }
  join(cid, j) {
    const token = String(j.token ?? '').slice(0, 64), name = clean(j.name);
    if (token.length < 8) return this.send(cid, { err: T.reload });
    let pl = [...this.players.values()].find(x => x.token === token);
    if (!pl) {
      if (!name) return this.send(cid, { who: 1 });
      const bad = this.nameError(name);
      if (bad) return this.send(cid, { err: bad });
      pl = this.addPlayer('p' + ++this.seq, name, token); pl.score = this.memory.get(token) || 0;
    } else if (pl.cid !== null && pl.cid !== cid) { this.byCid.delete(pl.cid); this.send(pl.cid, { dup: 1 }); }
    pl.lang = known(j.lang); pl.cid = cid; pl.online = true; pl.seen = this.now(); this.byCid.set(cid, pl.id);
    this.after();
  }
  nameError(name) {
    if (this.players.size >= MAX_PLAYERS) return T.roomFull(MAX_PLAYERS);
    if ([...this.players.values()].some(x => x.name.toLowerCase() === name.toLowerCase())) return T.nameTaken(name);
  }
  addPlayer(id, name, token) {
    const used = new Set([...this.players.values()].map(x => x.c));
    let c = 1; while (used.has(c) && c < COLORS) c++;
    if (used.has(c)) c = 1 + (this.players.size % COLORS);
    const pl = { id, name, token, c, cid: null, online: true, score: 0, last: 0, seen: this.now(), mission: null, lang: null };
    this.players.set(id, pl);
    if (this.opt.missions) pl.mission = this.draw('missioni', C.MISSIONI);
    return pl;
  }
  addLocal(name) {
    name = clean(name);
    if (this.players.has(LOCAL) || !name) return name ? null : T.writeName;
    const bad = this.nameError(name); if (bad) return bad;
    this.addPlayer(LOCAL, name, null); this.after();
  }
  close(cid) {
    const pid = this.byCid.get(cid); if (!pid) return;
    this.byCid.delete(cid);
    const pl = this.players.get(pid);
    if (pl && pl.cid === cid) { pl.cid = null; pl.online = false; this.after(); }
  }
  // Un telefono bloccato non chiude la connessione: chi tace troppo a lungo risulta assente.
  sweep(limit = 25000) {
    // Se a dormire è stato il tavolo (portatile chiuso, telefono in tasca) nessuno ha colpa: si riparte a contare.
    const t = this.now(), slept = t - (this.swept ?? t) > limit / 2; this.swept = t;
    if (slept) return this.players.forEach(x => { x.seen = t; });
    let hit = false;
    for (const pl of this.players.values()) if (pl.id !== LOCAL && pl.online && this.now() - pl.seen > limit) { pl.online = false; hit = true; }
    if (hit) this.after();
  }
  kick(pid) {
    const pl = this.players.get(pid); if (!pl) return;
    if (pl.cid !== null) { this.byCid.delete(pl.cid); this.send(pl.cid, { kick: 1 }); }
    if (this.phase === 'game' && this.ids.includes(pid)) { pl.online = false; pl.gone = true; pl.cid = null; pl.token = null; } else this.players.delete(pid);
    this.after();
  }

  // Comandi
  captain() { return this.players.has(LOCAL) ? LOCAL : [...this.players.values()].find(x => x.online)?.id; }
  act(pid, a, v) {
    if (a.startsWith('ctl:')) { if (pid === this.captain()) this.hostAction(a.slice(4), v); return; }
    if (a === 'mission') return this.mission(pid, v);
    if (this.phase === 'vote') return this.castVote(pid, a, v);
    if (this.phase === 'game' && this.ids.includes(pid)) { this.game.on(pid, a, v); this.after(); }
  }
  hostAction(a, v) {
    if (a === 'start') return this.start(v);
    if (a === 'random') { const [id] = this.playable(); if (id) return this.start(id); this.news = () => T.needPlayers(T.random, 2); return this.render(); }
    if (a === 'vote') return this.vote();
    if (a === 'quit') return this.quit();
    if (a === 'opt') return this.setOpt(v);
    if (a === 'kick') return this.kick(v);
    if (a === 'zero') { this.players.forEach(x => { x.score = 0; x.last = 0; }); return this.render(); }
    if (this.phase === 'game') { this.game.on(null, a, v); this.after(); }
  }
  setOpt(k) {
    if (!(k in this.opt)) return;
    this.opt[k] = !this.opt[k];
    if (k === 'missions') this.players.forEach(x => { x.mission = this.opt.missions ? this.draw('missioni', C.MISSIONI) : null; });
    this.render();
  }
  mission(pid, v) {
    const pl = this.players.get(pid); if (!pl.mission) return;
    if (v === 'done') { pl.score += 2; const x = pl.mission; this.news = () => T.missionNews(pl.name, x); this.fx('ok'); }
    else if (v !== 'new') return;
    pl.mission = this.draw('missioni', C.MISSIONI); this.render();
  }
  online() { return [...this.players.values()].filter(x => x.online && !x.gone); }

  // Giochi possibili adesso, mescolati: prima quelli non fatti da poco.
  playable() {
    const ok = this.shuffle(GAMES.filter(x => x.min <= this.online().length).map(x => x.id)), old = id => this.lastGames.includes(id);
    return [...ok.filter(x => !old(x)), ...ok.filter(old)];
  }

  // Voto veloce: quattro giochi, un tocco a testa. A pari voti decide la sorte.
  vote() {
    if (this.phase === 'game' || this.phase === 'vote') return;
    const o = this.playable().slice(0, VOTE.games);
    this.finish(o.length > 1 ? 'vote' : 'lobby');
    if (o.length > 1) { this.news = null; this.ballot = { o, v: new Map(), won: null }; this.voteTimer(VOTE.ms, () => this.countVotes()); }
    else this.news = () => T.needPlayers(T.vote, 2);
    this.render();
  }
  voteTimer(ms, fn) {
    this.stopTimer(); const b = this.ballot;
    this.clk = { k: ++this.clockId, end: this.now() + ms, tot: ms };
    this.timer = this.setTimer(() => { if (this.phase === 'vote' && this.ballot === b) fn(); }, ms);
  }
  castVote(pid, a, v) {
    if (a !== 'g' || this.ballot.won || !this.ballot.o.includes(v)) return;
    this.ballot.v.set(pid, v); this.after();
  }
  // Conta solo chi è ancora al tavolo.
  votes() { const l = this.online().map(x => this.ballot.v.get(x.id)); return this.ballot.o.map(id => l.filter(x => x === id).length); }
  countVotes() {
    const b = this.ballot, n = this.votes(), best = Math.max(...n);
    b.won = this.one(b.o.filter((_, i) => n[i] === best)); this.fx('ok');
    this.voteTimer(VOTE.reveal, () => { this.finish('lobby'); this.start(b.won); }); this.render();
  }

  start(id) {
    const def = GAMES.find(x => x.id === id), on = this.online();
    if (!def || this.phase === 'game') return;
    if (on.length < def.min) { this.news = () => T.needPlayers(T.games[def.id].name, def.min); return this.render(); }
    this.stopTimer(); this.news = null; this.def = def; this.phase = 'game'; this.ids = on.map(x => x.id); this.players.forEach(x => { x.last = 0; });
    this.lastGames = [id, ...this.lastGames].slice(0, 6);
    this.game = null; this.game = def.start(this.toolbox()); this.after();
  }
  finish(phase) {
    this.stopTimer(); this.phase = phase; this.game = null;
    for (const [id, x] of this.players) if (x.gone) this.players.delete(id);
  }
  quit() { this.finish('lobby'); this.render(); }

  // Strumenti a disposizione dei giochi
  one(list) { return list[Math.floor(this.rand() * list.length)]; }
  shuffle(list) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // Pesca senza ripetere finché il mazzo non è finito. Le voci con "*" escono solo se richieste.
  draw(key, list) {
    const id = key + this.opt.spicy;
    if (!this.decks.get(id)?.length) this.decks.set(id, this.shuffle(list.filter(x => this.opt.spicy || !(Array.isArray(x) ? x[0] : x).startsWith('*'))));
    const x = this.decks.get(id).pop();
    return Array.isArray(x) ? x.map(s => s.replace(/^\*/, '')) : x.replace(/^\*/, '');
  }
  fx(kind) { this.onFx(kind); }
  clock() { return this.clk && !this.clk.hidden && { t: 'time', k: this.clk.k, ms: Math.max(0, this.clk.end - this.now()), tot: this.clk.tot }; }
  stopTimer() { this.clearTimer(this.timer); this.timer = null; this.clk = null; }
  toolbox() {
    const P = id => this.players.get(id), run = this.runId = (this.runId || 0) + 1;
    const g = {
      ids: this.ids, rand: this.rand, saved: this.saved[this.def.id] ??= {}, opt: this.opt, many: (normal, long) => this.opt.long ? long : normal, name: id => P(id)?.name ?? '?', color: id => P(id)?.c, on: id => !!P(id)?.online,
      one: l => this.one(l), shuffle: l => this.shuffle(l), draw: (k, l) => this.draw(k, l),
      add: (id, n) => { const x = P(id); if (x) { x.score += n; x.last += n; } },
      podium: m => [...new Set([...m.values()].sort((a, b) => b - a))].slice(0, 3).forEach((v, k) => m.forEach((n, id) => { if (n === v && n > 0) g.add(id, [5, 3, 1][k]); })),
      live: (not = []) => this.ids.filter(i => g.on(i) && !not.includes(i)).length,
      all: (m, not = []) => { const l = this.ids.filter(i => g.on(i) && !not.includes(i)); return l.length > 0 && l.every(i => m.has(i)); },
      timer: (ms, fn, hidden) => {
        this.stopTimer();
        this.clk = { k: ++this.clockId, end: this.now() + ms, tot: ms, hidden };
        this.timer = this.setTimer(() => { if (this.runId === run && this.phase === 'game') { this.clk = null; fn(); this.after(); } }, ms);
      },
      stop: () => this.stopTimer(),
      clock: () => this.clock(),
      table: () => ({ t: 'rows', bar: 1, rows: this.ids.map(P).filter(Boolean).sort((a, b) => b.last - a.last).map(x => [x.name, '', x.last, x.c]) }),
      fx: k => this.fx(k), say: x => this.onFx('say', x),
      toast: (id, x) => id === LOCAL ? this.onFx('toast', x()) : P(id)?.cid != null && this.send(P(id).cid, { toast: withLang(P(id).lang, x) }),
      end: () => { this.finish('end'); this.fx('win'); }, quit: () => this.finish('lobby'),
    };
    return g;
  }

  // Viste
  after() {
    if (this.phase === 'game') this.game?.check?.();
    if (this.phase === 'vote' && !this.ballot.won) { const l = this.online(); if (l.length && l.every(x => this.ballot.v.has(x.id))) return this.countVotes(); }
    this.render();
  }
  gid() { return this.phase === 'game' || this.phase === 'end' ? this.def.id : null; }
  roster() { return [...this.players.values()].filter(x => !x.gone).map(x => ({ id: x.id, n: x.name, c: x.c, on: x.online, s: x.score })); }
  ranking() { return { t: 'rows', bar: 1, rows: [...this.players.values()].sort((a, b) => b.score - a.score).map((x, i) => [x.name, x.last ? T.inThisGame(`${x.last > 0 ? '+' : ''}${x.last}`) : '', x.score, x.c]) }; }
  winners() {
    const l = this.ids.map(i => this.players.get(i)).filter(Boolean), best = Math.max(...l.map(x => x.last));
    return best > 0 ? l.filter(x => x.last === best).map(x => x.name) : [];
  }
  hostBlocks() {
    if (this.phase === 'game') return this.game.host().filter(Boolean);
    if (this.phase === 'end') {
      const w = this.winners();
      return [{ t: 'big', win: w.length > 0, x: w.length ? T.wins(w) : T.nobodyWins }, this.ranking(), { t: 'ctl', o: [['start', T.rematch, '', this.def.id], ['vote', T.vote, 'secondary'], ['quit', T.otherGame, 'secondary']] }];
    }
    if (this.phase === 'vote') {
      const b = this.ballot, n = this.votes(), on = this.online();
      if (b.won) return [{ t: 'big', x: T.voteWon(T.games[b.won].name), sub: T.games[b.won].how }];
      return [{ t: 'big', x: T.voteTitle }, this.clock(), { t: 'rows', bar: 1, rows: b.o.map((id, i) => [T.games[id].name, T.games[id].how, n[i]]) }, { t: 'p', x: T.voted(on.filter(x => b.v.has(x.id)).length, on.length) }].filter(Boolean);
    }
    return [];
  }
  phoneView(pid) {
    const pl = this.players.get(pid), cap = pid === this.captain(), out = { me: { n: pl.name, c: pl.c, s: pl.score }, phase: this.phase, gid: this.gid(), cap };
    let b;
    if (this.phase === 'game') {
      if (this.ids.includes(pid)) b = this.game.phone(pid).filter(Boolean);
      else b = [{ t: 'big', x: T.running }, { t: 'p', x: T.runningSub(T.games[this.def.id].name) }];
      if (cap) { const c = this.game.host().find(x => x && x.t === 'ctl'); if (c) b.push(c); b.push({ t: 'ctl', o: [['quit', T.closeGame, 'ghost']] }); }
    } else if (this.phase === 'end') b = this.hostBlocks().filter(x => cap || x.t !== 'ctl');
    else if (this.phase === 'vote') {
      const l = this.ballot;
      b = l.won ? this.hostBlocks() : [{ t: 'h', x: T.voteTitle }, this.clock(), { t: 'opts', a: 'g', sel: l.v.get(pid), o: l.o.map(id => [id, T.games[id].name, { by: T.games[id].how }]) }].filter(Boolean);
      if (cap) b.push({ t: 'ctl', o: [['quit', T.voteStop, 'ghost']] });
    } else b = cap ? [{ t: 'h', x: T.youPick }, this.news && { t: 'p', x: this.news() }, { t: 'ctl', o: [['vote', T.vote], ['random', T.random, 'secondary']] }, { t: 'games', n: this.online().length, list: catalog }].filter(Boolean)
      : [{ t: 'big', c: pl.c, x: T.youreIn, sub: T.picksGame(this.players.get(this.captain())?.name) }];
    out.b = b;
    if (pl.mission) out.mission = pl.mission;
    return out;
  }
  render() {
    for (const pl of this.players.values()) if (pl.cid !== null && pl.online) this.send(pl.cid, { v: withLang(pl.lang, () => this.phoneView(pl.id)) });
    this.onHost({
      phase: this.phase, gid: this.gid(), b: this.hostBlocks(), roster: this.roster(),
      opt: { ...this.opt }, news: this.news?.() ?? '', n: this.online().length, local: this.players.has(LOCAL) ? this.phoneView(LOCAL) : null,
    });
  }
}
