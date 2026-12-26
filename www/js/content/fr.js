// Questions et mots en français. Une entrée par ligne : pour en ajouter une, ajoutez une ligne.
// Celles qui commencent par « * » ne sortent qu'avec « Questions épicées ».
import { L, P, figures, themes } from './format.js';

export const simon = 'Jacques a dit';
export const order = (real, not, x) => `${real ? 'Jacques a dit : ' : ''}${not ? 'ne touchez PAS' : 'touchez'} ${x} !`.replace(/^./, c => c.toUpperCase());
export const likely = x => `Qui est le plus susceptible ${/^[aeiouyhéêèâ]/i.test(x) ? 'd\'' : 'de '}${x} ?`;

export const PAROLE = themes(`
Dans la cuisine|passoire|rouleau à pâtisserie|râpe|cafetière|mixeur|planche|louche|ouvre-boîte
À la plage|parasol|seau|matelas gonflable|maître-nageur|glace|méduse|pédalo|rocher
À la montagne|chaussures de marche|refuge|téléphérique|gourde|marmotte|fondue|corde|luge
Métiers|plombier|notaire|boulanger|dentiste|facteur|coiffeur|astronaute|pompier
Animaux|hérisson|flamant rose|loutre|chameau|hibou|tortue|sanglier|poulpe
Au salon|télécommande|canapé|tapis|lampe|cheminée|bibliothèque|tableau|fauteuil
À l'école|tableau noir|interrogation|concierge|cartable|récréation|règle|bulletin|cantine
Au mariage|dragées|bouquet|témoin|discours|voile|valse|pièce montée|alliance
En voyage|passeport|valise|péage|carte|station-service|souvenir|porte d'embarquement|auberge
Desserts|éclair|tarte Tatin|crêpe|macaron|meringue|clafoutis|profiterole|sorbet
À l'hôpital|brancard|stéthoscope|plâtre|blouse|radiographie|pansement|ambulance|thermomètre
Sports|escrime|curling|water-polo|plongeon|rugby|cyclisme|pétanque|escalade
Dans la salle de bains|brosse à dents|peignoir|balance|sèche-cheveux|miroir|éponge|rasoir|lavabo
En ville|feu rouge|kiosque|rond-point|bouche d'égout|banc|métro|marché|fontaine
À Noël|gui|crèche|bûche|traîneau|lettre|dinde|guirlande|calendrier de l'Avent
`);
export const INDOVINA = L(`
chef d'orchestre
pêcheur
fantôme
vampire
pingouin
chef étoilé
grand-mère qui tricote
arbitre de football
magicien
kangourou
statue
sirène
pirate
apiculteur
danseuse classique
robot
cow-boy
dentiste
girafe
plongeur
funambule
chauffeur de taxi
pharaon
gladiateur
clown
influenceur
facteur
caméléon
maître-nageur
bébé
mariée
électricien
koala
skieur
serveur
chevalier
boxeur
astronaute
parachutiste
escargot
marionnette
chanteur d'opéra
moustique
touriste
Napoléon
Cléopâtre
Jeanne d'Arc
Père Noël
`);
export const VIETATE = P(`
pizza|fromage|Italie|four|tomate
parapluie|pluie|mouiller|ouvrir|manche
réveil|matin|dormir|sonner|heure
frigo|froid|cuisine|nourriture|congeler
mariage|mariée|bague|église|invités
vacances|été|plage|travail|partir
feu rouge|vert|voiture|arrêter|carrefour
glace|cornet|froid|parfum|été
barbe|homme|raser|visage|poils
avion|voler|ailes|pilote|aéroport
café|tasse|noir|bar|matin
neige|blanc|froid|hiver|bonhomme
guitare|cordes|jouer|musique|instrument
voisin|porte|maison|bruit|immeuble
mensonge|vérité|nez|dire|faux
anniversaire|bougies|gâteau|ans|fête
dentiste|dents|carie|bouche|mal
belle-mère|femme|mari|mère|famille
moustique|piquer|été|sang|insecte
miroir|reflet|regarder|verre|salle de bains
ascenseur|étage|monter|escalier|immeuble
camembert|fromage|Normandie|odeur|rond
football|ballon|but|équipe|pied
canapé|s'asseoir|salon|télévision|coussin
permis|conduire|voiture|examen|code
télécommande|télévision|chaîne|boutons|canapé
bronzage|soleil|peau|crème|plage
grand-mère|petits-enfants|vieille|mère|tricoter
mot de passe|secret|ordinateur|connexion|lettres
bâillement|fatigue|bouche|sommeil|ennui
lune|nuit|ciel|espace|pleine
voleur|voler|police|maison|prison
lave-linge|vêtements|laver|lessive|tourner
régime|manger|poids|maigrir|légumes
serrure|clé|porte|ouvrir|fermer
chatouilles|rire|pieds|toucher|doigts
embouteillage|voitures|route|heure|bloqué
baguette|pain|boulangerie|long|croûte
fantôme|drap|mort|château|peur
selfie|photo|téléphone|soi-même|perche
karaoké|chanter|micro|chansons|écran
valise|voyage|vêtements|roulettes|faire
grève|train|travail|syndicat|manifestation
`);
// Les difficiles, pour la fin du quiz.
export const DIFFICILI = P(`
Quelle lettre est le symbole chimique du tungstène ?|W|T|U|Y
Combien de touches a un piano moderne ?|88|76|92|100
Quelle est la capitale de la Nouvelle-Zélande ?|Wellington|Auckland|Christchurch|Hamilton
Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya
Qui a écrit « Cent ans de solitude » ?|Gabriel García Márquez|Mario Vargas Llosa|Jorge Luis Borges|Pablo Neruda
Quelle planète tourne presque couchée sur le côté ?|Uranus|Neptune|Saturne|Mars
En quelle année le Titanic a-t-il coulé ?|1912|1905|1918|1923
Combien font les angles intérieurs d'un pentagone additionnés ?|540°|360°|480°|720°
Quel est le plus petit nombre premier ?|2|1|3|0
Quel est le numéro atomique du carbone ?|6|12|8|4
Quel détroit sépare l'Asie de l'Amérique du Nord ?|Béring|Magellan|Gibraltar|Ormuz
Qui a composé « Les Quatre Saisons » ?|Vivaldi|Mozart|Bach|Haendel
En quelle année l'Empire romain d'Occident est-il tombé ?|476|410|395|1453
Où se trouve le plus petit os du corps humain ?|L'oreille|Le nez|La main|Le pied
Quelle est la monnaie de la Pologne ?|Le złoty|La couronne|Le forint|Le leu
Quelle est la capitale du Kazakhstan ?|Astana|Almaty|Tachkent|Bichkek
Combien de minutes environ la lumière du Soleil met-elle pour atteindre la Terre ?|8|1|24|60
Qui a peint « Guernica » ?|Picasso|Dalí|Miró|Goya
Quel est le lac le plus profond du monde ?|Le Baïkal|Le Tanganyika|Le lac Victoria|Le lac Supérieur
Combien de symphonies Beethoven a-t-il achevées ?|9|5|7|12
Quelle est la planète la plus chaude du Système solaire ?|Vénus|Mercure|Mars|Jupiter
Dans quel pays se trouve Angkor Vat ?|Le Cambodge|La Thaïlande|Le Viêt Nam|L'Indonésie
Qui a découvert la pénicilline ?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch
Quelle est la racine carrée de 169 ?|13|12|14|17
Qui a peint « La Nuit étoilée » ?|Vincent van Gogh|Claude Monet|Paul Cézanne|Paul Gauguin
Quelle mer n'a pas de côtes ?|La mer des Sargasses|La mer de Corail|La mer Caspienne|La mer Rouge
Combien de lunes a Mars ?|2|0|1|4
Quelle est la capitale du Maroc ?|Rabat|Casablanca|Marrakech|Fès
`);
export const QUIZ = P(`
Quelle est la plus grande planète du Système solaire ?|Jupiter|Saturne|Neptune|La Terre
Quel est le plus long fleuve de France ?|La Loire|La Seine|Le Rhône|La Garonne
Combien de joueurs par équipe sont sur le terrain au volley-ball ?|6|5|7|11
Quel métal a pour symbole Fe ?|Le fer|Le phosphore|Le plomb|Le fluor
Combien de pattes a une araignée ?|8|6|10|12
Quelle est la capitale de l'Australie ?|Canberra|Sydney|Melbourne|Perth
Combien de côtés a un heptagone ?|7|6|8|9
Qui a peint la Joconde ?|Léonard de Vinci|Raphaël|Botticelli|Le Caravage
En quelle année l'homme a-t-il marché sur la Lune ?|1969|1959|1972|1965
Quel est l'animal terrestre le plus rapide ?|Le guépard|Le lion|L'antilope|Le cheval
Quel est l'ingrédient principal du houmous ?|Pois chiches|Lentilles|Fèves|Aubergine
Combien de cordes a un violon ?|4|5|6|3
Quelle est la capitale du Portugal ?|Lisbonne|Porto|Madrid|Coimbra
Quel organe produit l'insuline ?|Le pancréas|Le foie|La rate|Les reins
Que mesure un anémomètre ?|Le vent|La pluie|L'humidité|La pression
Quel volcan a détruit Pompéi ?|Le Vésuve|L'Etna|Le Stromboli|Le Krakatoa
Quel gaz respirons-nous en plus grande quantité ?|L'azote|L'oxygène|Le dioxyde de carbone|L'argon
Combien d'années compte un lustre ?|5|10|20|50
Quel instrument a des touches blanches et noires ?|Le piano|La harpe|Le hautbois|Le violoncelle
Quelle est la monnaie du Japon ?|Le yen|Le won|Le yuan|Le baht
Combien d'os a environ un adulte ?|206|106|306|406
De quelle plante tire-t-on la tequila ?|L'agave|La canne à sucre|Le maïs|L'aloès
Qui a écrit « Les Misérables » ?|Victor Hugo|Émile Zola|Honoré de Balzac|Alexandre Dumas
Combien de cœurs a un poulpe ?|3|1|2|8
Quel est le chiffre romain pour 50 ?|L|C|D|X
Qu'étudie un ornithologue ?|Les oiseaux|Les insectes|Les poissons|Les roches
Sur quel continent se trouve le désert de Gobi ?|L'Asie|L'Afrique|L'Océanie|L'Amérique
Combien de secondes y a-t-il dans une heure ?|3600|360|6000|1800
Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|La Terre
Combien de degrés a un angle droit ?|90|45|180|60
En quelle année la Révolution française a-t-elle commencé ?|1789|1769|1804|1815
Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver
Combien de jours a février dans une année bissextile ?|29|28|30|27
Quel sport joue-t-on à Wimbledon ?|Le tennis|Le golf|Le cricket|Le polo
Combien de cases a un échiquier ?|64|49|81|100
Quel est le plus haut sommet des Alpes ?|Le mont Blanc|Le Cervin|Le mont Rose|L'Eiger
`);
export const VERITA = L(`
Quel est votre dernier mensonge d'aujourd'hui ?
Quel cadeau avez-vous réoffert ?
De qui, à cette table, liriez-vous les messages ?
Quelle est la chose la plus étrange que vous ayez mangée en cachette ?
Quelle chanson aimez-vous sans jamais l'avouer ?
Quelle a été votre pire honte au travail ou à l'école ?
Que cherchez-vous sur internet quand personne ne regarde ?
Qui, ici, vous a énervé le plus récemment ?
Quel message regrettez-vous d'avoir envoyé ?
Combien de temps, au maximum, êtes-vous resté sans vous laver les cheveux ?
Quel plat d'un proche faites-vous semblant d'aimer ?
Quelle est votre excuse préférée pour ne pas sortir ?
Avec qui, ici, échangeriez-vous votre vie pour une journée ?
Quel a été votre achat le plus inutile de l'année ?
Qu'est-ce qui vous fait pleurer, même si vous le niez ?
Quel secret de quelqu'un d'autre avez-vous laissé échapper ?
*Quel est le dernier profil que vous avez regardé en cachette ?
*Quel a été votre rendez-vous le plus catastrophique ?
*Avez-vous déjà répondu à un ex après minuit ? Racontez.
*Qui, ici, serait le pire colocataire, et pourquoi ?
`);
export const SFIDE = L(`
Commentez pendant 30 secondes, comme un journaliste sportif, ce que fait la personne à votre droite.
Parlez en rimes jusqu'à votre prochain tour.
Imitez un proche jusqu'à ce que quelqu'un devine qui c'est.
Persuadez la table d'acheter votre fourchette.
Chantez une berceuse inventée avec le nom de trois personnes présentes.
Faites dix squats en comptant dans une langue inventée.
Faites un discours de remerciement pour un prix absurde.
Montrez la dernière photo non gênante de votre téléphone et racontez-la comme un film.
Marchez comme un mannequin jusqu'à la porte et revenez.
Racontez votre journée uniquement avec des cris d'animaux.
Faites un compliment sincère à chaque personne de la table.
Restez immobile comme une statue 30 secondes pendant que les autres essaient de vous faire rire.
Lisez l'étiquette d'une bouteille comme un poème d'amour.
Dansez sans musique pendant 20 secondes, très sérieusement.
Présentez la météo de la cuisine.
Dessinez un objet en l'air avec le doigt : quelqu'un doit le deviner.
*Déclarez votre flamme au réfrigérateur.
*Laissez la table choisir votre photo de profil pour une heure.
*Lancez votre regard le plus séducteur à une chaise.
`);
export const PROBABILE = L(`
arriver en retard à son propre mariage
pleurer devant une publicité
devenir célèbre par accident
se perdre avec le GPS allumé
adopter sept animaux en un an
oublier l'anniversaire de son meilleur ami
manger la dernière part sans demander
survivre sur une île déserte
se disputer avec un assistant vocal
s'endormir au cinéma
répondre « vous aussi » au serveur qui dit bon appétit
dépenser tout son salaire en une soirée
devenir maire
inventer un mot et l'utiliser toute sa vie
se faire expulser d'une bibliothèque
casser son téléphone en moins d'un mois
parler aux plantes
partir vivre à l'étranger demain matin
gagner au loto et perdre le ticket
raconter trois fois la même histoire
rire au mauvais moment
se faire des amis dans une file d'attente
venir à une fête le mauvais jour
lire la fin avant le début
*écrire à un ex après deux verres
*tomber amoureux à chaque vacances
*mentir sur son âge
*se marier trois fois
`);
export const DILEMMI = P(`
Ne parler qu'en chantant|Ne marcher qu'en dansant
Toujours connaître la vérité|Ne jamais être pris en train de mentir
Vivre sans musique|Vivre sans films
Ne manger que du sucré|Ne manger que du salé
Un chat qui parle|Un chien qui cuisine
Retourner à l'école un an|Travailler de nuit un an
Avoir toujours les mains froides|Avoir toujours les pieds mouillés
Lire dans les pensées|Être invisible
Une immense maison loin de tout|Un studio en plein centre
Un été sans mer|Un hiver sans chauffage
Ne plus jamais utiliser d'émojis|Ne répondre qu'avec des émojis
Dîner avec un ancêtre|Dîner avec un arrière-petit-enfant
Perdre son téléphone|Perdre son portefeuille
Rire à un enterrement|Pleurer en réunion
Plus jamais de fromage|Plus jamais de pain
Toujours se lever à 5 heures|Toujours se coucher à 21 heures
Un an sans sucreries|Un an sans café
Voyager dans le passé|Voyager dans le futur
Un voisin qui joue de la batterie|Un voisin qui espionne
Les cheveux verts pendant un mois|Pas de sourcils pendant un mois
*Que tout le monde voie votre historique|Que tout le monde lise vos messages
*Un rendez-vous avec son chef|Un rendez-vous avec le frère de son ex
`);
export const CATEGORIE = L(`
fromages
choses qu'on trouve dans un tiroir
villes sans la lettre A
excuses pour ne pas faire de sport
animaux à cornes
choses rondes
choses qu'on perd toujours
parfums de glace
pièces d'une voiture
choses qu'on fait en pyjama
choses qui font du bruit la nuit
prénoms en G
choses qu'on dit au téléphone
outils
sortes de pain
choses froides
sports de ballon
capitales européennes
instruments de musique
choses qu'on achète sans les utiliser
mots qui finissent en « tion »
choses jaunes
choses à emporter en camping
fruits
métiers qu'on fait debout
choses qu'on trouve dans un sac à main
petits noms affectueux
`);
export const TRE = L(`
choses qui se cassent facilement
animaux qui nagent
boissons chaudes
choses qu'on fait avant de dormir
fleuves
choses à roues
cadeaux à ne jamais offrir
choses qui sentent mauvais
légumes verts
métiers avec un uniforme
choses qu'on trouve à la plage
façons de dire « non »
personnages historiques
choses molles
danses
plats qui se mangent avec les doigts
choses qu'on allume
îles
peurs courantes
choses qu'on trouve au bureau
sauces
noms de chien
fleurs
choses transparentes
choses qu'on déteste le dimanche
pays qui commencent par S
ustensiles de cuisine
`);
export const VOLUME = L(`
vous avez trouvé une araignée dans votre chaussure
votre équipe vient de marquer
vous ouvrez un cadeau affreux
vous êtes en retard pour votre avion
vous avez croqué un piment
on vous a volé votre place de parking
vous croisez votre amour de collège
vos beaux-parents arrivent sans prévenir
vous avez gagné dix euros au grattage
vous entendez un bruit à la cave
vous cherchez les lunettes qui sont sur votre tête
le serveur s'est trompé dans votre commande
un enfant vous demande « pourquoi » pour la dixième fois
vous essayez de ne pas rire à l'église
le chat a renversé le vase
il n'y a plus de café
on vous a préparé une fête surprise
`);
export const CONOSCO = P(`
Que sauverait cette personne d'un incendie ?|Son téléphone|Les photos|La nourriture|Ses vêtements
Sa réaction à une mauvaise nouvelle ?|Pleurer|Plaisanter|Se taire|S'organiser
Son dimanche idéal ?|Canapé|Balade|Long déjeuner|Ménage
Quel superpouvoir choisirait-elle ?|Voler|L'invisibilité|Arrêter le temps|Lire les pensées
Que déteste-t-elle le plus ?|Attendre|Le bruit|Le désordre|Les appels
Dans un film, ce serait...|Le héros|Le méchant|L'ami drôle|Le premier à mourir
Comment choisit-elle au restaurant ?|Comme d'habitude|Le plus bizarre|Elle copie|Le moins cher
Que fait-elle des longs messages vocaux ?|Les écoute aussitôt|Les accélère|Les ignore|Répond « ok »
En vacances, elle emporte...|Beaucoup trop|Presque rien|Une liste|Ce qu'elle trouve
Son rapport au réveil ?|Debout d'un bond|Le repousse|En met cinq|Ne l'entend pas
Avec mille euros gagnés...|Elle épargne|Elle voyage|Elle invite tout le monde|Tout part en une soirée
Son grignotage secret ?|Chocolat|Chips|Fromage|Un fruit, si si
Sa façon de conduire ?|Comme un papi|Comme un pilote|En chantant|Mieux vaut éviter
Que fait-elle en soirée ?|Danser|Manger|Discuter en cuisine|Partir tôt
Face à une araignée...|Crier|La sauver|L'éliminer|Appeler quelqu'un
Quelle saison garderait-elle pour toujours ?|Printemps|Été|Automne|Hiver
Que fait-elle quand elle a tort ?|L'admettre|Changer de sujet|Insister|« Je plaisantais »
Quel métier ferait-elle pour un jour ?|Pâtissier|Agent secret|Fermier|Animateur télé
`);
export const SCALE = P(`
Bon marché|Cher
Inutile|Indispensable
Se mange au petit-déjeuner|Se mange à minuit
Fait rire|Fait pleurer
Silencieux|Bruyant
Pour les enfants|Pour les personnes âgées
Mauvais cadeau|Cadeau parfait
Facile à faire|Impossible à faire
Surcoté|Sous-estimé
Bon pour la santé|Mauvais pour la santé
Romantique|Gênant
Ennuyeux|Palpitant
Petit|Gigantesque
Ancien|Futuriste
Se dit en public|Se dit en secret
Sale|Impeccable
Dangereux|Sûr
Froid|Brûlant
Je le ferais demain|Je ne le ferais jamais
`);
export const RARE = P(`
pétrichor|odeur de la terre quand il pleut après une période sèche
croquignolesque|bizarre et ridicule de façon amusante
procrastiner|remettre toujours les choses au lendemain
coquecigrue|baliverne, histoire absurde
callipyge|qui a de belles fesses
borborygme|gargouillement du ventre
sesquipédale|très long, en parlant d'un mot
onychophagie|habitude de se ronger les ongles
billevesée|parole vide de sens
nycthémère|durée d'un jour et d'une nuit
apotropaïque|qui sert à éloigner le mauvais sort
gougnafier|personne grossière qui travaille mal
rodomontade|vantardise ridicule
lallation|premiers sons répétés d'un bébé
saperlipopette|juron vieilli qui exprime la surprise
matutinal|qui se rapporte au matin
défenestrer|jeter par la fenêtre
`);
export const REGOLE = L(`
Le 3 et le 13 échangent leurs places.
Le 7 se dit en chuchotant.
Au lieu de 5, on dit le prénom de son voisin de droite.
Au lieu de 4, on tape une fois dans ses mains.
Le 8 se dit en se bouchant le nez.
Au lieu de 2, on se lève sans parler.
Le 9 se chante.
Au lieu de 6, on fait un cri d'animal.
Qui dit 1 doit regarder le plafond.
Avant le 10, tout le monde tape sur la table.
Interdit de dire deux nombres juste après quelqu'un qui en a dit deux.
Interdit de dire trois nombres juste après quelqu'un qui en a dit trois.
Le 12 et le 15 se disent dans une autre langue.
Qui dit 17 fait une révérence.
Interdit de montrer du doigt.
Le 20 se montre avec les doigts, sans parler.
Au lieu de 11, on dit le nom d'une ville.
`);
export const MISSIONI = L(`
Faites dire à quelqu'un le mot « absolument ».
Persuadez quelqu'un d'échanger sa place avec vous.
Faites trinquer tout le monde à quelque chose d'inventé.
Faites-vous servir à boire par trois personnes différentes.
Faites raconter à quelqu'un un souvenir d'enfance.
Donnez raison à tout le monde pendant cinq minutes.
Faites chanter au moins deux personnes ensemble.
Empruntez un objet et gardez-le une demi-heure.
Faites regarder tout le monde vers la fenêtre.
Glissez le nom d'un poisson dans trois phrases différentes.
Obtenez un compliment sur vos cheveux.
Faites dire à quelqu'un « Tu as raison ».
Faites expliquer une recette du début à la fin.
Persuadez quelqu'un de goûter un mélange étrange.
Tapez dans la main de trois personnes.
Copiez les gestes de quelqu'un pendant deux minutes.
Faites-vous raconter une blague.
Faites lever tout le monde sous un prétexte.
Utilisez le mot « bureaucratie » en parlant de nourriture.
Faites enlever ses chaussures à quelqu'un.
`);
export const OGGETTI = figures(`le poulpe|le citron|la trompette|le ballon|le piment|le canard|la chaussure|la pastèque|le scooter|le haut-de-forme|le fromage|l'escargot|le parapluie|le canapé|la tortue|le tambour|le champignon|la cloche|le coq|les ciseaux|le concombre|le ballon de baudruche|le crabe|la pendule|la pizza|le marteau|la grenouille|le dé|la carotte|le vélo|le bébé|la gondole|le chameau|la clé|l'ancre|la bougie|le violon|le sablier|le chat|la lanterne`);
export const SMORFIA = `L'Italie|La petite fille|La chatte|Le cochon|La main|Celle qui regarde par terre|Le vase d'argile|La Madone|La progéniture|Les haricots|Les souriceaux|Le soldat|Saint Antoine|L'ivrogne|Le garçon|Le derrière|Le malheur|Le sang|Le rire|La fête|La femme nue|Le fou|L'idiot|Les gardes|Noël|La petite Anne|Le pot de chambre|La poitrine|Le père des enfants|Les balles du lieutenant|Le propriétaire|L'anguille|L'âge du Christ|La tête|Le petit oiseau|Les castagnettes|Le moine|Les coups|La corde au cou|L'ennui|Le couteau|Le café|La dame au balcon|La prison|Le bon vin|L'argent|Le mort|Le mort qui parle|La viande|Le pain|Le jardin|La maman|Le vieux|Le chapeau|La musique|La chute|Le bossu|Le paquet|Les poils|La plainte|Le chasseur|L'homme assassiné|La mariée|La queue-de-pie|Les pleurs|Les deux vieilles filles|Le poulpe dans la guitare|La soupe chaude|Sens dessus dessous|Le palais|L'homme sans manières|La stupeur|L'hôpital|La grotte|Polichinelle|La fontaine|Les jambes des femmes|La belle fille|Le voleur|La bouche|Les fleurs|La table dressée|Le mauvais temps|L'église|Les âmes du purgatoire|La boutique|Les poux|Les fromages caciocavallo|La vieille|La peur`.split('|');
