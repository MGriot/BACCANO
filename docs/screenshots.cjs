// Rifà le immagini di docs/img: dalla cartella desktop, "npm run shots".
// Avvia un tavolo vero in finestre nascoste, con giocatori finti e un indirizzo di rete di esempio.
const { app, BrowserWindow, nativeTheme } = require('electron');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { fork } = require('node:child_process');
os.networkInterfaces = () => ({ 'Wi-Fi': [{ family: 'IPv4', internal: false, address: '192.168.1.20' }] });
const { startRelay } = require('../desktop/relay');

const root = path.join(__dirname, '..'), out = path.join(__dirname, 'img'), sleep = ms => new Promise(r => setTimeout(r, ms));
const NAMES = { it: 'Matilde', en: 'Emma' };
async function open(url, width, height, lang, key) {
  const w = new BrowserWindow({ show: false, width, height, useContentSize: true, webPreferences: { offscreen: { deviceScaleFactor: 1.5 }, partition: `shots-${lang}-${key}`, backgroundThrottling: false } });
  w.run = js => w.webContents.executeJavaScript(`(async () => { ${js} })()`, true);
  w.shot = async name => { await sleep(500); fs.writeFileSync(path.join(out, `${name}-${lang}.png`), (await w.webContents.capturePage()).toPNG()); };
  await w.loadURL(url);
  await w.run(`localStorage.setItem('${key}', ${key.endsWith('tavolo') ? `'"${lang}"'` : `'${lang}'`}); localStorage.setItem('baccano-pref', '{"voice":false,"sound":false}');`);
  await w.loadURL(url); await sleep(800); return w;
}
async function series(lang) {
  const relay = await startRelay({ root: path.join(root, 'www'), port: 0 });
  const host = await open(relay.hostUrl, 1280, 800, lang, 'baccano-lingua-tavolo');
  const phone = await open(`http://127.0.0.1:${relay.port}/`, 390, 780, lang, 'baccano-lingua');
  await phone.shot('phone-join');
  const bots = fork(path.join(root, 'test', 'finti.mjs'), ['5', String(relay.port)], { stdio: 'ignore' });
  try {
    await sleep(1200);
    await phone.run(`document.getElementById('name').value = '${NAMES[lang]}'; document.querySelector('#join .btn').click();`);
    await host.shot('lobby'); await phone.shot('phone-wait');
    await host.run(`document.getElementById('settings-btn').click(); document.querySelectorAll('#dlg .switch input').forEach((x, i) => { x.checked = i < 2; });`); await host.shot('settings'); await host.run(`document.getElementById('dlg').close();`);
    const play = n => host.run(`document.querySelectorAll('.game')[${n}].click(); document.querySelector('#dlg .foot').click();`), quit = () => host.run(`document.getElementById('quit').click();`);
    await play(0); await phone.shot('phone-secret'); await quit();
    await play(1); await host.run(`for (let i = 0; i < 9; i++) document.querySelector('.ctl .btn').click();`); await host.shot('tombola'); await phone.shot('phone-tombola'); await quit();
    const set = k => host.run(`document.querySelectorAll('#stage .ctl .btn')[${k}].click();`);
    await play(20); await set(3); await set(0); await phone.shot('phone-shade'); await quit();
    await play(21); await set(0); await sleep(300); await phone.run(`for (const k of [1, 2]) { document.querySelector('#view .opts').children[k].click(); await new Promise(r => setTimeout(r, 200)); }`); await phone.shot('phone-mix'); await quit();
    await play(2); await phone.shot('phone-quiz'); await host.shot('quiz');
    for (let i = 0; i < 40 && !await host.run(`return !!document.querySelector('.win');`); i++) { await sleep(i % 2 ? 100 : 2300); await host.run(`document.querySelector('.ctl .btn').click();`); if (i > 24) await host.run(`document.querySelector('.ctl .btn').click();`); }
    await host.shot('ranking');
  } finally { bots.kill(); host.destroy(); phone.destroy(); relay.close(); }
}
app.on('window-all-closed', () => {});
app.whenReady().then(async () => { nativeTheme.themeSource = 'light'; fs.mkdirSync(out, { recursive: true }); await Promise.all(['it', 'en'].map(series)); app.quit(); }).catch(e => { console.error(e); app.exit(1); });
