// Domande e parole in italiano. Una riga per voce: per aggiungerne basta una riga nuova.
// Le voci che iniziano con "*" escono solo con "Domande pepate" acceso.
import { L, P, figures, themes } from './format.js';

export const simon = 'Simon dice';
export const order = (real, not, x) => `${real ? 'Simon dice: ' : ''}${not ? 'NON toccare' : 'tocca'} ${x}!`.replace(/^./, c => c.toUpperCase());
export const likely = x => `Chi ha più probabilità di ${x}?`;

export const PAROLE = themes(`
In cucina|scolapasta|mattarello|grattugia|caffettiera|frullatore|tagliere|mestolo|apriscatole
Al mare|ombrellone|secchiello|materassino|bagnino|granita|medusa|pedalò|scoglio
In montagna|scarponi|rifugio|funivia|borraccia|marmotta|polenta|bivacco|slittino
Mestieri|idraulico|notaio|pizzaiolo|dentista|postino|parrucchiere|astronauta|vigile
Animali|riccio|fenicottero|lontra|cammello|gufo|tartaruga|cinghiale|polpo
In salotto|telecomando|divano|tappeto|lampada|camino|libreria|quadro|poltrona
A scuola|lavagna|interrogazione|bidello|zaino|ricreazione|righello|pagella|mensa
Al matrimonio|bomboniera|bouquet|testimone|confetti|brindisi|velo|torta|valzer
In viaggio|passaporto|valigia|casello|cartina|autogrill|souvenir|gate|ostello
Dolci|tiramisù|cannolo|crostata|babà|meringa|pandoro|zeppola|semifreddo
In ospedale|barella|stetoscopio|gesso|camice|radiografia|cerotto|ambulanza|termometro
Sport|scherma|curling|pallanuoto|tuffi|rugby|ciclismo|bocce|arrampicata
In bagno|spazzolino|accappatoio|bilancia|phon|specchio|spugna|rasoio|lavandino
In città|semaforo|edicola|rotonda|tombino|panchina|metropolitana|mercato|fontana
A Natale|vischio|presepe|torrone|slitta|letterina|cenone|puntale|capitone
`);

export const INDOVINA = L(`
direttore d'orchestra
pescatore
fantasma
vampiro
pinguino
chef stellato
nonna che lavora a maglia
arbitro di calcio
mago
canguro
statua
sirena
pirata
apicoltore
ballerina classica
robot
cowboy
dentista
giraffa
sub
equilibrista
tassista
faraone
gladiatore
clown
influencer
postino
camaleonte
bagnino
detective
neonato
sposa
elettricista
koala
sciatore
barista
cavaliere medievale
fenicottero
pugile
astronauta
paracadutista
vigile urbano
lumaca
marionetta
cantante lirico
giocatore di scacchi
zanzara
turista
`);

export const VIETATE = P(`
pizza|forno|mozzarella|pomodoro|Napoli
ombrello|pioggia|bagnare|aprire|manico
sveglia|mattina|dormire|suonare|orologio
frigorifero|freddo|cucina|cibo|congelare
matrimonio|sposi|anello|chiesa|invitati
vacanza|estate|mare|lavoro|partire
semaforo|rosso|verde|auto|incrocio
gelato|cono|freddo|gusto|estate
barba|uomo|rasoio|faccia|peli
aeroplano|volare|ali|pilota|aeroporto
caffè|tazzina|espresso|bar|moka
neve|bianco|freddo|inverno|pupazzo
chitarra|corde|suonare|musica|strumento
condominio|palazzo|amministratore|riunione|vicini
bugia|verità|naso|dire|falso
compleanno|candeline|torta|anni|festa
dentista|denti|carie|trapano|bocca
suocera|moglie|marito|madre|parente
zanzara|pungere|estate|sangue|insetto
specchio|riflesso|guardare|vetro|immagine
ascensore|piano|salire|scale|palazzo
parmigiano|formaggio|grattugia|pasta|Emilia
calcio|palla|gol|squadra|porta
divano|sedersi|salotto|televisione|cuscini
patente|guidare|esame|auto|scuola
telecomando|televisione|canale|pulsanti|divano
abbronzatura|sole|pelle|crema|spiaggia
nonna|nipoti|anziana|mamma|cucinare
password|segreto|computer|accesso|lettere
sbadiglio|sonno|bocca|noia|stanco
luna|notte|cielo|satellite|piena
ladro|rubare|polizia|casa|prigione
lavatrice|vestiti|sapone|pulire|centrifuga
dieta|mangiare|peso|dimagrire|verdura
serratura|chiave|porta|aprire|buco
solletico|ridere|piedi|toccare|dita
traffico|auto|coda|ora di punta|fermo
bidet|bagno|lavarsi|italiani|water
spaghetti|pasta|forchetta|lunghi|sugo
fantasma|lenzuolo|morto|castello|paura
selfie|foto|telefono|sé stessi|bastone
moquette|pavimento|tappeto|stanza|passi
karaoke|cantare|microfono|canzoni|schermo
valigia|viaggio|vestiti|ruote|fare
sciopero|treni|lavoratori|protesta|venerdì
arbitro|fischietto|cartellino|partita|regole
`);

// Quelle difficili, per il finale del quiz.
export const DIFFICILI = P(`
Quale lettera è il simbolo chimico del tungsteno?|W|T|U|Y
Quanti tasti ha un pianoforte moderno?|88|76|92|100
Qual è la capitale della Nuova Zelanda?|Wellington|Auckland|Christchurch|Hamilton
Qual è la capitale della Turchia?|Ankara|Istanbul|Smirne|Adalia
Chi ha scritto "Cent'anni di solitudine"?|Gabriel García Márquez|Mario Vargas Llosa|Jorge Luis Borges|Pablo Neruda
Quale pianeta ruota quasi sdraiato su un fianco?|Urano|Nettuno|Saturno|Marte
In che anno affondò il Titanic?|1912|1905|1918|1923
Quanto fa la somma degli angoli interni di un pentagono?|540°|360°|480°|720°
Qual è il più piccolo numero primo?|2|1|3|0
Qual è il numero atomico del carbonio?|6|12|8|4
Quale stretto separa l'Asia dal Nord America?|Bering|Magellano|Gibilterra|Hormuz
Chi ha composto "Le quattro stagioni"?|Vivaldi|Mozart|Bach|Händel
In che anno cadde l'Impero romano d'Occidente?|476|410|395|1453
Dove si trova l'osso più piccolo del corpo umano?|Orecchio|Naso|Mano|Piede
Qual è la moneta della Polonia?|Złoty|Corona|Fiorino|Leu
Qual è la capitale del Kazakistan?|Astana|Almaty|Tashkent|Bishkek
Quanti minuti impiega circa la luce del Sole per arrivare sulla Terra?|8|1|24|60
Chi ha dipinto "Guernica"?|Picasso|Dalí|Miró|Goya
Qual è il lago più profondo del mondo?|Bajkal|Tanganica|Vittoria|Superiore
Quante sinfonie completò Beethoven?|9|5|7|12
Qual è il pianeta più caldo del Sistema solare?|Venere|Mercurio|Marte|Giove
In quale paese si trova Angkor Wat?|Cambogia|Thailandia|Vietnam|Indonesia
Chi scoprì la penicillina?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch
Qual è la radice quadrata di 169?|13|12|14|17
Chi ha dipinto "Notte stellata"?|Vincent van Gogh|Claude Monet|Paul Cézanne|Paul Gauguin
Quale mare non è bagnato da nessuna costa?|Mar dei Sargassi|Mar dei Coralli|Mar Caspio|Mar Rosso
Quante lune ha Marte?|2|0|1|4
Qual è la capitale del Marocco?|Rabat|Casablanca|Marrakech|Fès
`);
export const QUIZ = P(`
Quale pianeta è il più grande del Sistema solare?|Giove|Saturno|Nettuno|Terra
In quale città si trova la Mole Antonelliana?|Torino|Milano|Genova|Bologna
Quanti giocatori di pallavolo scendono in campo per squadra?|6|5|7|11
Qual è il fiume più lungo d'Italia?|Po|Tevere|Adige|Arno
Quale metallo ha come simbolo Fe?|Ferro|Fosforo|Piombo|Fluoro
Quante zampe ha un ragno?|8|6|10|12
Qual è la capitale dell'Australia?|Canberra|Sydney|Melbourne|Perth
Di che regione è tipica la 'nduja?|Calabria|Puglia|Umbria|Marche
Quanti lati ha un ettagono?|7|6|8|9
Chi ha dipinto la Gioconda?|Leonardo da Vinci|Raffaello|Botticelli|Caravaggio
In che anno l'uomo è sbarcato sulla Luna?|1969|1959|1972|1965
Quale animale è il mammifero terrestre più veloce?|Ghepardo|Leone|Antilope|Cavallo
Qual è l'ingrediente principale dell'hummus?|Ceci|Lenticchie|Fave|Melanzane
Quale mare bagna Rimini?|Adriatico|Tirreno|Ionio|Ligure
Quante corde ha un violino?|4|5|6|3
Qual è la capitale del Portogallo?|Lisbona|Porto|Madrid|Coimbra
Quale organo produce l'insulina?|Pancreas|Fegato|Milza|Reni
Che cosa misura un anemometro?|Vento|Pioggia|Umidità|Pressione
Quanti minuti dura una partita di calcio senza recuperi?|90|80|100|120
Qual è il vulcano attivo più alto d'Europa?|Etna|Vesuvio|Stromboli|Teide
In quale città si corre il Palio di Piazza del Campo?|Siena|Firenze|Lucca|Arezzo
Quale gas respiriamo in quantità maggiore?|Azoto|Ossigeno|Anidride carbonica|Argon
Quale animale tuba?|Piccione|Corvo|Tacchino|Gufo
Quanti anni ha un lustro?|5|10|20|50
Quale strumento ha tasti bianchi e neri?|Pianoforte|Arpa|Oboe|Violoncello
Qual è la moneta del Giappone?|Yen|Won|Yuan|Baht
Quante ossa ha circa un adulto?|206|106|306|406
Da quale pianta si ricava la tequila?|Agave|Canna da zucchero|Mais|Aloe
Qual è il lago più grande d'Italia?|Garda|Maggiore|Como|Trasimeno
Chi ha scritto la Divina Commedia?|Dante Alighieri|Petrarca|Boccaccio|Ariosto
Quale città è attraversata dall'Arno?|Firenze|Roma|Verona|Ferrara
Quanti cuori ha un polpo?|3|1|2|8
Qual è il numero romano per 50?|L|C|D|X
Che cosa studia un ornitologo?|Uccelli|Insetti|Pesci|Rocce
In quale continente si trova il deserto del Gobi?|Asia|Africa|Australia|America
Quale vitamina ci aiuta a produrre il sole?|D|A|C|K
Quanti secondi ci sono in un'ora?|3600|360|6000|1800
Con quale cereale si fa la polenta gialla?|Mais|Orzo|Farro|Riso
Qual è l'isola italiana più grande?|Sicilia|Sardegna|Elba|Ischia
Che cosa significa la chiocciola in un indirizzo email?|Presso|Punto|Verso|Casella
Qual è il pianeta più vicino al Sole?|Mercurio|Venere|Marte|Terra
Quanti gradi ha un angolo retto?|90|45|180|60
Quale città è famosa per i trulli?|Alberobello|Matera|Ostuni|Lecce
Che animale è un beluga?|Cetaceo|Orso|Uccello|Lucertola
Qual è la capitale del Canada?|Ottawa|Toronto|Montréal|Vancouver
Quale frutto secco si usa per il pesto genovese?|Pinoli|Noci pecan|Mandorle|Pistacchi
Di che colore è lo zaffiro più comune?|Blu|Rosso|Verde|Viola
Quanti giorni ha febbraio in un anno bisestile?|29|28|30|27
Quale sport si gioca a Wimbledon?|Tennis|Golf|Cricket|Polo
`);

export const VERITA = L(`
Qual è l'ultima bugia che hai detto oggi?
Quale regalo ricevuto hai riciclato?
Di chi, a questo tavolo, leggeresti i messaggi?
Qual è la cosa più strana che hai mangiato di nascosto?
Quale canzone ascolti ma negheresti di ascoltare?
Qual è stata la tua figuraccia peggiore al lavoro o a scuola?
Che cosa cerchi online quando nessuno ti vede?
Chi qui dentro ti ha fatto arrabbiare più di recente?
Quale abitudine di casa tua ti vergogni di raccontare?
Qual è il messaggio che ti sei pentito di aver mandato?
Quanto tempo hai passato senza lavarti i capelli, al massimo?
Quale piatto di un parente fingi di trovare buono?
Qual è la scusa più usata quando non vuoi uscire?
Se potessi scambiare vita con uno di noi per un giorno, con chi?
Qual è la spesa più inutile dell'ultimo anno?
Che cosa ti fa piangere anche se non lo ammetti?
Quale segreto altrui ti è scappato di bocca?
Qual è la cosa più infantile che fai ancora?
*Chi è l'ultima persona di cui hai guardato il profilo di nascosto?
*Qual è stato il tuo appuntamento più disastroso?
*Hai mai risposto a un ex dopo mezzanotte? Racconta.
*Chi, tra i presenti, sarebbe il peggior coinquilino e perché?
*Qual è la cosa più azzardata che hai fatto per piacere a qualcuno?
*Quale tuo difetto scopre chi si fidanza con te?
`);
export const SFIDE = L(`
Fai la telecronaca di chi ti sta a destra per 30 secondi.
Parla in rima fino al tuo prossimo turno.
Imita un parente finché qualcuno indovina chi è.
Convinci il tavolo a comprare la tua forchetta.
Canta una ninna nanna inventata con il nome di tre presenti.
Fai dieci squat contando in una lingua inventata.
Tieni un discorso di ringraziamento per un premio assurdo.
Mostra l'ultima foto non imbarazzante del tuo telefono e raccontala come un film.
Cammina come un modello fino alla porta e ritorno.
Racconta la tua giornata usando solo versi di animali.
Fai un complimento sincero a ogni persona del tavolo.
Resta immobile come una statua mentre gli altri provano a farti ridere per 30 secondi.
Leggi l'etichetta di una bottiglia come se fosse una poesia d'amore.
Balla senza musica per 20 secondi, molto seriamente.
Scambia un indumento con qualcuno fino a fine partita.
Fai le previsioni del tempo per la cucina.
Disegna con il dito in aria un oggetto: qualcuno deve indovinarlo.
Bevi un bicchiere d'acqua senza usare le mani.
*Fai una dichiarazione d'amore al frigorifero.
*Lascia che il tavolo scelga la tua prossima foto profilo per un'ora.
*Manda "Dobbiamo parlare di quella cosa" a una persona scelta da te, poi spiega lo scherzo.
*Fai il tuo miglior sguardo seducente a una sedia.
`);

export const PROBABILE = L(`
arrivare in ritardo al proprio matrimonio
piangere per una pubblicità
diventare famoso per sbaglio
perdersi con il navigatore acceso
adottare sette animali in un anno
dimenticare il compleanno del migliore amico
mangiare l'ultima fetta senza chiedere
sopravvivere su un'isola deserta
litigare con un assistente vocale
addormentarsi al cinema
rispondere "anche a te" al cameriere che dice buon appetito
spendere tutto lo stipendio in una sera
diventare sindaco
inventare una parola e usarla per sempre
farsi cacciare da una biblioteca
rompere il telefono entro un mese
parlare con le piante
trasferirsi all'estero domani mattina
vincere alla lotteria e perdere il biglietto
raccontare tre volte la stessa storia
ridere al momento sbagliato
fare amicizia in coda alla posta
presentarsi a una festa nel giorno sbagliato
guardare il finale prima dell'inizio
*scrivere a un ex dopo due bicchieri
*innamorarsi in vacanza ogni estate
*mentire sulla propria età
*sposarsi tre volte
*baciare qualcuno per vincere una scommessa
*finire in un reality
`);

export const DILEMMI = P(`
Parlare solo cantando|Camminare solo ballando
Sapere sempre la verità|Non essere mai scoperto quando menti
Vivere senza musica|Vivere senza film
Mangiare solo dolce|Mangiare solo salato
Un gatto che parla|Un cane che cucina
Tornare a scuola per un anno|Lavorare di notte per un anno
Avere le mani sempre fredde|Avere i piedi sempre bagnati
Leggere nel pensiero|Diventare invisibile
Casa enorme in periferia|Monolocale in centro
Estate senza mare|Inverno senza riscaldamento
Non poter più usare le emoji|Rispondere solo con le emoji
Cenare con un antenato|Cenare con un pronipote
Perdere il telefono|Perdere il portafoglio
Ridere a un funerale|Piangere a una riunione
Pizza senza mozzarella|Carbonara con la panna
Svegliarsi sempre alle 5|Andare a letto sempre alle 21
Avere un clone pigro|Avere un gemello più bravo
Un anno senza dolci|Un anno senza caffè
Viaggiare nel passato|Viaggiare nel futuro
Sapere come finisce ogni libro|Dimenticare ogni libro letto
Un vicino che suona la batteria|Un vicino che spia
Capelli verdi per un mese|Sopracciglia rasate per un mese
*Che tutti vedano la tua cronologia|Che tutti leggano le tue chat
*Uscire con il tuo capo|Uscire con il fratello di un ex
*Bacio con alito d'aglio|Bacio con sorpresa di peperoncino
`);

export const CATEGORIE = L(`
formaggi
cose che trovi in un cassetto
città italiane senza la A
scuse per non andare in palestra
animali con le corna
cose rotonde
cose che si perdono sempre
gusti di gelato
parti dell'automobile
cose che si fanno in pigiama
cose che fanno rumore di notte
nomi di persona con la G
cose che si dicono al telefono
attrezzi da lavoro
tipi di pasta
cose fredde
sport con la palla
cose che un nonno tiene in garage
capitali europee
strumenti musicali
cose che si comprano e non si usano
parole che finiscono in "one"
cose gialle
cose da portare in campeggio
frutti
lavori che si fanno in piedi
cose che si trovano in una borsa
condimenti
soprannomi affettuosi
cose che non diresti a un vigile
`);

export const TRE = L(`
cose che si rompono facilmente
animali che nuotano
bevande calde
cose che si fanno prima di dormire
parole in inglese che usi ogni giorno
fiumi
cose con le ruote
regali da non fare mai
cose che puzzano
verdure verdi
mestieri con l'uniforme
cose che trovi in spiaggia
modi per dire "no"
personaggi storici
cose morbide
balli
piatti che si mangiano con le mani
cose che si accendono
isole
paure comuni
cose che si contano
cose che trovi in ufficio
salse
nomi da cane
cose che fanno i bambini di nascosto
fiori
cose trasparenti
cose che odi della domenica
paesi che iniziano con la S
strumenti da cucina
`);

export const VOLUME = L(`
hai trovato un ragno nella scarpa
la tua squadra ha appena segnato
stai aprendo un regalo brutto
sei in ritardo per l'aereo
hai mangiato un peperoncino
qualcuno ti ha rubato il parcheggio
incontri la tua cotta delle medie
la suocera arriva senza avvisare
hai vinto dieci euro al gratta e vinci
senti un rumore in cantina
stai cercando gli occhiali che hai in testa
il cameriere ha sbagliato il tuo ordine
un bambino ti chiede perché, per la decima volta
stai provando a non ridere in chiesa
il gatto ha fatto cadere il vaso
è finito il caffè
devi spostare un armadio
ti hanno fatto una festa a sorpresa
`);

export const CONOSCO = P(`
Che cosa salverebbe da un incendio?|Il telefono|Le foto|Il cibo|I vestiti
Come reagisce a una brutta notizia?|Piange|Scherza|Tace|Organizza
La domenica ideale?|Divano|Gita|Pranzo lungo|Pulizie
Quale superpotere sceglierebbe?|Volare|Invisibilità|Fermare il tempo|Leggere la mente
Che cosa odia di più?|Aspettare|Il rumore|Il disordine|Le telefonate
In un film sarebbe...|Protagonista|Cattivo|Spalla comica|Chi muore per primo
Come sceglie al ristorante?|Il solito|Il più strano|Copia un altro|Il meno caro
Che cosa fa con i messaggi vocali lunghi?|Li ascolta subito|Li velocizza|Li ignora|Risponde "ok"
In vacanza porta...|Troppe cose|Quasi niente|Una lista|Quello che trova
Il suo rapporto con la sveglia?|Salta giù|La rimanda|Ne mette cinque|Non la sente
Se vince mille euro...|Li risparmia|Viaggia|Offre a tutti|Li spende in una sera
Il suo snack segreto?|Cioccolato|Patatine|Formaggio|Frutta, davvero
Come guida?|Come un nonno|Come un pilota|Cantando|Non farlo guidare
Che cosa fa alle feste?|Balla|Mangia|Chiacchiera in cucina|Va via presto
Davanti a un ragno...|Urla|Lo salva|Lo elimina|Chiama qualcuno
Quale stagione sceglierebbe per sempre?|Primavera|Estate|Autunno|Inverno
Che cosa dice quando ha torto?|Lo ammette|Cambia discorso|Insiste|"Era uno scherzo"
Il suo peggior difetto, secondo lui o lei?|Testardaggine|Pigrizia|Ansia|Permalosità
Che voto si darebbe in cucina?|Dieci|Sette|Cinque|Ordina a domicilio
Quale lavoro farebbe per un giorno?|Pasticciere|Agente segreto|Contadino|Presentatore
`);

export const SCALE = P(`
Economico|Costoso
Inutile|Indispensabile
Si mangia a colazione|Si mangia a mezzanotte
Fa ridere|Fa piangere
Silenzioso|Rumoroso
Da bambini|Da anziani
Brutto regalo|Regalo perfetto
Facile da fare|Impossibile da fare
Sopravvalutato|Sottovalutato
Fa bene|Fa male
Romantico|Imbarazzante
Noioso|Emozionante
Piccolo|Gigantesco
Antico|Futuristico
Si dice in pubblico|Si dice in segreto
Poco igienico|Pulitissimo
Pericoloso|Sicuro
Da ricchi|Da poveri
Fresco|Caldissimo
Lo farei domani|Non lo farei mai
`);

export const RARE = P(`
sgarzolino|giovane vivace e disinvolto
bislacco|strano, che ragiona in modo bizzarro
petricore|odore della terra quando piove dopo un periodo secco
gazzarra|confusione allegra e rumorosa di molte persone
zuzzurellone|adulto che gioca e scherza come un bambino
smargiasso|chi si vanta di imprese mai compiute
apotropaico|che serve ad allontanare la sfortuna
lapalissiano|così ovvio che non serve dirlo
sesquipedale|lunghissimo, enorme, detto spesso di parole
cerchiobottista|chi dà ragione a tutti per non scontentare nessuno
pusillanime|chi non ha coraggio
ramingo|chi vaga senza una meta
lallazione|i primi suoni ripetuti di un neonato
tafanario|modo scherzoso di chiamare il sedere
granciporro|grosso granchio, oppure errore grossolano
luculliano|detto di un pasto ricco e abbondante
ghiribizzo|capriccio improvviso
onicofagia|abitudine di mangiarsi le unghie
barbogio|vecchio brontolone e noioso
squinternato|persona disordinata nel modo di vivere e pensare
abbacinare|accecare con una luce troppo forte
`);

export const REGOLE = L(`
Il 3 e il 13 si scambiano di posto.
Il 7 si dice sottovoce.
Al posto del 5 si dice il nome di chi hai a destra.
Al posto del 4 si batte le mani una volta.
L'8 si dice con il naso tappato.
Al posto del 2 ci si alza in piedi senza parlare.
Il 9 si canta.
Al posto del 6 si fa il verso di un animale.
Chi dice 1 deve guardare il soffitto.
Prima del 10 tutti battono un pugno sul tavolo.
Non si possono dire due numeri se chi c'era prima ne ha detti due.
Non si possono dire tre numeri dopo che qualcuno ne ha detti tre.
Il 12 e il 15 si dicono in un'altra lingua.
Chi dice 17 fa un inchino.
Vietato indicare con il dito.
Vietato ridere mentre si dice un numero.
Il 20 si dice solo con le dita.
Al posto dell'11 si dice il nome di una città.
`);

export const MISSIONI = L(`
Fai dire a qualcuno la parola "assolutamente".
Convinci una persona a cambiare posto con te.
Fai brindare tutti a una cosa inventata.
Fatti versare da bere tre volte da persone diverse.
Fai raccontare a qualcuno una storia di quando era piccolo.
Dai ragione a tutti per cinque minuti di fila.
Fai cantare almeno due persone insieme.
Fatti prestare un oggetto e tienilo per mezz'ora.
Fai guardare tutti verso la finestra.
Infila il nome di un pesce in tre frasi diverse.
Fatti fare un complimento sui capelli.
Fai dire a qualcuno "Hai ragione tu".
Sposta un oggetto del tavolo ogni volta che qualcuno ride, per cinque volte.
Fai spiegare a qualcuno una ricetta dall'inizio alla fine.
Convinci qualcuno ad assaggiare un abbinamento strano.
Chiama una persona con il nome sbagliato finché ti corregge due volte.
Fai battere il cinque a tre persone.
Fai parlare due persone del tempo per almeno un minuto.
Copia i gesti di una persona per due minuti.
Fatti raccontare una barzelletta.
Fai alzare tutti in piedi con una scusa.
Usa la parola "burocrazia" in un discorso sul cibo.
Fai indovinare a qualcuno la tua età da piccolo in una foto.
Fai togliere le scarpe a qualcuno.
`);

export const OGGETTI = figures(`il polpo|il limone|la tromba|il pallone|il peperoncino|la papera|la scarpa|l'anguria|il motorino|il cilindro|il formaggio|la lumaca|l'ombrello|il divano|la tartaruga|il tamburo|il fungo|la campana|il gallo|le forbici|il cetriolo|il palloncino|il granchio|la pendola|la pizza|il martello|la rana|il dado|la carota|la bicicletta|il lattante|la gondola|il cammello|la chiave|l'ancora|la candela|il violino|la clessidra|il gatto|la lanterna`);

export const SMORFIA = `L'Italia|La bambina|La gatta|Il maiale|La mano|Quella che guarda a terra|Il vaso di creta|La Madonna|La figliolanza|I fagioli|I topolini|Il soldato|Sant'Antonio|L'ubriaco|Il ragazzo|Il sedere|La disgrazia|Il sangue|La risata|La festa|La donna nuda|Il matto|Lo scemo|Le guardie|Natale|Nanninella|Il vaso da notte|Il seno|Il padre dei bambini|Le palle del tenente|Il padrone di casa|Il capitone|Gli anni di Cristo|La testa|L'uccellino|Le nacchere|Il monaco|Le botte|Il cappio al collo|La noia|Il coltello|Il caffè|La donna al balcone|Le prigioni|Il vino buono|I denari|Il morto|Il morto che parla|La carne|Il pane|Il giardino|La mamma|Il vecchio|Il cappello|La musica|La caduta|Il gobbo|Il pacco|I peli|Il lamento|Il cacciatore|Il morto ammazzato|La sposa|La marsina|Il pianto|Le due zitelle|Il polpo nella chitarra|La zuppa cotta|Sottosopra|Il palazzo|L'uomo senza creanza|Lo stupore|L'ospedale|La grotta|Pulcinella|La fontana|Le gambe delle donne|La bella figliola|Il ladro|La bocca|I fiori|La tavola imbandita|Il maltempo|La chiesa|Le anime del purgatorio|La bottega|I pidocchi|I caciocavalli|La vecchia|La paura`.split('|');
