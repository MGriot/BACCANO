// Senza Electron: node serve.js, poi apri l'indirizzo stampato. Utile su Linux, macOS o Raspberry.
const path = require('node:path'), { startRelay } = require('./relay');
startRelay({ root: path.join(__dirname, '..', 'www'), port: +process.env.PORT || 4321 }).then(r => console.log('Tavolo: ' + r.hostUrl));
