# Baccano

[English](README.md) · **Italiano**

Ventidue giochi di società più le missioni segrete, in italiano, inglese, spagnolo, francese e tedesco. **Un solo dispositivo ha l'app**: gli altri inquadrano un codice QR e giocano dal browser. Niente da installare, nessun account, nessun server su internet.

![Il tavolo: codice QR e giocatori a sinistra, giochi a destra](docs/img/lobby-it.png)

| Ingresso | Carta segreta | Quiz | Tombola |
|---|---|---|---|
| ![Ingresso con il nome](docs/img/phone-join-it.png) | ![Carta segreta coperta](docs/img/phone-secret-it.png) | ![Domanda del quiz](docs/img/phone-quiz-it.png) | ![Cartelle della tombola](docs/img/phone-tombola-it.png) |

**Documentazione completa**: [mgriot.github.io/BACCANO](https://mgriot.github.io/BACCANO/#it-start), in italiano e inglese. Funziona anche senza internet: apri `docs/index.html` nel browser.

## Scaricare

I pacchetti sono nell'[ultima release](https://github.com/MGriot/BACCANO/releases/latest):

- **Windows**: `Baccano-Installa` installa l'app, `Baccano-Portatile` funziona senza installazione. Permetti a Baccano di passare dal firewall sulle **reti private**, altrimenti i telefoni non entrano. SmartScreen può mostrare un avviso perché l'eseguibile non è firmato.
- **Android 8 o successivo**: il file `.apk`. Va permessa l'installazione da origini sconosciute, perché ha una firma di prova.

## Avviare dal codice

Serve [Node](https://nodejs.org) 22 o successivo.

```sh
cd desktop
npm install
npm run serve
```

Apri l'indirizzo stampato sul computer che ospita, poi inquadra il codice QR con i telefoni sulla stessa rete Wi-Fi. L'indirizzo stampato contiene la chiave del tavolo: tienilo per te.

`npm start` apre invece la versione desktop.

## Creare i pacchetti

| Sistema | Comando | Risultato |
|---|---|---|
| Windows | `cd desktop`, poi `npm run dist` | `.exe` con installazione e portatile, in `pacchetti/` |
| Android 8 o successivo | `cd android`, poi `./gradlew assembleDebug` | `.apk` in `android/app/build/outputs/apk/debug/` |

Per compilare la versione Android servono JDK 17 e Android SDK 36.

## Collegare i telefoni

1. **Stessa rete Wi-Fi**: si inquadra il codice QR.
2. **Senza Wi-Fi, da Android**: "Non si apre? Niente Wi-Fi?" e poi "Crea la rete del gioco". Il primo codice collega alla rete, il secondo apre il gioco. Non usa i dati mobili.
3. **Hotspot o tethering Bluetooth**: va bene qualsiasi rete condivisa. Il Bluetooth è lento.

## Lingue

- **Tavolo**: il pulsante con il globo, in alto. Domande, parole e voce seguono questa lingua.
- **Telefoni**: ognuno può scegliere la sua, all'ingresso o dal globo in alto.

## Giochi

Le regole complete sono nell'app e nella documentazione. I punteggi sono adattati, perché tutti i giochi alimentano una sola classifica.

<!-- games -->
| Gioco | Famiglia | Giocatori | Nome commerciale simile, non usato | Fonte delle regole |
|---|---|---|---|---|
| L'impostore | Da indovinare | 3+ | Spyfall | [money.it](https://www.money.it/come-funziona-l-impostore-regolamento-gioco-virale-web) |
| Tombola | Fortuna | 2+ |  | [it](https://it.wikipedia.org/wiki/Tombola), [en](https://en.wikipedia.org/wiki/Tombola_(game)) |
| Quiz | Da indovinare | 2+ |  | regole proprie |
| Parole vietate | Da indovinare | 4+ | Taboo (Hasbro) | [en](https://en.wikipedia.org/wiki/Taboo_(game)) |
| Obbligo o verità | Per conoscersi | 3+ |  | [en](https://en.wikipedia.org/wiki/Truth_or_dare%3F) |
| Il gioco del cappello | Da indovinare | 4+ | Time's Up! | [en](https://en.wikipedia.org/wiki/Celebrity_(game)) |
| Chi sono? | Da indovinare | 3+ | Heads Up!, Hedbanz | [en](https://en.wikipedia.org/wiki/Twenty_questions) |
| Chi è più probabile | Per conoscersi | 3+ |  | [geekyhobbies](https://www.geekyhobbies.com/whos-most-likely-to-rules/) |
| Patata bollente | Riflessi | 3+ |  | [en](https://en.wikipedia.org/wiki/Hot_potato) |
| Da 1 a 10 | Per conoscersi | 3+ | Top Ten | regole proprie |
| Quanto mi conosci? | Per conoscersi | 3+ |  | regole proprie |
| Indovina la foto | Da indovinare | 3+ |  | regole proprie |
| Sfida la fortuna | Fortuna | 2+ | Diamant, Incan Gold | [en](https://en.wikipedia.org/wiki/Diamant_(board_game)) |
| Ventuno | Riflessi | 3+ |  | [en](https://en.wikipedia.org/wiki/21_(drinking_game)) |
| Simon dice | Riflessi | 2+ |  | [it](https://it.wikipedia.org/wiki/Simon_dice), [en](https://en.wikipedia.org/wiki/Simon_Says) |
| Mercante in fiera | Fortuna | 3+ |  | [it](https://it.wikipedia.org/wiki/Mercante_in_fiera) |
| Sintonia | Da indovinare | 3+ | Wavelength (CMYK) | [en](https://en.wikipedia.org/wiki/Wavelength_(game)) |
| Preferiresti | Per conoscersi | 3+ |  | [en](https://en.wikipedia.org/wiki/Would_you_rather) |
| Tre cose in otto secondi | Riflessi | 3+ | 5 Second Rule | regole proprie |
| Il gioco del dizionario | Da indovinare | 3+ | Balderdash | [it](https://it.wikipedia.org/wiki/Gioco_del_dizionario), [en](https://en.wikipedia.org/wiki/Fictionary) |
| Che tinta è? | Da indovinare | 2+ | Hues and Cues | regole proprie |
| Filtri colorati | Riflessi | 2+ | Iro Karuta | regole proprie |
<!-- /games -->

I nomi commerciali sono marchi dei rispettivi proprietari. Sono citati solo come riferimento e non compaiono nell'app.

## Com'è organizzato

```
www/       tutta l'app: giochi, schermate, stile (unica copia per ogni piattaforma)
desktop/   guscio Electron e ponte di rete in Node
android/   guscio Android e ponte di rete in Java
design/    token, palette, guida di stile
docs/      documentazione
test/      partite simulate e prove di rete
```

I giochi girano nella pagina del tavolo. Il ponte serve i file e passa i messaggi senza conoscere le regole, quindi un gioco nuovo si scrive una volta sola, in `www/js/games.js`.

## Comandi

Dalla cartella `desktop`:

| Comando | Che cosa fa |
|---|---|
| `npm start` | Apre la versione desktop |
| `npm run serve` | Avvia solo il server |
| `npm test` | Esegue tutti i test |
| `npm run dist` | Crea i pacchetti Windows |
| `npm run docs` | Rigenera la pagina di documentazione e le tabelle dei README |
| `npm run shots` | Rifà le immagini della documentazione |

La documentazione spiega come aggiungere giochi, lingue e domande, e come funziona il design system.

## Sicurezza

Tutto resta nella rete locale. Il traffico è HTTP, non cifrato: meglio una rete di cui ci si fida.

## Licenza

Per il codice non è ancora stata scelta una licenza, quindi tutti i diritti sono riservati. Il font Archivo è incluso con [SIL Open Font License](www/fonts/OFL.txt). I giochi hanno i loro nomi tradizionali; grafica, testi e codice sono originali.
