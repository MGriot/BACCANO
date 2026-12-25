const { app, BrowserWindow, Menu, ipcMain, powerSaveBlocker, shell, dialog } = require('electron');
const path = require('node:path'), { startRelay } = require('./relay');

const root = app.isPackaged ? path.join(process.resourcesPath, 'www') : path.join(__dirname, '..', 'www');
const SETTINGS = { win32: { tether: 'ms-settings:network-mobilehotspot', bluetooth: 'ms-settings:bluetooth' }, darwin: { tether: 'x-apple.systempreferences:com.apple.preferences.sharing', bluetooth: 'x-apple.systempreferences:com.apple.BluetoothSettings' } };
const FAIL = {
  it: ['Baccano non parte', 'Non riesco ad aprire una porta di rete su questo computer.'],
  en: ['Baccano can\'t start', 'It couldn\'t open a network port on this computer.'],
  es: ['Baccano no arranca', 'No se ha podido abrir un puerto de red en este ordenador.'],
  fr: ['Baccano ne démarre pas', 'Impossible d\'ouvrir un port réseau sur cet ordinateur.'],
  de: ['Baccano startet nicht', 'Auf diesem Computer konnte kein Netzwerkport geöffnet werden.'],
};
let win;

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
  app.whenReady().then(async () => {
    Menu.setApplicationMenu(null);
    let relay;
    try { relay = await startRelay({ root, port: 4321 }); }
    catch (e) { const [title, text] = FAIL[app.getLocale().slice(0, 2)] ?? FAIL.en; dialog.showErrorBox(title, `${text}\n\n${e.message}`); return app.quit(); }
    const origin = new URL(relay.hostUrl).origin;
    win = new BrowserWindow({
      width: 1280, height: 860, minWidth: 380, minHeight: 600, backgroundColor: '#006A78', title: 'Baccano', icon: path.join(__dirname, 'build', 'icon.png'),
      // I timer devono girare anche con la finestra coperta: è qui che vive la partita.
      webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: false },
    });
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    win.webContents.on('will-navigate', (e, url) => { if (new URL(url).origin !== origin) e.preventDefault(); });
    win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
    ipcMain.on('open', (_, what) => { const url = SETTINGS[process.platform]?.[what]; if (url) shell.openExternal(url); });
    powerSaveBlocker.start('prevent-display-sleep');
    win.loadURL(relay.hostUrl);
  });
  app.on('window-all-closed', () => app.quit());
}
