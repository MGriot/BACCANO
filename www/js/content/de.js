// Fragen und Wörter auf Deutsch. Ein Eintrag pro Zeile: Für einen neuen genügt eine neue Zeile.
// Einträge mit "*" kommen nur, wenn "Pikante Fragen" eingeschaltet ist.
import { L, P, figures, themes } from './format.js';

export const simon = 'Simon sagt';
export const order = (real, not, x) => `${real ? 'Simon sagt: ' : ''}${not ? `Tippt ${x} NICHT an` : `Tippt ${x} an`}!`;
export const likely = x => `Wer würde am ehesten ${x}?`;

export const PAROLE = themes(`
In der Küche|Sieb|Nudelholz|Reibe|Kaffeemaschine|Mixer|Schneidebrett|Schöpfkelle|Dosenöffner
Am Strand|Sonnenschirm|Eimer|Luftmatratze|Rettungsschwimmer|Eis|Qualle|Tretboot|Strandkorb
In den Bergen|Wanderschuhe|Hütte|Seilbahn|Feldflasche|Murmeltier|Lawine|Gipfelkreuz|Schlitten
Berufe|Klempner|Notar|Bäcker|Zahnarzt|Briefträger|Friseur|Astronaut|Feuerwehrmann
Tiere|Igel|Flamingo|Otter|Kamel|Eule|Schildkröte|Wildschwein|Krake
Im Wohnzimmer|Fernbedienung|Sofa|Teppich|Lampe|Kamin|Bücherregal|Gemälde|Sessel
In der Schule|Tafel|Prüfung|Hausmeister|Rucksack|Pause|Lineal|Zeugnis|Mensa
Auf der Hochzeit|Brautstrauß|Reis|Trauzeuge|Trinkspruch|Schleier|Walzer|Torte|Ringe
Auf Reisen|Reisepass|Koffer|Maut|Landkarte|Raststätte|Souvenir|Flugzeug|Jugendherberge
Süßes|Apfelstrudel|Berliner|Käsekuchen|Lebkuchen|Baiser|Pfannkuchen|Pudding|Schwarzwälder Kirschtorte
Im Krankenhaus|Trage|Stethoskop|Gips|Kittel|Röntgenbild|Pflaster|Krankenwagen|Thermometer
Sport|Fechten|Curling|Wasserball|Turmspringen|Rugby|Radfahren|Boccia|Klettern
Im Bad|Zahnbürste|Bademantel|Waage|Föhn|Spiegel|Schwamm|Rasierer|Waschbecken
In der Stadt|Ampel|Kiosk|Kreisverkehr|Gullydeckel|Bank|U-Bahn|Markt|Brunnen
An Weihnachten|Mistelzweig|Krippe|Plätzchen|Schlitten|Wunschzettel|Gans|Adventskranz|Lametta
`);
export const INDOVINA = L(`
Dirigent
Fischer
Gespenst
Vampir
Pinguin
Sternekoch
strickende Oma
Fußballschiedsrichter
Zauberer
Känguru
Statue
Meerjungfrau
Pirat
Imker
Balletttänzerin
Roboter
Cowboy
Zahnarzt
Giraffe
Taucher
Seiltänzer
Taxifahrer
Pharao
Gladiator
Clown
Influencer
Briefträger
Chamäleon
Rettungsschwimmer
Baby
Braut
Elektriker
Koala
Skifahrer
Kellner
Ritter
Boxer
Astronaut
Fallschirmspringer
Schnecke
Marionette
Opernsänger
Mücke
Tourist
Albert Einstein
Kleopatra
Mozart
Weihnachtsmann
`);
export const VIETATE = P(`
Pizza|Käse|Italien|Ofen|Tomate
Regenschirm|nass|Wasser|öffnen|Griff
Wecker|Morgen|schlafen|klingeln|Uhr
Kühlschrank|kalt|Küche|Essen|einfrieren
Hochzeit|Braut|Ring|Kirche|heiraten
Urlaub|Sommer|Strand|Arbeit|reisen
Ampel|rot|grün|Auto|halten
Eis|Waffel|kalt|Kugel|Sommer
Bart|Mann|rasieren|Gesicht|Haare
Flugzeug|fliegen|Flügel|Pilot|Flughafen
Kaffee|Tasse|Milch|Morgen|Bohne
Schnee|weiß|kalt|Winter|Mann
Gitarre|Saiten|spielen|Musik|Instrument
Nachbar|Tür|Haus|laut|wohnen
Lüge|Wahrheit|Nase|sagen|falsch
Geburtstag|Kerzen|Kuchen|Jahre|Party
Zahnarzt|Zähne|bohren|Mund|Schmerzen
Schwiegermutter|Frau|Mann|Mama|Familie
Mücke|stechen|Sommer|Blut|Insekt
Spiegel|sehen|Glas|Bad|Bild
Aufzug|Stockwerk|hoch|Treppe|Gebäude
Brezel|Salz|Bayern|Teig|Bier
Fußball|Tor|Mannschaft|schießen|Spieler
Sofa|sitzen|Wohnzimmer|Fernseher|Kissen
Führerschein|Auto|Prüfung|fahren|Karte
Fernbedienung|Fernseher|Sender|Knöpfe|Sofa
Sonnenbrand|Haut|rot|Creme|Strand
Oma|Enkel|alt|Mama|stricken
Passwort|geheim|Computer|anmelden|Buchstaben
Gähnen|müde|Mund|schlafen|langweilig
Mond|Nacht|Himmel|Weltall|voll
Dieb|stehlen|Polizei|Haus|Gefängnis
Waschmaschine|Kleidung|sauber|schleudern|Pulver
Diät|essen|Gewicht|abnehmen|Gemüse
Schloss|Schlüssel|Tür|öffnen|König
kitzeln|lachen|Füße|berühren|Finger
Stau|Autos|Autobahn|stehen|warten
Spaghetti|Nudeln|lang|Italien|Soße
Gespenst|Laken|tot|Schloss|Angst
Selfie|Foto|Handy|selbst|Stange
Karaoke|singen|Mikrofon|Lieder|Bar
Koffer|Reise|Kleidung|packen|Rollen
Streik|Bahn|Arbeit|Gewerkschaft|Protest
`);
// Schwere Fragen für das Ende des Quiz.
export const DIFFICILI = P(`
Welcher Buchstabe ist das chemische Symbol für Wolfram?|W|T|U|Y
Wie viele Tasten hat ein modernes Klavier?|88|76|92|100
Wie heißt die Hauptstadt von Neuseeland?|Wellington|Auckland|Christchurch|Hamilton
Wie heißt die Hauptstadt der Türkei?|Ankara|Istanbul|Izmir|Antalya
Wer schrieb "Hundert Jahre Einsamkeit"?|Gabriel García Márquez|Mario Vargas Llosa|Jorge Luis Borges|Pablo Neruda
Welcher Planet dreht sich fast auf der Seite liegend?|Uranus|Neptun|Saturn|Mars
In welchem Jahr sank die Titanic?|1912|1905|1918|1923
Wie groß ist die Summe der Innenwinkel eines Fünfecks?|540°|360°|480°|720°
Welche ist die kleinste Primzahl?|2|1|3|0
Welche Ordnungszahl hat Kohlenstoff?|6|12|8|4
Welche Meerenge trennt Asien von Nordamerika?|Beringstraße|Magellanstraße|Straße von Gibraltar|Straße von Hormus
Wer komponierte "Die vier Jahreszeiten"?|Vivaldi|Mozart|Bach|Händel
In welchem Jahr ging das Weströmische Reich unter?|476|410|395|1453
Wo sitzt der kleinste Knochen des menschlichen Körpers?|Ohr|Nase|Hand|Fuß
Wie heißt die Währung Polens?|Złoty|Krone|Forint|Leu
Wie heißt die Hauptstadt von Kasachstan?|Astana|Almaty|Taschkent|Bischkek
Wie viele Minuten braucht das Sonnenlicht ungefähr bis zur Erde?|8|1|24|60
Wer malte "Guernica"?|Picasso|Dalí|Miró|Goya
Welcher See ist der tiefste der Welt?|Baikalsee|Tanganjikasee|Viktoriasee|Oberer See
Wie viele Sinfonien vollendete Beethoven?|9|5|7|12
Welcher Planet im Sonnensystem ist der heißeste?|Venus|Merkur|Mars|Jupiter
In welchem Land liegt Angkor Wat?|Kambodscha|Thailand|Vietnam|Indonesien
Wer entdeckte das Penizillin?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch
Was ist die Quadratwurzel aus 169?|13|12|14|17
Wer malte "Sternennacht"?|Vincent van Gogh|Claude Monet|Paul Cézanne|Paul Gauguin
Welches Meer hat keine Küste?|Sargassosee|Korallenmeer|Kaspisches Meer|Rotes Meer
Wie viele Monde hat der Mars?|2|0|1|4
Wie heißt die Hauptstadt von Marokko?|Rabat|Casablanca|Marrakesch|Fès
`);
export const QUIZ = P(`
Welcher ist der größte Planet im Sonnensystem?|Jupiter|Saturn|Neptun|Erde
In welcher Stadt steht das Brandenburger Tor?|Berlin|Hamburg|München|Dresden
Wie viele Spieler pro Team stehen beim Volleyball auf dem Feld?|6|5|7|11
Welcher Fluss fließt durch Köln?|Rhein|Donau|Elbe|Main
Welches Metall hat das Symbol Fe?|Eisen|Phosphor|Blei|Fluor
Wie viele Beine hat eine Spinne?|8|6|10|12
Wie heißt die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth
Wie viele Seiten hat ein Siebeneck?|7|6|8|9
Wer malte die Mona Lisa?|Leonardo da Vinci|Raffael|Botticelli|Caravaggio
In welchem Jahr betrat der Mensch zum ersten Mal den Mond?|1969|1959|1972|1965
Welches ist das schnellste Landtier?|Gepard|Löwe|Antilope|Pferd
Was ist die Hauptzutat von Hummus?|Kichererbsen|Linsen|Bohnen|Auberginen
Wie viele Saiten hat eine Geige?|4|5|6|3
Wie heißt die Hauptstadt von Portugal?|Lissabon|Porto|Madrid|Coimbra
Welches Organ produziert Insulin?|Bauchspeicheldrüse|Leber|Milz|Nieren
Was misst ein Anemometer?|Wind|Regen|Feuchtigkeit|Luftdruck
Welcher Vulkan zerstörte Pompeji?|Vesuv|Ätna|Stromboli|Krakatau
Welches Gas atmen wir in größter Menge ein?|Stickstoff|Sauerstoff|Kohlendioxid|Argon
Wie viele Jahre hat ein Jahrzehnt?|10|5|20|100
Welches Instrument hat schwarze und weiße Tasten?|Klavier|Harfe|Oboe|Cello
Wie heißt die Währung Japans?|Yen|Won|Yuan|Baht
Wie viele Knochen hat ein Erwachsener ungefähr?|206|106|306|406
Aus welcher Pflanze wird Tequila gemacht?|Agave|Zuckerrohr|Mais|Aloe
Wer schrieb "Faust"?|Goethe|Schiller|Kafka|Lessing
Wie viele Herzen hat ein Krake?|3|1|2|8
Welche römische Zahl steht für 50?|L|C|D|X
Was erforscht ein Ornithologe?|Vögel|Insekten|Fische|Steine
Auf welchem Kontinent liegt die Wüste Gobi?|Asien|Afrika|Australien|Amerika
Wie viele Sekunden hat eine Stunde?|3600|360|6000|1800
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde
Wie viele Grad hat ein rechter Winkel?|90|45|180|60
Wie heißt der höchste Berg Deutschlands?|Zugspitze|Watzmann|Brocken|Feldberg
Wie heißt die Hauptstadt von Kanada?|Ottawa|Toronto|Montreal|Vancouver
Wie viele Tage hat der Februar in einem Schaltjahr?|29|28|30|27
Welcher Sport wird in Wimbledon gespielt?|Tennis|Golf|Cricket|Polo
Wie viele Felder hat ein Schachbrett?|64|49|81|100
In welchem Jahr fiel die Berliner Mauer?|1989|1979|1991|1985
`);
export const VERITA = L(`
Was war deine letzte Lüge heute?
Welches Geschenk hast du weiterverschenkt?
Wessen Nachrichten an diesem Tisch würdest du gern lesen?
Was ist das Seltsamste, das du heimlich gegessen hast?
Welches Lied magst du, würdest es aber nie zugeben?
Was war dein peinlichster Moment in Schule oder Beruf?
Was suchst du im Internet, wenn niemand zusieht?
Wer hier hat dich zuletzt geärgert?
Welche Nachricht hättest du lieber nicht geschickt?
Wie lange hast du dir höchstens nicht die Haare gewaschen?
Bei welchem Gericht aus der Familie tust du nur so, als ob es schmeckt?
Was ist deine Lieblingsausrede, um nicht auszugehen?
Mit wem hier würdest du für einen Tag das Leben tauschen?
Was war dieses Jahr dein unnötigster Kauf?
Was bringt dich zum Weinen, auch wenn du es nicht zugibst?
Welches fremde Geheimnis ist dir herausgerutscht?
*Wessen Profil hast du zuletzt heimlich angeschaut?
*Was war dein schlimmstes Date?
*Hast du schon mal nach Mitternacht einem Ex geantwortet? Erzähl.
*Mit wem hier wäre eine WG am schlimmsten, und warum?
`);
export const SFIDE = L(`
Kommentiere 30 Sekunden lang wie ein Sportreporter, was die Person rechts von dir tut.
Sprich bis zu deinem nächsten Zug in Reimen.
Ahme jemanden aus der Familie nach, bis die Person erraten wird.
Überzeuge den Tisch, deine Gabel zu kaufen.
Sing ein erfundenes Schlaflied mit den Namen von drei Anwesenden.
Mach zehn Kniebeugen und zähl dabei in einer erfundenen Sprache.
Halte eine Dankesrede für einen absurden Preis.
Zeig das letzte nicht peinliche Foto auf deinem Handy und erzähl es wie einen Film.
Lauf wie auf dem Laufsteg zur Tür und zurück.
Erzähl deinen Tag nur mit Tiergeräuschen.
Mach jeder Person am Tisch ein ehrliches Kompliment.
Bleib 30 Sekunden starr wie eine Statue, während die anderen dich zum Lachen bringen wollen.
Lies das Etikett einer Flasche vor wie ein Liebesgedicht.
Tanz 20 Sekunden ohne Musik, ganz ernsthaft.
Mach eine Wettervorhersage für die Küche.
Zeichne mit dem Finger einen Gegenstand in die Luft: Jemand muss ihn erraten.
*Mach dem Kühlschrank eine Liebeserklärung.
*Lass den Tisch für eine Stunde dein Profilbild aussuchen.
*Wirf einem Stuhl deinen verführerischsten Blick zu.
`);
export const PROBABILE = L(`
zur eigenen Hochzeit zu spät kommen
bei einer Werbung weinen
aus Versehen berühmt werden
sich trotz Navi verfahren
in einem Jahr sieben Tiere adoptieren
den Geburtstag des besten Freundes vergessen
das letzte Stück essen, ohne zu fragen
auf einer einsamen Insel überleben
sich mit einem Sprachassistenten streiten
im Kino einschlafen
dem Kellner auf "Guten Appetit" mit "Gleichfalls" antworten
das ganze Gehalt an einem Abend ausgeben
Bürgermeister werden
ein Wort erfinden und es für immer benutzen
aus einer Bibliothek geworfen werden
das Handy innerhalb eines Monats kaputt machen
mit Pflanzen reden
morgen früh ins Ausland ziehen
im Lotto gewinnen und den Schein verlieren
dreimal dieselbe Geschichte erzählen
im falschen Moment lachen
in einer Warteschlange Freunde finden
am falschen Tag zu einer Party kommen
zuerst das Ende eines Buchs lesen
*nach zwei Gläsern dem Ex schreiben
*sich in jedem Urlaub verlieben
*beim Alter schummeln
*dreimal heiraten
`);
export const DILEMMI = P(`
Nur noch singend sprechen|Nur noch tanzend gehen
Immer die Wahrheit wissen|Nie beim Lügen erwischt werden
Ohne Musik leben|Ohne Filme leben
Nur noch Süßes essen|Nur noch Salziges essen
Eine Katze, die spricht|Ein Hund, der kocht
Ein Jahr zurück in die Schule|Ein Jahr nachts arbeiten
Immer kalte Hände haben|Immer nasse Füße haben
Gedanken lesen|Unsichtbar sein
Ein riesiges Haus weit draußen|Eine winzige Wohnung im Zentrum
Sommer ohne Meer|Winter ohne Heizung
Nie wieder Emojis benutzen|Nur noch mit Emojis antworten
Mit einem Vorfahren essen|Mit einem Urenkel essen
Das Handy verlieren|Den Geldbeutel verlieren
Auf einer Beerdigung lachen|In einer Besprechung weinen
Nie wieder Brot|Nie wieder Käse
Immer um 5 aufwachen|Immer um 21 Uhr ins Bett gehen
Ein Jahr ohne Süßes|Ein Jahr ohne Kaffee
In die Vergangenheit reisen|In die Zukunft reisen
Ein Nachbar, der Schlagzeug spielt|Ein Nachbar, der spioniert
Einen Monat grüne Haare|Einen Monat keine Augenbrauen
*Alle sehen deinen Suchverlauf|Alle lesen deine Chats
*Ein Date mit deinem Chef|Ein Date mit dem Bruder deines Ex
`);
export const CATEGORIE = L(`
Käsesorten
Dinge in einer Schublade
Städte ohne den Buchstaben A
Ausreden, um nicht zum Sport zu gehen
Tiere mit Hörnern
runde Dinge
Dinge, die man ständig verliert
Eissorten
Autoteile
Dinge, die man im Schlafanzug macht
Dinge, die nachts Geräusche machen
Vornamen mit G
Dinge, die man am Telefon sagt
Werkzeuge
Brotsorten
kalte Dinge
Ballsportarten
Hauptstädte in Europa
Musikinstrumente
Dinge, die man kauft und nie benutzt
Wörter, die auf "ung" enden
gelbe Dinge
Dinge fürs Camping
Obst
Berufe, die man im Stehen ausübt
Dinge in einer Handtasche
Kosenamen
`);
export const TRE = L(`
Dinge, die leicht kaputtgehen
Tiere, die schwimmen
heiße Getränke
Dinge, die man vor dem Schlafen macht
Flüsse
Dinge mit Rädern
Geschenke, die man nie machen sollte
Dinge, die stinken
grünes Gemüse
Berufe mit Uniform
Dinge am Strand
Arten, "Nein" zu sagen
historische Persönlichkeiten
weiche Dinge
Tänze
Gerichte, die man mit den Händen isst
Dinge, die man einschaltet
Inseln
häufige Ängste
Dinge in einem Büro
Soßen
Hundenamen
Blumen
durchsichtige Dinge
Dinge, die am Sonntag nerven
Länder mit S
Küchengeräte
`);
export const VOLUME = L(`
du hast eine Spinne im Schuh gefunden
deine Mannschaft hat gerade ein Tor geschossen
du packst ein schreckliches Geschenk aus
du verpasst gleich deinen Flug
du hast in eine Chili gebissen
jemand hat dir den Parkplatz weggenommen
du triffst deinen Schwarm aus der Schulzeit
die Schwiegereltern stehen unangemeldet vor der Tür
du hast zehn Euro mit einem Rubbellos gewonnen
du hörst ein Geräusch im Keller
du suchst die Brille auf deinem Kopf
der Kellner hat deine Bestellung verwechselt
ein Kind fragt dich zum zehnten Mal "Warum?"
du versuchst, in der Kirche nicht zu lachen
die Katze hat die Vase umgeworfen
der Kaffee ist alle
man hat für dich eine Überraschungsparty organisiert
`);
export const CONOSCO = P(`
Was würde die Person aus einem Feuer retten?|Das Handy|Die Fotos|Das Essen|Die Kleidung
Wie reagiert sie auf schlechte Nachrichten?|Weinen|Witze machen|Schweigen|Organisieren
Der ideale Sonntag?|Sofa|Ausflug|Langes Essen|Putzen
Welche Superkraft würde sie wählen?|Fliegen|Unsichtbarkeit|Zeit anhalten|Gedanken lesen
Was hasst sie am meisten?|Warten|Lärm|Unordnung|Telefonate
Im Film wäre sie...|Die Hauptrolle|Der Bösewicht|Der lustige Freund|Zuerst tot
Wie bestellt sie im Restaurant?|Wie immer|Das Seltsamste|Wie der Nachbar|Das Günstigste
Was macht sie mit langen Sprachnachrichten?|Sofort anhören|Schneller abspielen|Ignorieren|Mit "ok" antworten
In den Urlaub nimmt sie mit...|Viel zu viel|Fast nichts|Alles nach Liste|Was gerade da ist
Wie versteht sie sich mit dem Wecker?|Springt sofort auf|Drückt auf Schlummern|Stellt fünf|Hört ihn nicht
Bei tausend Euro Gewinn...|Sparen|Reisen|Alle einladen|An einem Abend ausgeben
Der heimliche Snack?|Schokolade|Chips|Käse|Obst, ehrlich
Wie fährt sie Auto?|Wie ein Opa|Wie ein Rennfahrer|Singend|Lieber nicht
Was macht sie auf Partys?|Tanzen|Essen|In der Küche reden|Früh gehen
Bei einer Spinne...|Schreien|Retten|Beseitigen|Jemanden rufen
Welche Jahreszeit für immer?|Frühling|Sommer|Herbst|Winter
Was macht sie, wenn sie unrecht hat?|Es zugeben|Das Thema wechseln|Darauf bestehen|"War nur Spaß"
Welchen Beruf würde sie einen Tag lang machen?|Konditor|Geheimagent|Bauer|Moderator
`);
export const SCALE = P(`
Billig|Teuer
Nutzlos|Unverzichtbar
Isst man zum Frühstück|Isst man um Mitternacht
Zum Lachen|Zum Weinen
Leise|Laut
Für Kinder|Für alte Leute
Schlechtes Geschenk|Perfektes Geschenk
Leicht zu machen|Unmöglich zu machen
Überschätzt|Unterschätzt
Gesund|Ungesund
Romantisch|Peinlich
Langweilig|Aufregend
Winzig|Riesig
Uralt|Futuristisch
Sagt man öffentlich|Sagt man heimlich
Schmutzig|Blitzblank
Gefährlich|Sicher
Kalt|Kochend heiß
Mache ich morgen|Mache ich nie
`);
export const RARE = P(`
Schabernack|übermütiger Streich
Kokolores|Unsinn, dummes Gerede
Petrichor|Geruch der Erde, wenn es nach Trockenheit regnet
Hagestolz|älterer, eingefleischter Junggeselle
Mumpitz|Unsinn, den man nicht ernst nehmen sollte
blümerant|schwindelig oder flau
Sammelsurium|buntes Durcheinander verschiedener Dinge
Prokrastination|das ständige Aufschieben von Aufgaben
Onychophagie|die Gewohnheit, an den Nägeln zu kauen
Borborygmus|Knurren im Bauch
Firlefanz|überflüssiges Zeug
Schlawiner|schlauer, pfiffiger Mensch
apotropäisch|Unheil abwehrend
Philtrum|Rinne zwischen Nase und Oberlippe
Fisimatenten|Umstände oder Ausflüchte, die man sich sparen soll
Tohuwabohu|völliges Durcheinander
Muckefuck|dünner Kaffee oder Kaffeeersatz
`);
export const REGOLE = L(`
3 und 13 tauschen die Plätze.
Die 7 wird geflüstert.
Statt 5 sagt man den Namen der Person rechts von sich.
Statt 4 klatscht man einmal.
Die 8 sagt man mit zugehaltener Nase.
Statt 2 steht man auf, ohne zu sprechen.
Die 9 wird gesungen.
Statt 6 macht man ein Tiergeräusch.
Wer 1 sagt, muss an die Decke schauen.
Vor der 10 klopfen alle auf den Tisch.
Nach zwei Zahlen darf man nicht wieder zwei sagen.
Nach drei Zahlen darf man nicht wieder drei sagen.
12 und 15 sagt man in einer anderen Sprache.
Wer 17 sagt, verbeugt sich.
Mit dem Finger zeigen ist verboten.
Die 20 zeigt man mit den Fingern, ohne zu sprechen.
Statt 11 nennt man eine Stadt.
`);
export const MISSIONI = L(`
Bring jemanden dazu, das Wort "absolut" zu sagen.
Überrede jemanden, den Platz mit dir zu tauschen.
Bring alle dazu, auf etwas Erfundenes anzustoßen.
Lass dir von drei verschiedenen Leuten einschenken.
Bring jemanden dazu, eine Geschichte aus der Kindheit zu erzählen.
Gib fünf Minuten lang allen recht.
Bring mindestens zwei Leute dazu, zusammen zu singen.
Leih dir etwas und behalte es eine halbe Stunde.
Bring alle dazu, zum Fenster zu schauen.
Bau den Namen eines Fischs in drei verschiedene Sätze ein.
Lass dir ein Kompliment für deine Haare machen.
Bring jemanden dazu, "Du hast recht" zu sagen.
Lass dir ein Rezept von Anfang bis Ende erklären.
Überrede jemanden, eine seltsame Kombination zu probieren.
Klatsch mit drei Leuten ab.
Ahme zwei Minuten lang die Gesten einer Person nach.
Lass dir einen Witz erzählen.
Bring alle mit einer Ausrede zum Aufstehen.
Benutze das Wort "Bürokratie", während du über Essen sprichst.
Bring jemanden dazu, die Schuhe auszuziehen.
`);
export const OGGETTI = figures(`den Kraken|die Zitrone|die Trompete|den Ball|die Chili|die Ente|den Schuh|die Wassermelone|den Roller|den Zylinder|den Käse|die Schnecke|den Regenschirm|das Sofa|die Schildkröte|die Trommel|den Pilz|die Glocke|den Hahn|die Schere|die Gurke|den Luftballon|die Krabbe|die Uhr|die Pizza|den Hammer|den Frosch|den Würfel|die Karotte|das Fahrrad|das Baby|die Gondel|das Kamel|den Schlüssel|den Anker|die Kerze|die Geige|die Sanduhr|die Katze|die Laterne`);
export const SMORFIA = `Italien|Das kleine Mädchen|Die Katze|Das Schwein|Die Hand|Die auf den Boden schaut|Das Tongefäß|Die Madonna|Der Nachwuchs|Die Bohnen|Die Mäuschen|Der Soldat|Der heilige Antonius|Der Betrunkene|Der Junge|Der Hintern|Das Unglück|Das Blut|Das Lachen|Das Fest|Die nackte Frau|Der Verrückte|Der Dummkopf|Die Wachen|Weihnachten|Annchen|Der Nachttopf|Der Busen|Der Vater der Kinder|Die Kugeln des Leutnants|Der Hausherr|Der Aal|Die Jahre Christi|Der Kopf|Das Vögelchen|Die Kastagnetten|Der Mönch|Die Prügel|Die Schlinge um den Hals|Die Langeweile|Das Messer|Der Kaffee|Die Frau auf dem Balkon|Das Gefängnis|Der gute Wein|Das Geld|Der Tote|Der Tote, der spricht|Das Fleisch|Das Brot|Der Garten|Die Mama|Der Alte|Der Hut|Die Musik|Der Sturz|Der Bucklige|Das Paket|Die Haare|Das Klagen|Der Jäger|Der Ermordete|Die Braut|Der Frack|Das Weinen|Die zwei alten Jungfern|Der Krake in der Gitarre|Die heiße Suppe|Drunter und drüber|Der Palast|Der Mann ohne Manieren|Das Staunen|Das Krankenhaus|Die Grotte|Pulcinella|Der Brunnen|Die Beine der Frauen|Das schöne Mädchen|Der Dieb|Der Mund|Die Blumen|Der gedeckte Tisch|Das schlechte Wetter|Die Kirche|Die Seelen im Fegefeuer|Der Laden|Die Läuse|Die Caciocavallo-Käse|Die Alte|Die Angst`.split('|');
