const { contextBridge, ipcRenderer } = require('electron');
if (process.platform !== 'linux') contextBridge.exposeInMainWorld('Native', { open: what => ipcRenderer.send('open', String(what)) });
