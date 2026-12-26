// Testi della documentazione. Ogni sezione ha un titolo e un corpo HTML per lingua.
// Nomi, regole e numero minimo di giocatori NON stanno qui: build.mjs li prende dall'app.
const c = x => `<code>${x}</code>`;
const pre = x => `<pre><code>${x.replace(/&/g, '&amp;').replace(/</g, '&lt;').trim()}</code></pre>`;
const table = (head, rows) => `<div class="scroll"><table><thead><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const shot = (name, lang, alt, cls = '') => `<figure class="${cls}"><img src="img/${name}-${lang}.png" alt="${alt}" loading="lazy"></figure>`;

// Nomi commerciali simili (non usati nell'app) e fonti delle regole.
export const SOURCES = {
  impostore: ['Spyfall', [['money.it', 'https://www.money.it/come-funziona-l-impostore-regolamento-gioco-virale-web']]],
  tombola: ['', [['it', 'https://it.wikipedia.org/wiki/Tombola'], ['en', 'https://en.wikipedia.org/wiki/Tombola_(game)']]],
  quiz: ['', []],
  vietate: ['Taboo (Hasbro)', [['en', 'https://en.wikipedia.org/wiki/Taboo_(game)']]],
  verita: ['', [['en', 'https://en.wikipedia.org/wiki/Truth_or_dare%3F']]],
  cappello: ['Time\'s Up!', [['en', 'https://en.wikipedia.org/wiki/Celebrity_(game)']]],
  chisono: ['Heads Up!, Hedbanz', [['en', 'https://en.wikipedia.org/wiki/Twenty_questions']]],
  probabile: ['', [['geekyhobbies', 'https://www.geekyhobbies.com/whos-most-likely-to-rules/']]],
  patata: ['', [['en', 'https://en.wikipedia.org/wiki/Hot_potato']]],
  uno10: ['Top Ten', []],
  conosci: ['', []],
  foto: ['', []],
  fortuna: ['Diamant, Incan Gold', [['en', 'https://en.wikipedia.org/wiki/Diamant_(board_game)']]],
  ventuno: ['', [['en', 'https://en.wikipedia.org/wiki/21_(drinking_game)']]],
  simon: ['', [['it', 'https://it.wikipedia.org/wiki/Simon_dice'], ['en', 'https://en.wikipedia.org/wiki/Simon_Says']]],
  mercante: ['', [['it', 'https://it.wikipedia.org/wiki/Mercante_in_fiera']]],
  sintonia: ['Wavelength (CMYK)', [['en', 'https://en.wikipedia.org/wiki/Wavelength_(game)']]],
  preferiresti: ['', [['en', 'https://en.wikipedia.org/wiki/Would_you_rather']]],
  trecose: ['5 Second Rule', []],
  dizionario: ['Balderdash', [['it', 'https://it.wikipedia.org/wiki/Gioco_del_dizionario'], ['en', 'https://en.wikipedia.org/wiki/Fictionary']]],
  tinta: ['Hues and Cues', []],
  filtri: ['Iro Karuta', []],
};

const TREE = {
  it: `www/          tutta l'app: giochi, schermate, stile (unica copia per ogni piattaforma)
  host.html       la pagina del tavolo
  index.html      la pagina di ogni giocatore
  js/games.js     le regole dei giochi
  js/room.js      giocatori, punti, turni, voto
  js/ui.js        disegna i blocchi descritti dai giochi
  js/kinds.js     famiglia di ogni gioco: colore e filtro
  js/colour.js    tavolozza, filtri e somiglianza dei giochi di colore
  js/lang/        nomi, regole e testi delle schermate, una lingua per file
  js/content/     domande e parole, una lingua per file
desktop/      guscio Electron e ponte di rete in Node
android/      guscio Android e ponte di rete in Java
design/       token, palette, guida di stile
docs/         questa documentazione
test/         partite simulate e prove di rete`,
  en: `www/          the whole app: games, screens, styles (one copy for every platform)
  host.html       the table's page
  index.html      each player's page
  js/games.js     the rules of the games
  js/room.js      players, points, turns, voting
  js/ui.js        draws the blocks described by the games
  js/kinds.js     each game's family: colour and filter
  js/colour.js    board, filters and matching for the colour games
  js/lang/        names, rules and screen texts, one file per language
  js/content/     questions and words, one file per language
desktop/      Electron shell and network relay in Node
android/      Android shell and network relay in Java
design/       tokens, palettes, style guide
docs/         this documentation
test/         simulated games and network tests`,
};
const FLOW = {
  it: `Telefono A  ─┐
Telefono B  ─┼─ WebSocket ─ ponte di rete ─ WebSocket ─ pagina del tavolo
Telefono C  ─┘              (passa i messaggi)          (stanza, regole, punti)`,
  en: `Phone A  ─┐
Phone B  ─┼─ WebSocket ─ network relay ─ WebSocket ─ table page
Phone C  ─┘              (passes messages)           (room, rules, points)`,
};
const GAME = `{
  id: 'alto', min: 2,
  start(g) {
    let picks = new Map(), phase = 'ask';
    g.timer(20000, () => show());
    const show = () => {
      phase = 'show'; g.stop();
      const best = Math.max(...picks.values());
      picks.forEach((v, i) => v === best && g.add(i, 1));
    };
    return {
      host: () => phase === 'ask'
        ? [big('1 - 10'), g.clock(), next()]
        : [g.table(), next(T.standings)],
      phone: i => phase === 'ask'
        ? [opts('n', [1, 5, 10].map(x => [x, String(x)]), { sel: picks.get(i) })]
        : [g.table()],
      on(i, a, v) {
        if (i === null) return phase === 'ask' ? show() : g.end();
        if (a === 'n' && phase === 'ask' && [1, 5, 10].includes(v)) picks.set(i, v);
      },
      check: () => phase === 'ask' && g.all(picks) && show(),
    };
  },
}`;
const BLOCKS = [
  ['h, p, big', 'Titolo, testo, testo grande', 'Heading, text, large text'], ['secret', 'Carta segreta, si scopre con un tocco', 'Secret card, revealed by a tap'], ['opts', 'Risposte da scegliere', 'Answers to choose from'],
  ['ctl', 'Comandi del tavolo', 'Table controls'], ['time', 'Conto alla rovescia', 'Countdown'], ['rows', 'Elenco o classifica; con <code>bar</code> mostra le barre', 'List or ranking; <code>bar</code> adds the bars'],
  ['scale, range', 'Scala con segnaposto, cursore', 'Scale with pins, slider'], ['in', 'Uno o più campi di testo', 'One or more text fields'], ['photoin, photo', 'Invio e visione di una foto', 'Sending and showing a photo'],
  ['ticket, board', 'Cartella e tabellone della tombola', 'Tombola card and board'], ['cards', 'Carte illustrate', 'Picture cards'], ['forbid', 'Parola con le parole vietate', 'Word with its forbidden words'], ['check', 'Casella da spuntare', 'Checkbox'], ['palette, dial', 'Tavolozza da toccare, colore da fare con tre cursori', 'Colour board to tap, colour made with three sliders'], ['tints, mix', 'Colori a confronto, tessere trasparenti sovrapposte', 'Colours side by side, stacked see-through tiles'], ['games', 'Elenco dei giochi', 'List of games'],
];
const TOOLS = [
  ['ids, name(id), color(id), on(id)', 'Chi gioca, nome, colore, se è collegato', 'Who is playing, name, colour, whether they are connected'], ['add(id, n)', 'Dà o toglie punti', 'Adds or removes points'], ['timer(ms, fn), stop(), clock()', 'Avvia, ferma e mostra il tempo', 'Starts, stops and shows the timer'],
  ['all(map)', 'Vero se hanno risposto tutti i collegati', 'True once everyone connected has answered'], ['draw(key, list)', 'Pesca senza ripetere finché il mazzo non finisce', 'Draws without repeats until the deck runs out'], ['shuffle(list), one(list)', 'Mescola, sceglie a caso', 'Shuffles, picks at random'],
  ['fx(kind), say(text)', 'Suono, voce', 'Sound, voice'], ['saved', 'Varianti scelte dal tavolo, ricordate per la partita dopo', 'Options chosen by the table, remembered for the next game'], ['table()', 'Classifica della partita', 'Ranking for this game'], ['end()', 'Chiude la partita e mostra chi ha vinto', 'Ends the game and shows the winner'],
];
const PROTO = [
  ['o|id', 'ponte → tavolo', 'relay → table', 'Si è collegato un telefono', 'A phone connected'], ['m|id|…', 'ponte → tavolo', 'relay → table', 'Messaggio da un telefono', 'Message from a phone'], ['c|id', 'ponte → tavolo', 'relay → table', 'Un telefono si è scollegato', 'A phone disconnected'],
  ['s|id|…', 'tavolo → ponte', 'table → relay', 'Messaggio per un telefono', 'Message for a phone'], ['k|id', 'tavolo → ponte', 'table → relay', 'Chiudi quel telefono', 'Close that phone'],
];

export const SECTIONS = [
{ id: 'start',
  it: ['Per cominciare', `<p>Un dispositivo ospita la stanza: un PC, un telefono Android o qualsiasi computer con Node. È <b>il tavolo</b>. Gli altri inquadrano un codice QR e giocano dal browser del telefono: niente da installare, nessun account, nessun server su internet.</p>
<ol><li>Apri Baccano sul dispositivo che ospita.</li><li>Gli altri, sulla stessa rete Wi-Fi, inquadrano il codice QR.</li><li>Ognuno scrive il suo nome ed entra.</li><li>Dal tavolo si tocca un gioco, si leggono le regole e si preme <b>Gioca</b>.</li></ol>${shot('lobby', 'it', 'Il tavolo: codice QR e giocatori a sinistra, giochi a destra')}<p>Bastano 2 persone per i primi giochi, 4 per averli tutti. Il massimo è 20.</p>`],
  en: ['Getting started', `<p>One device hosts the room: a PC, an Android phone or any computer with Node. That is <b>the table</b>. Everyone else scans a QR code and plays in their phone's browser: nothing to install, no accounts, no internet server.</p>
<ol><li>Open Baccano on the hosting device.</li><li>The others, on the same Wi-Fi network, scan the QR code.</li><li>Each person types a name and joins.</li><li>At the table, tap a game, read the rules and press <b>Play</b>.</li></ol>${shot('lobby', 'en', 'The table: QR code and players on the left, games on the right')}<p>Two people are enough for the first games, four unlock them all. The limit is 20.</p>`] },
{ id: 'install',
  it: ['Installazione', `<p>I pacchetti si scaricano dall'<a href="https://github.com/MGriot/BACCANO/releases/latest">ultima release</a>. Per crearli da sé ci sono i comandi in <a href="#it-build">Compilare e provare</a>.</p>
${table(['Sistema', 'File o comando'], [['Windows, con installazione', c('Baccano-Installa-1.4.0.exe')], ['Windows, senza installare', c('Baccano-Portatile-1.4.0.exe')], ['Android 8 o successivo', c('Baccano-1.4.0.apk')], ['Linux, macOS, Raspberry Pi', c('npm run serve') + ', vedi sotto']])}
<h3>Windows</h3><p>Al primo avvio il firewall chiede il permesso: serve per le <b>reti private</b>, altrimenti i telefoni non entrano. SmartScreen può mostrare un avviso perché l'eseguibile non è firmato. ${c('F11')} attiva lo schermo intero.</p>
<h3>Android</h3><p>L'APK ha una firma di prova. Va permessa l'installazione da origini sconosciute.</p>
<h3>Qualsiasi computer con Node</h3>${pre(`cd desktop
npm install
npm run serve`)}<p>Poi si apre nel browser l'indirizzo stampato, che contiene la chiave del tavolo. Va tenuto per sé: chi lo apre prende il controllo del tavolo.</p>`],
  en: ['Installation', `<p>Download the packages from the <a href="https://github.com/MGriot/BACCANO/releases/latest">latest release</a>. To build them yourself, see <a href="#en-build">Building and testing</a>.</p>
${table(['System', 'File or command'], [['Windows, installer', c('Baccano-Installa-1.4.0.exe')], ['Windows, portable', c('Baccano-Portatile-1.4.0.exe')], ['Android 8 or later', c('Baccano-1.4.0.apk')], ['Linux, macOS, Raspberry Pi', c('npm run serve') + ', see below']])}
<h3>Windows</h3><p>On first launch the firewall asks for permission: allow it on <b>private networks</b>, or phones won't be able to join. SmartScreen may show a warning because the executable isn't signed. ${c('F11')} toggles full screen.</p>
<h3>Android</h3><p>The APK has a debug signature. You need to allow installation from unknown sources.</p>
<h3>Any computer with Node</h3>${pre(`cd desktop
npm install
npm run serve`)}<p>Then open the printed address in a browser. It contains the table's key, so keep it to yourself: whoever opens it takes control of the table.</p>`] },
{ id: 'connect',
  it: ['Collegare i telefoni', `<h3>Stessa rete Wi-Fi</h3><p>È il modo più semplice: si inquadra il codice, oppure si scrive nel browser l'indirizzo che compare sotto.</p>
<h3>Senza Wi-Fi, da Android</h3><p>Tocca <b>Non si apre? Niente Wi-Fi?</b> e poi <b>Crea la rete del gioco</b>. Compaiono due codici: il primo collega alla rete, il secondo apre il gioco. Non usa i dati mobili.</p>
<h3>Hotspot</h3><p>Va bene anche l'hotspot del computer o di un telefono, purché il tavolo e i giocatori siano sulla stessa rete.</p>
<h3>Bluetooth</h3><p>Funziona solo come <i>tethering</i>, cioè come rete condivisa. È lento e regge pochi giocatori.</p>
<h3>Se il codice non si apre</h3><ul><li>Il telefono deve essere sulla stessa rete del tavolo, non sui dati mobili né su una rete ospiti.</li><li>Su Windows, controlla che il firewall lasci passare Baccano sulle reti private.</li><li>Se il computer ha più reti, scegli quella giusta in <b>Non si apre?</b>.</li><li>Alcuni router isolano i dispositivi tra loro: in quel caso usa un hotspot.</li></ul>`],
  en: ['Connecting phones', `<h3>Same Wi-Fi network</h3><p>The easiest way: scan the code, or type the address shown below it into the browser.</p>
<h3>No Wi-Fi, from Android</h3><p>Tap <b>Won't open? No Wi-Fi?</b>, then <b>Create the game network</b>. Two codes appear: the first joins the network, the second opens the game. It uses no mobile data.</p>
<h3>Hotspot</h3><p>A computer's or phone's hotspot works too, as long as the table and the players are on the same network.</p>
<h3>Bluetooth</h3><p>It only works as <i>tethering</i>, that is, as a shared network. It is slow and copes with few players.</p>
<h3>If the code won't open</h3><ul><li>The phone must be on the same network as the table, not on mobile data or a guest network.</li><li>On Windows, check that the firewall lets Baccano through on private networks.</li><li>If the computer has several networks, pick the right one under <b>Won't open?</b>.</li><li>Some routers isolate devices from one another: use a hotspot instead.</li></ul>`] },
{ id: 'play',
  it: ['Giocare', `<h3>Scegliere il gioco</h3><p>Il tavolo può sempre scegliere. Lo può fare anche un telefono: quello di chi ospita, se gioca, altrimenti quello del primo giocatore collegato. I colori dividono i giochi in quattro famiglie, che fanno anche da filtro.</p>
<ul><li><b>Voto veloce</b>: propone quattro giochi adatti al numero di persone, prima quelli non fatti da poco. Un voto a testa, 20 secondi al massimo. A pari voti decide la sorte e il gioco parte da solo.</li><li><b>Gioco a caso</b>: sceglie e parte.</li></ul>
<h3>Col tempo o senza, insieme o in parallelo</h3><p>I due giochi di colore, <b>Che tinta è?</b> e <b>Filtri colorati</b>, si aprono con una scelta: con o senza tempo, e tutti insieme (un colore alla volta) o in parallelo (ognuno la sua partita, col suo ritmo). In "Che tinta è?" si sceglie anche la sfida: con l'indizio o a memoria. Le scelte restano per la partita dopo, finché il tavolo è aperto.</p><div class="phones">${shot('phone-shade', 'it', 'Il proprio colore e la tavolozza')}${shot('phone-mix', 'it', 'Tessere trasparenti sovrapposte accanto al colore da raggiungere')}</div>
<h3>Il telefono di ogni giocatore</h3><p>La testata ha il colore del giocatore. Le informazioni segrete si scoprono con un tocco e si nascondono con un altro.</p><div class="phones">${shot('phone-join', 'it', 'Ingresso con nome e lingua')}${shot('phone-secret', 'it', 'Carta segreta coperta')}${shot('phone-quiz', 'it', 'Domanda del quiz')}${shot('phone-tombola', 'it', 'Cartelle della tombola')}</div>
<h3>Chi ospita e gioca</h3><p><b>Gioco anch'io da qui</b> aggiunge in basso due schermate: il tavolo, che vedono tutti, e la propria, che è segreta.</p>
<h3>Durante la partita</h3><p>In alto ci sono <b>Regole</b>, <b>Invita</b>, le impostazioni e <b>Chiudi</b>. Chi arriva a partita iniziata entra nella successiva. Chi perde il collegamento si ricollega da solo e ritrova i suoi punti.</p>${shot('quiz', 'it', 'Una domanda del quiz sul tavolo')}
<h3>Punti</h3><p>Tutti i giochi alimentano una sola classifica. Se il tavolo si riavvia, i punti restano per tre ore. Per far uscire qualcuno, tocca il suo nome nella schermata iniziale.</p>${shot('ranking', 'it', 'La classifica a fine partita')}`],
  en: ['Playing', `<h3>Choosing a game</h3><p>The table can always choose. So can one phone: the host's, if they are playing, otherwise that of the first connected player. Colours split the games into four families, which also work as filters.</p>
<ul><li><b>Quick vote</b>: offers four games that suit the number of people, favouring those not played recently. One vote each, 20 seconds at most. Ties are settled by chance and the game starts by itself.</li><li><b>Random game</b>: picks one and starts.</li></ul>
<h3>Timer or not, together or in parallel</h3><p>The two colour games, <b>Which Shade Is It?</b> and <b>Colour Filters</b>, open with a choice: with or without a timer, and all together (one colour at a time) or in parallel (everyone plays their own match at their own pace). "Which Shade Is It?" also lets you pick the challenge: from a clue or from memory. Choices are remembered for the next game, as long as the table stays open.</p><div class="phones">${shot('phone-shade', 'en', 'Your own colour and the colour board')}${shot('phone-mix', 'en', 'See-through tiles stacked next to the target colour')}</div>
<h3>Each player's phone</h3><p>The header has the player's colour. A tap reveals secret information and another tap hides it.</p><div class="phones">${shot('phone-join', 'en', 'Joining with a name and language')}${shot('phone-secret', 'en', 'A covered secret card')}${shot('phone-quiz', 'en', 'A quiz question')}${shot('phone-tombola', 'en', 'Tombola cards')}</div>
<h3>Hosting and playing</h3><p><b>I'm playing from here too</b> adds two screens at the bottom: the table, which everyone sees, and your own, which is secret.</p>
<h3>During a game</h3><p>At the top you'll find <b>Rules</b>, <b>Invite</b>, the settings and <b>Close</b>. Anyone who arrives after the start joins the next game. Anyone who loses the connection reconnects automatically and keeps their points.</p>${shot('quiz', 'en', 'A quiz question on the table')}
<h3>Points</h3><p>All games feed a single ranking. If the table restarts, points are kept for three hours. To remove someone, tap their name on the home screen.</p>${shot('ranking', 'en', 'The ranking at the end of a game')}`] },
{ id: 'settings',
  it: ['Lingua e impostazioni', `<h3>Cambiare lingua</h3><p>L'app parla italiano, inglese, spagnolo, francese e tedesco.</p><ul><li><b>Sul tavolo</b>: il pulsante con il globo, in alto. Domande, parole e voce seguono questa lingua. A partita in corso non si cambia.</li><li><b>Sul telefono</b>: nella schermata d'ingresso, poi dal globo in alto in qualsiasi momento. Vale solo per quel telefono.</li></ul><p>La prima volta vale la lingua preferita del sistema, poi l'app ricorda la scelta.</p>${shot('settings', 'it', 'La finestra delle impostazioni')}
${table(['Impostazione', 'Che cosa fa'], [['Suoni', 'Effetti sonori del tavolo. Attivi all\'inizio.'], ['Voce', 'Legge i numeri della tombola e gli ordini di Simon. Attiva all\'inizio.'], ['Partite lunghe', 'Più round in quasi tutti i giochi. Vale dalla partita dopo. Spente all\'inizio.'], ['Missioni segrete', 'Dà una missione a testa, da compiere mentre si gioca ad altro. Vale 2 punti.'], ['Domande pepate', 'Aggiunge contenuti per soli adulti. Spente all\'inizio.'], ['Cursori in rosso, verde e blu', 'In "Che tinta è?" a memoria i cursori diventano RGB. Spento all\'inizio, si cambia anche prima di ogni partita.'], ['Azzera i punti', 'Riporta tutti a zero, subito e senza conferma.']])}`],
  en: ['Language and settings', `<h3>Changing language</h3><p>The app speaks Italian, English, Spanish, French and German.</p><ul><li><b>On the table</b>: the globe button at the top. Questions, words and voice follow this language. It can't be changed during a game.</li><li><b>On a phone</b>: on the joining screen, then from the globe at the top at any time. It affects that phone only.</li></ul><p>The first time, the system's preferred language is used; after that the app remembers your choice.</p>${shot('settings', 'en', 'The settings window')}
${table(['Setting', 'What it does'], [['Sounds', 'The table\'s sound effects. On by default.'], ['Voice', 'Reads tombola numbers and Simon\'s orders. On by default.'], ['Long matches', 'More rounds in almost every game. Applies from the next match. Off by default.'], ['Secret missions', 'Gives each player a mission to pull off while playing other games. Worth 2 points.'], ['Spicy questions', 'Adds adults-only content. Off by default.'], ['Red, green and blue sliders', 'Switches the sliders of "Which Shade Is It?" from memory to RGB. Off by default; you can also change it before each match.'], ['Reset scores', 'Sets everyone back to zero, immediately and without confirmation.']])}`] },
{ id: 'games', it: ['Giochi e regole', ''], en: ['Games and rules', ''] },
{ id: 'privacy',
  it: ['Dati e sicurezza', `<ul><li>Il gioco resta nella rete locale: l'app non manda nulla su internet e non raccoglie statistiche.</li><li>Nomi e punti restano nel dispositivo che ospita. Ogni telefono ricorda nome, lingua e un codice casuale che serve a ritrovare il proprio posto.</li><li>Le foto di "Indovina la foto" vengono ridotte sul telefono, passano al tavolo e spariscono a fine partita.</li><li>Il tavolo è protetto da una chiave casuale, nuova a ogni avvio.</li><li>Il traffico è HTTP, non cifrato: chi controlla la rete potrebbe leggerlo. Meglio una rete di cui ci si fida.</li><li>Chi è sulla stessa rete e conosce l'indirizzo può entrare come giocatore.</li></ul>
<h3>Permessi Android</h3>${table(['Permesso', 'Perché'], [['Rete e Wi-Fi', 'Servire la pagina ai telefoni e leggere l\'indirizzo'], ['Dispositivi Wi-Fi vicini, o posizione fino ad Android 12', 'Creare la rete del gioco. La posizione non viene letta'], ['Servizio in primo piano, blocco dello spegnimento', 'Tenere viva la stanza a schermo spento']])}`],
  en: ['Data and security', `<ul><li>The game stays on the local network: the app sends nothing to the internet and collects no statistics.</li><li>Names and points stay on the hosting device. Each phone remembers its name, language and a random code used to find its seat again.</li><li>"Guess the Photo" pictures are shrunk on the phone, sent to the table and gone when the game ends.</li><li>The table is protected by a random key, new at every launch.</li><li>Traffic is plain HTTP, not encrypted: whoever controls the network could read it. Use a network you trust.</li><li>Anyone on the same network who knows the address can join as a player.</li></ul>
<h3>Android permissions</h3>${table(['Permission', 'Why'], [['Network and Wi-Fi', 'Serving the page to phones and reading the address'], ['Nearby Wi-Fi devices, or location up to Android 12', 'Creating the game network. Location is never read'], ['Foreground service, wake lock', 'Keeping the room alive with the screen off']])}`] },
{ id: 'architecture',
  it: ['Com\'è fatto', `<p>HTML, CSS e JavaScript senza framework né compilazione. I giochi girano nella pagina del tavolo; il ponte di rete serve i file e passa i messaggi, senza conoscere le regole. Per questo un gioco nuovo si scrive una volta sola e funziona su ogni piattaforma.</p>${pre(FLOW.it)}${pre(TREE.it)}
<h3>Dal gioco allo schermo</h3><p>Ogni gioco descrive che cosa mostrare con un elenco di <b>blocchi</b>. La stanza lo manda ai telefoni in JSON e ${c('ui.js')} lo disegna, cambiando solo i blocchi diversi.</p>${table(['Blocco', 'Che cosa mostra'], BLOCKS.map(b => [c(b[0]), b[1]]))}
<h3>Protocollo del ponte</h3><p>Le due versioni, ${c('desktop/relay.js')} e ${c('RelayServer.java')}, parlano la stessa lingua. La porta di partenza è la 4321; se è occupata si passa a un'altra.</p>${table(['Messaggio', 'Direzione', 'Significato'], PROTO.map(p => [c(p[0]), p[1], p[3]]))}<p>Limiti: 64 telefoni collegati, 1,5 MB per messaggio.</p>`],
  en: ['How it works', `<p>HTML, CSS and JavaScript with no framework and no build step. Games run in the table's page; the network relay serves files and passes messages along without knowing the rules. That is why a new game is written once and works on every platform.</p>${pre(FLOW.en)}${pre(TREE.en)}
<h3>From game to screen</h3><p>Each game describes what to show as a list of <b>blocks</b>. The room sends it to the phones as JSON and ${c('ui.js')} draws it, changing only the blocks that differ.</p>${table(['Block', 'What it shows'], BLOCKS.map(b => [c(b[0]), b[2]]))}
<h3>Relay protocol</h3><p>Both versions, ${c('desktop/relay.js')} and ${c('RelayServer.java')}, speak the same language. The starting port is 4321; if it is taken, another one is used.</p>${table(['Message', 'Direction', 'Meaning'], PROTO.map(p => [c(p[0]), p[2], p[4]]))}<p>Limits: 64 connected phones, 1.5 MB per message.</p>`] },
{ id: 'extend',
  it: ['Aggiungere contenuti', `<h3>Domande e parole</h3><p>Stanno in ${c('www/js/content/')}, un file per lingua. Quasi tutte sono una per riga, con i campi separati da ${c('|')}. Le voci che iniziano con ${c('*')} escono solo con le domande pepate.</p>
<h3>Una lingua</h3><ol><li>Copia ${c('www/js/lang/en.js')} e ${c('www/js/content/en.js')} e traducili.</li><li>Aggiungi la lingua alle liste in ${c('i18n.js')} e ${c('content.js')}.</li><li>Traduci i messaggi Android in ${c('res/values-xx/strings.xml')} e quelli in ${c('desktop/main.js')}.</li><li>Aggiungila a ${c('LINGUE')} in ${c('test/robots.mjs')} ed esegui i test: segnalano ciò che manca.</li></ol>
<h3>Un gioco</h3><ol><li>Aggiungi una voce all'elenco in ${c('www/js/games.js')}.</li><li>Dagli una famiglia in ${c('www/js/kinds.js')}.</li><li>Scrivi nome, descrizione e almeno quattro regole in ogni file di ${c('www/js/lang/')}.</li><li>Esegui i test: i robot lo giocano in tutte le lingue.</li></ol><p>Un gioco minimo, dove vince chi sceglie il numero più alto:</p>${pre(GAME)}
<p>${c('host()')} è ciò che vede il tavolo, ${c('phone(id)')} ciò che vede un giocatore, ${c('on(id, azione, valore)')} riceve i tocchi. Con ${c('id === null')} il comando viene dal tavolo. ${c('check()')} gira dopo ogni azione.</p>${table(['Strumento di <code>g</code>', 'A che cosa serve'], TOOLS.map(t => [c(t[0]), t[1]]))}<p>Ogni telefono può avere la sua lingua: un testo composto durante la partita va tenuto come funzione, non come stringa già pronta.</p>
<h3>Stile</h3><p>Nel codice si usano solo le variabili semantiche, mai colori scritti a mano. I valori stanno in ${c('design/tokens.json')}; ${c('node design/build.mjs')} rigenera i CSS e si ferma se un contrasto scende sotto WCAG AA. La guida visiva è ${c('design/style-guide.html')}, da aprire con un server locale.</p>`],
  en: ['Adding content', `<h3>Questions and words</h3><p>They live in ${c('www/js/content/')}, one file per language. Most are one per line, with fields separated by ${c('|')}. Entries starting with ${c('*')} only appear with spicy questions on.</p>
<h3>A language</h3><ol><li>Copy ${c('www/js/lang/en.js')} and ${c('www/js/content/en.js')} and translate them.</li><li>Add the language to the lists in ${c('i18n.js')} and ${c('content.js')}.</li><li>Translate the Android messages in ${c('res/values-xx/strings.xml')} and those in ${c('desktop/main.js')}.</li><li>Add it to ${c('LINGUE')} in ${c('test/robots.mjs')} and run the tests: they report what is missing.</li></ol>
<h3>A game</h3><ol><li>Add an entry to the list in ${c('www/js/games.js')}.</li><li>Give it a family in ${c('www/js/kinds.js')}.</li><li>Write its name, description and at least four rules in every file in ${c('www/js/lang/')}.</li><li>Run the tests: robots play it in every language.</li></ol><p>A minimal game, won by whoever picks the highest number:</p>${pre(GAME)}
<p>${c('host()')} is what the table sees, ${c('phone(id)')} what a player sees, and ${c('on(id, action, value)')} receives the taps. When ${c('id === null')} the command comes from the table. ${c('check()')} runs after every action.</p>${table(['<code>g</code> tool', 'What it is for'], TOOLS.map(t => [c(t[0]), t[2]]))}<p>Each phone can use its own language: keep any text composed during a game as a function, not as a finished string.</p>
<h3>Styling</h3><p>The code uses semantic variables only, never hand-written colours. Values live in ${c('design/tokens.json')}; ${c('node design/build.mjs')} regenerates the CSS and stops if a contrast falls below WCAG AA. The visual guide is ${c('design/style-guide.html')}, to be opened through a local server.</p>`] },
{ id: 'build',
  it: ['Compilare e provare', `<p>Servono Node 22 o successivo e, per Android, JDK 17 e Android SDK 36, con il percorso in ${c('android/local.properties')} o in ${c('ANDROID_HOME')}.</p>${pre(`cd desktop
npm install        # la prima volta
npm start          # versione desktop
npm run serve      # solo il server, si gioca dal browser
npm test           # tutti i test
npm run dist       # i due .exe, in pacchetti/
npm run docs       # rigenera questa pagina e le tabelle dei README
npm run shots      # rifà le immagini della documentazione

cd ../android
./gradlew assembleDebug`)}<p>L'APK si trova in ${c('android/app/build/outputs/apk/debug/')}.</p>
<h3>Test</h3><p>I robot giocano partite intere di ogni gioco, in ogni lingua, con telefoni che si scollegano. Altri test controllano che le informazioni segrete non arrivino a chi non deve vederle, i punteggi, le traduzioni e la rete. Per provare anche il ponte Android nei test di rete:</p>${pre('javac -d android/build/relay-test android/app/src/main/java/it/baccano/app/RelayServer.java android/relay-test/Main.java')}<p>${c('node test/finti.mjs 5')} collega cinque giocatori finti a un tavolo aperto.</p>
<h3>Prima di pubblicare negli store</h3><ul><li><b>Play Store</b>: servono una chiave di firma, un pacchetto AAB (${c('./gradlew bundleRelease')}), un account sviluppatore e un'informativa privacy.</li><li><b>Nome</b>: verifica che "Baccano" sia libero come marchio.</li><li><b>Nomi dei giochi</b>: quelli commerciali citati qui sono marchi dei rispettivi proprietari e non compaiono nell'app.</li></ul>`],
  en: ['Building and testing', `<p>You need Node 22 or later and, for Android, JDK 17 and Android SDK 36, with its path in ${c('android/local.properties')} or ${c('ANDROID_HOME')}.</p>${pre(`cd desktop
npm install        # first time only
npm start          # desktop version
npm run serve      # server only, play from the browser
npm test           # all tests
npm run dist       # both .exe files, in pacchetti/
npm run docs       # rebuilds this page and the README tables
npm run shots      # retakes the documentation images

cd ../android
./gradlew assembleDebug`)}<p>The APK ends up in ${c('android/app/build/outputs/apk/debug/')}.</p>
<h3>Tests</h3><p>Robots play whole matches of every game, in every language, with phones dropping out. Other tests check that secret information never reaches the wrong person, and cover scoring, translations and the network. To include the Android relay in the network tests:</p>${pre('javac -d android/build/relay-test android/app/src/main/java/it/baccano/app/RelayServer.java android/relay-test/Main.java')}<p>${c('node test/finti.mjs 5')} connects five fake players to an open table.</p>
<h3>Before publishing to the stores</h3><ul><li><b>Play Store</b>: you need a signing key, an AAB package (${c('./gradlew bundleRelease')}), a developer account and a privacy policy.</li><li><b>Name</b>: check that "Baccano" is free as a trademark.</li><li><b>Game names</b>: the commercial ones mentioned here are trademarks of their owners and don't appear in the app.</li></ul>`] },
];
