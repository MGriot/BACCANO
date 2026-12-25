// Ponte di rete: serve la cartella www e fa passare i messaggi tra telefoni e tavolo.
// Non conosce i giochi. La versione Android (RelayServer.java) parla lo stesso protocollo:
//   al tavolo:   "o|id"  "m|id|testo"  "c|id"
//   dal tavolo:  "s|id|testo"  "k|id"
const http = require('node:http'), fs = require('node:fs'), path = require('node:path'), os = require('node:os'), crypto = require('node:crypto');
const { WebSocketServer } = require('ws');

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' };
const MAX_CONN = 64, MAX_MSG = 1.5 * 1024 * 1024;
const VIRTUAL = /vethernet|virtual|vmware|vbox|docker|podman|wsl|hyper-v|loopback|tailscale|zerotier|vpn|tun|tap/i;

function addresses() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) for (const a of list) if (a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254.')) out.push({ name, ip: a.address, virtual: VIRTUAL.test(name) });
  return out.sort((a, b) => a.virtual - b.virtual);
}

function startRelay({ root, port = 4321 }) {
  const key = crypto.randomBytes(16).toString('hex'), clients = new Map(); let host = null, seq = 0;
  const server = http.createServer((req, res) => {
    const end = (code, type, body) => { res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' }); res.end(req.method === 'HEAD' ? undefined : body); };
    if (req.method !== 'GET' && req.method !== 'HEAD') return end(405, 'text/plain', '');
    let url; try { url = new URL(req.url, 'http://x'); url.p = decodeURIComponent(url.pathname); } catch { return end(400, 'text/plain', ''); }
    if (url.p === '/info') return url.searchParams.get('k') === key ? end(200, TYPES['.json'], JSON.stringify({ port: server.address().port, nets: addresses() })) : end(403, 'text/plain', '');
    const file = path.join(root, url.p === '/' ? 'index.html' : url.p);
    if (!file.startsWith(path.resolve(root) + path.sep)) return end(404, 'text/plain', 'Non trovato');
    fs.readFile(file, (err, data) => err ? end(404, 'text/plain', 'Non trovato') : end(200, TYPES[path.extname(file)] || 'application/octet-stream', data));
  });
  const wss = new WebSocketServer({ server, path: '/ws', maxPayload: MAX_MSG });
  const toHost = s => host && host.readyState === 1 && host.send(s);
  wss.on('error', () => {});
  wss.on('connection', (ws, req) => {
    ws.on('error', () => {});
    const k = new URL(req.url, 'http://x').searchParams.get('host');
    if (k !== null) {
      if (k !== key) return ws.close(4003);
      if (host) host.close(4001);
      host = ws; clients.forEach((_, id) => toHost('o|' + id));
      ws.on('message', d => {
        const s = d.toString(), a = s.indexOf('|'), b = s.indexOf('|', a + 1), c = clients.get(+s.slice(a + 1, b < 0 ? undefined : b));
        if (!c) return;
        if (s[0] === 's') c.send(s.slice(b + 1)); else if (s[0] === 'k') c.close(4000);
      });
      ws.on('close', () => { if (host === ws) host = null; });
      return;
    }
    if (clients.size >= MAX_CONN) return ws.close(1013);
    const id = ++seq; clients.set(id, ws); toHost('o|' + id);
    ws.on('message', d => toHost(`m|${id}|${d}`));
    ws.on('close', () => { clients.delete(id); toHost('c|' + id); });
  });
  return new Promise((resolve, reject) => {
    let tries = 0;
    server.on('error', e => { if (e.code === 'EADDRINUSE' && port && tries++ < 20) server.listen(port + tries); else reject(e); });
    server.on('listening', () => { const p = server.address().port; resolve({ port: p, key, hostUrl: `http://127.0.0.1:${p}/host.html?k=${key}`, close: () => { wss.clients.forEach(c => c.terminate()); server.close(); } }); });
    server.listen(port);
  });
}
module.exports = { startRelay, addresses };
