// Lo stesso esame per i due ponti di rete: Node (desktop) e Java (Android).
import test from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url), here = p => fileURLToPath(new URL(p, import.meta.url));

const kinds = { node: async () => { const r = await require('../desktop/relay.js').startRelay({ root: here('../www'), port: 0 }); return { ...r, stop: r.close }; } };
if (existsSync(here('../android/build/relay-test/Main.class'))) kinds.java = () => new Promise(ok => {
  const c = spawn('java', ['-cp', here('../android/build/relay-test'), 'Main', here('../www')]);
  c.stderr.pipe(process.stderr); c.stdout.once('data', d => { const [port, key] = String(d).trim().split(' '); ok({ port: +port, key, stop: () => c.kill() }); });
});
const sock = (url) => new Promise((ok, no) => { const w = new WebSocket(url), q = [], wait = []; w.onmessage = e => { const f = wait.shift(); f ? f(e.data) : q.push(e.data); }; w.next = () => q.length ? Promise.resolve(q.shift()) : new Promise(r => wait.push(r)); w.closed = new Promise(r => { w.onclose = e => r(e.code); }); w.onopen = () => ok(w); w.onerror = no; });
const raw = (port, text) => new Promise(ok => { let out = ''; const s = net.connect(port, '127.0.0.1', () => s.write(text)); s.on('data', d => { out += d; }); s.on('close', () => ok(out)); s.on('error', () => ok(out)); setTimeout(() => s.destroy(), 700); });

for (const [kind, start] of Object.entries(kinds)) test('ponte ' + kind, async t => {
  const r = await start(), base = `http://127.0.0.1:${r.port}`, w = `ws://127.0.0.1:${r.port}/ws`;
  try {
    await t.test('serve le pagine e niente altro', async () => {
      const i = await fetch(base + '/'); assert.equal(i.status, 200); assert.match(i.headers.get('content-type'), /text\/html/); assert.match(await i.text(), /Baccano/);
      assert.match((await fetch(base + '/js/ui.js')).headers.get('content-type'), /javascript/);
      assert.equal((await (await fetch(base + '/fonts/archivo.woff2')).arrayBuffer()).byteLength, 90104);
      assert.equal((await fetch(base + '/nulla')).status, 404);
      for (const p of ['/../desktop/relay.js', '/%2e%2e/desktop/relay.js', '/..%5cdesktop%5crelay.js', '/js/../../desktop/relay.js']) assert.doesNotMatch(await raw(r.port, `GET ${p} HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n`), /200 OK/);
      assert.doesNotMatch(await raw(r.port, 'POST / HTTP/1.1\r\nHost: x\r\nContent-Length: 0\r\nConnection: close\r\n\r\n'), /200 OK/);
    });
    await t.test('la chiave del tavolo è obbligatoria', async () => {
      assert.equal((await fetch(base + '/info')).status, 403); assert.equal((await fetch(base + '/info?k=no')).status, 403);
      const d = await (await fetch(base + '/info?k=' + r.key)).json(); assert.equal(d.port, r.port); assert.ok(Array.isArray(d.nets));
      const bad = await sock(w + '?host=sbagliata'); assert.equal(await bad.closed, 4003);
    });
    await t.test('messaggi nei due sensi, lunghi e con accenti', async () => {
      const early = await sock(w), h = await sock(w + '?host=' + r.key), id = (await h.next()).split('|')[1];
      early.send('{"a":"è | 🎲"}'); assert.equal(await h.next(), `m|${id}|{"a":"è | 🎲"}`);
      h.send(`s|${id}|ciao|perché`); assert.equal(await early.next(), 'ciao|perché');
      for (const n of [125, 126, 65535, 65536, 400000]) { const s = 'x'.repeat(n); early.send(s); assert.equal(await h.next(), `m|${id}|${s}`); h.send(`s|${id}|${s}`); assert.equal(await early.next(), s); }
      h.send('s|999|x'); h.send('robaccia'); h.send(''); h.send(`k|${id}`); assert.equal(await early.closed, 4000); assert.equal(await h.next(), 'c|' + id);
      const h2 = await sock(w + '?host=' + r.key); assert.equal(await h.closed, 4001); h2.close();
    });
    await t.test('venti telefoni insieme', async () => {
      const h = await sock(w + '?host=' + r.key), c = await Promise.all(Array.from({ length: 20 }, () => sock(w)));
      const ids = new Set(); for (let i = 0; i < 20; i++) ids.add((await h.next()).split('|')[1]); assert.equal(ids.size, 20);
      for (let k = 0; k < 50; k++) for (const i of ids) h.send(`s|${i}|${k}`);
      await Promise.all(c.map(async x => { for (let k = 0; k < 50; k++) assert.equal(await x.next(), String(k)); }));
      c.forEach(x => x.close()); for (let i = 0; i < 20; i++) assert.match(await h.next(), /^c\|/); h.close();
    });
    await t.test('dati rotti o eccessivi non lo fermano', async () => {
      await raw(r.port, '\r\n\r\n'); await raw(r.port, 'GET\r\n\r\n'); await raw(r.port, 'GET /%zz HTTP/1.1\r\nHost: x\r\n\r\n');
      const c = await sock(w); c.send('x'.repeat(2 * 1024 * 1024)); await c.closed;
      assert.equal((await fetch(base + '/')).status, 200);
    });
  } finally { r.stop(); }
});
