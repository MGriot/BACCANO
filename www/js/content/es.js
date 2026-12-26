// Preguntas y palabras en español. Una entrada por línea: para añadir una basta una línea nueva.
// Las que empiezan por "*" solo salen con "Preguntas picantes" activado.
import { L, P, figures, themes } from './format.js';

export const simon = 'Simón dice';
export const order = (real, not, x) => `${real ? 'Simón dice: ' : ''}${not ? 'NO toques' : 'toca'} ${x}!`.replace(/^./, c => c.toUpperCase()).replace(/^(Simón dice: )?(.*)$/, '$1¡$2');
export const likely = x => `¿Quién tiene más probabilidades de ${x}?`;

export const PAROLE = themes(`
En la cocina|colador|rodillo|rallador|cafetera|batidora|sartén|cucharón|abrelatas
En la playa|sombrilla|cubo|colchoneta|socorrista|helado|medusa|chiringuito|roca
En la montaña|botas|refugio|teleférico|cantimplora|cabra|cueva|mochila|trineo
Oficios|fontanero|notario|panadero|dentista|cartero|peluquero|astronauta|bombero
Animales|erizo|flamenco|nutria|camello|búho|tortuga|jabalí|pulpo
En el salón|mando a distancia|sofá|alfombra|lámpara|chimenea|librería|cuadro|sillón
En el colegio|pizarra|examen|conserje|mochila|recreo|regla|notas|comedor
En una boda|ramo|arroz|padrino|brindis|velo|vals|tarta|anillos
De viaje|pasaporte|maleta|peaje|mapa|gasolinera|recuerdo|avión|hostal
Dulces|churro|flan|turrón|magdalena|merengue|natillas|buñuelo|helado
En el hospital|camilla|estetoscopio|escayola|bata|radiografía|tirita|ambulancia|termómetro
Deportes|esgrima|curling|waterpolo|saltos|rugby|ciclismo|petanca|escalada
En el baño|cepillo de dientes|albornoz|báscula|secador|espejo|esponja|maquinilla|lavabo
En la ciudad|semáforo|quiosco|rotonda|alcantarilla|banco|metro|mercado|fuente
En Navidad|belén|villancico|zambomba|uvas|carta|roscón|cabalgata|árbol
`);
export const INDOVINA = L(`
director de orquesta
pescador
fantasma
vampiro
pingüino
cocinero famoso
abuela que hace punto
árbitro de fútbol
mago
canguro
estatua
sirena
pirata
apicultor
bailarina
robot
vaquero
dentista
jirafa
buzo
equilibrista
taxista
faraón
gladiador
payaso
influencer
cartero
camaleón
socorrista
bebé
novia
electricista
koala
esquiador
camarero
torero
boxeador
astronauta
paracaidista
caracol
marioneta
cantante de ópera
mosquito
turista
Don Quijote
Cleopatra
Cristóbal Colón
Papá Noel
`);
export const VIETATE = P(`
pizza|queso|Italia|horno|tomate
paraguas|lluvia|mojar|abrir|mango
despertador|mañana|dormir|sonar|reloj
nevera|frío|cocina|comida|congelar
boda|novia|anillo|iglesia|casarse
vacaciones|verano|playa|trabajo|viajar
semáforo|rojo|verde|coche|parar
helado|cucurucho|frío|sabor|verano
barba|hombre|afeitar|cara|pelo
avión|volar|alas|piloto|aeropuerto
café|taza|leche|bar|mañana
nieve|blanco|frío|invierno|muñeco
guitarra|cuerdas|tocar|música|flamenco
vecino|puerta|casa|escalera|edificio
mentira|verdad|nariz|decir|falso
cumpleaños|velas|tarta|años|fiesta
dentista|dientes|caries|boca|dolor
suegra|mujer|marido|madre|familia
mosquito|picar|verano|sangre|insecto
espejo|reflejo|mirar|cristal|baño
ascensor|piso|subir|escaleras|edificio
tortilla|huevo|patata|cebolla|sartén
fútbol|balón|gol|equipo|portería
sofá|sentarse|salón|televisión|cojín
siesta|dormir|tarde|sofá|comer
mando|televisión|canal|botones|sofá
bronceado|sol|piel|crema|playa
abuela|nietos|mayor|madre|cocinar
contraseña|secreto|ordenador|entrar|letras
bostezo|sueño|boca|aburrido|cansado
luna|noche|cielo|espacio|llena
ladrón|robar|policía|casa|cárcel
lavadora|ropa|limpiar|jabón|girar
dieta|comer|peso|adelgazar|verdura
cerradura|llave|puerta|abrir|cerrar
cosquillas|reír|pies|tocar|dedos
atasco|coches|tráfico|parado|hora
paella|arroz|Valencia|marisco|domingo
fantasma|sábana|muerto|miedo|castillo
selfi|foto|móvil|uno mismo|palo
karaoke|cantar|micrófono|canción|bar
maleta|viaje|ropa|ruedas|hacer
`);
// Las difíciles, para el final del quiz.
export const DIFFICILI = P(`
¿Qué letra es el símbolo químico del wolframio?|W|T|U|Y
¿Cuántas teclas tiene un piano moderno?|88|76|92|100
¿Cuál es la capital de Nueva Zelanda?|Wellington|Auckland|Christchurch|Hamilton
¿Cuál es la capital de Turquía?|Ankara|Estambul|Esmirna|Antalya
¿Quién escribió "Cien años de soledad"?|Gabriel García Márquez|Mario Vargas Llosa|Jorge Luis Borges|Pablo Neruda
¿Qué planeta gira casi tumbado de lado?|Urano|Neptuno|Saturno|Marte
¿En qué año se hundió el Titanic?|1912|1905|1918|1923
¿Cuánto suman los ángulos interiores de un pentágono?|540°|360°|480°|720°
¿Cuál es el número primo más pequeño?|2|1|3|0
¿Cuál es el número atómico del carbono?|6|12|8|4
¿Qué estrecho separa Asia de América del Norte?|Bering|Magallanes|Gibraltar|Ormuz
¿Quién compuso "Las cuatro estaciones"?|Vivaldi|Mozart|Bach|Händel
¿En qué año cayó el Imperio romano de Occidente?|476|410|395|1453
¿Dónde está el hueso más pequeño del cuerpo humano?|Oído|Nariz|Mano|Pie
¿Cuál es la moneda de Polonia?|Esloti|Corona|Forinto|Leu
¿Cuál es la capital de Kazajistán?|Astaná|Almatý|Taskent|Biskek
¿Cuántos minutos tarda más o menos la luz del Sol en llegar a la Tierra?|8|1|24|60
¿Quién pintó el "Guernica"?|Picasso|Dalí|Miró|Goya
¿Cuál es el lago más profundo del mundo?|Baikal|Tanganica|Victoria|Superior
¿Cuántas sinfonías completó Beethoven?|9|5|7|12
¿Cuál es el planeta más caliente del Sistema Solar?|Venus|Mercurio|Marte|Júpiter
¿En qué país está Angkor Wat?|Camboya|Tailandia|Vietnam|Indonesia
¿Quién descubrió la penicilina?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch
¿Cuál es la raíz cuadrada de 169?|13|12|14|17
¿Quién pintó "La noche estrellada"?|Vincent van Gogh|Claude Monet|Paul Cézanne|Paul Gauguin
¿Qué mar no tiene costas?|Mar de los Sargazos|Mar del Coral|Mar Caspio|Mar Rojo
¿Cuántas lunas tiene Marte?|2|0|1|4
¿Cuál es la capital de Marruecos?|Rabat|Casablanca|Marrakech|Fez
`);
export const QUIZ = P(`
¿Cuál es el planeta más grande del Sistema Solar?|Júpiter|Saturno|Neptuno|Tierra
¿En qué ciudad está la Sagrada Familia?|Barcelona|Madrid|Sevilla|Valencia
¿Cuántos jugadores de voleibol hay en pista por equipo?|6|5|7|11
¿Cuál es el río más largo de la península ibérica?|Tajo|Ebro|Duero|Guadalquivir
¿Qué metal tiene el símbolo Fe?|Hierro|Fósforo|Plomo|Flúor
¿Cuántas patas tiene una araña?|8|6|10|12
¿Cuál es la capital de Australia?|Canberra|Sídney|Melbourne|Perth
¿Cuántos lados tiene un heptágono?|7|6|8|9
¿Quién pintó "Las meninas"?|Velázquez|Goya|Picasso|Dalí
¿En qué año llegó el ser humano a la Luna?|1969|1959|1972|1965
¿Cuál es el animal terrestre más rápido?|Guepardo|León|Antílope|Caballo
¿Cuál es el ingrediente principal del hummus?|Garbanzos|Lentejas|Habas|Berenjena
¿Cuántas cuerdas tiene un violín?|4|5|6|3
¿Cuál es la capital de Portugal?|Lisboa|Oporto|Madrid|Coímbra
¿Qué órgano produce la insulina?|Páncreas|Hígado|Bazo|Riñones
¿Qué mide un anemómetro?|Viento|Lluvia|Humedad|Presión
¿Qué volcán destruyó Pompeya?|Vesubio|Etna|Estrómboli|Teide
¿Qué gas respiramos en mayor cantidad?|Nitrógeno|Oxígeno|Dióxido de carbono|Argón
¿Cuántos años tiene un lustro?|5|10|20|50
¿Qué instrumento tiene teclas blancas y negras?|Piano|Arpa|Oboe|Violonchelo
¿Cuál es la moneda de Japón?|Yen|Won|Yuan|Baht
¿Cuántos huesos tiene aproximadamente un adulto?|206|106|306|406
¿De qué planta se obtiene el tequila?|Agave|Caña de azúcar|Maíz|Aloe
¿Quién escribió "Don Quijote de la Mancha"?|Cervantes|Lope de Vega|Quevedo|Góngora
¿Cuántos corazones tiene un pulpo?|3|1|2|8
¿Cuál es el número romano para 50?|L|C|D|X
¿Qué estudia un ornitólogo?|Aves|Insectos|Peces|Rocas
¿En qué continente está el desierto de Gobi?|Asia|África|Oceanía|América
¿Cuántos segundos tiene una hora?|3600|360|6000|1800
¿Qué planeta está más cerca del Sol?|Mercurio|Venus|Marte|Tierra
¿Cuántos grados tiene un ángulo recto?|90|45|180|60
¿En qué ciudad está la Alhambra?|Granada|Córdoba|Sevilla|Málaga
¿Cuál es la capital de Canadá?|Ottawa|Toronto|Montreal|Vancouver
¿Cuántos días tiene febrero en un año bisiesto?|29|28|30|27
¿Qué deporte se juega en Wimbledon?|Tenis|Golf|Críquet|Polo
¿Cuántas casillas tiene un tablero de ajedrez?|64|49|81|100
`);
export const VERITA = L(`
¿Cuál es la última mentira que has dicho hoy?
¿Qué regalo has vuelto a regalar?
¿De quién de esta mesa leerías los mensajes?
¿Qué es lo más raro que has comido a escondidas?
¿Qué canción te gusta pero negarías escucharla?
¿Cuál ha sido tu peor metedura de pata?
¿Qué buscas en internet cuando nadie te ve?
¿Quién de aquí te ha hecho enfadar hace menos tiempo?
¿Qué mensaje te arrepientes de haber enviado?
¿Cuánto tiempo has pasado, como máximo, sin lavarte el pelo?
¿Qué plato de un familiar finges que te gusta?
¿Cuál es tu excusa favorita para no salir?
¿Con quién de aquí cambiarías tu vida por un día?
¿Cuál ha sido tu compra más inútil del año?
¿Qué te hace llorar aunque no lo admitas?
¿Qué secreto de otra persona se te ha escapado?
*¿De quién fue el último perfil que miraste a escondidas?
*¿Cuál ha sido tu cita más desastrosa?
*¿Has contestado a un ex después de medianoche? Cuéntalo.
*¿Quién de aquí sería el peor compañero de piso y por qué?
`);
export const SFIDE = L(`
Narra como un comentarista deportivo lo que hace la persona de tu derecha durante 30 segundos.
Habla en rima hasta tu próximo turno.
Imita a un familiar hasta que alguien adivine quién es.
Convence a la mesa de que compre tu tenedor.
Canta una nana inventada con el nombre de tres personas de aquí.
Haz diez sentadillas contando en un idioma inventado.
Da un discurso de agradecimiento por un premio absurdo.
Enseña la última foto no vergonzosa de tu móvil y cuéntala como una película.
Camina como un modelo hasta la puerta y vuelve.
Cuenta tu día usando solo ruidos de animales.
Haz un cumplido sincero a cada persona de la mesa.
Quédate como una estatua 30 segundos mientras los demás intentan hacerte reír.
Lee la etiqueta de una botella como si fuera un poema de amor.
Baila sin música 20 segundos, muy en serio.
Da el parte meteorológico de la cocina.
Dibuja un objeto en el aire con el dedo: alguien tiene que adivinarlo.
*Declara tu amor a la nevera.
*Deja que la mesa elija tu foto de perfil durante una hora.
*Lanza tu mirada más seductora a una silla.
`);
export const PROBABILE = L(`
llegar tarde a su propia boda
llorar con un anuncio
hacerse famoso por accidente
perderse con el navegador encendido
adoptar siete animales en un año
olvidar el cumpleaños de su mejor amigo
comerse el último trozo sin preguntar
sobrevivir en una isla desierta
discutir con un asistente de voz
quedarse dormido en el cine
responder "igualmente" al camarero que dice que aproveche
gastarse todo el sueldo en una noche
ser alcalde algún día
inventar una palabra y usarla siempre
acabar expulsado de una biblioteca
romper el móvil antes de un mes
hablar con las plantas
mudarse al extranjero mañana
ganar la lotería y perder el billete
contar tres veces la misma historia
reírse en el peor momento
hacer amigos en una cola
presentarse en una fiesta el día equivocado
leer primero el final
*escribir a un ex después de dos copas
*enamorarse en todas las vacaciones
*mentir sobre su edad
*casarse tres veces
`);
export const DILEMMI = P(`
Hablar solo cantando|Caminar solo bailando
Saber siempre la verdad|Que nunca te pillen mintiendo
Vivir sin música|Vivir sin películas
Comer solo dulce|Comer solo salado
Un gato que habla|Un perro que cocina
Volver al colegio un año|Trabajar de noche un año
Tener siempre las manos frías|Tener siempre los pies mojados
Leer la mente|Ser invisible
Una casa enorme lejos de todo|Un piso diminuto en el centro
Verano sin mar|Invierno sin calefacción
No volver a usar emojis|Responder solo con emojis
Cenar con un antepasado|Cenar con un bisnieto
Perder el móvil|Perder la cartera
Reírte en un funeral|Llorar en una reunión
Tortilla sin cebolla para siempre|Tortilla con cebolla para siempre
Despertarte siempre a las 5|Acostarte siempre a las 9
Un año sin dulces|Un año sin café
Viajar al pasado|Viajar al futuro
Un vecino que toca la batería|Un vecino que espía
Pelo verde durante un mes|Un mes sin cejas
*Que todos vean tu historial|Que todos lean tus chats
*Una cita con tu jefe|Una cita con el hermano de tu ex
`);
export const CATEGORIE = L(`
quesos
cosas que hay en un cajón
ciudades sin la letra A
excusas para no ir al gimnasio
animales con cuernos
cosas redondas
cosas que siempre se pierden
sabores de helado
partes del coche
cosas que se hacen en pijama
cosas que hacen ruido de noche
nombres que empiezan por G
cosas que se dicen por teléfono
herramientas
tapas
cosas frías
deportes con pelota
capitales europeas
instrumentos musicales
cosas que se compran y no se usan
palabras que terminan en "ción"
cosas amarillas
cosas para llevar de acampada
frutas
trabajos que se hacen de pie
cosas que hay en un bolso
apodos cariñosos
`);
export const TRE = L(`
cosas que se rompen fácilmente
animales que nadan
bebidas calientes
cosas que se hacen antes de dormir
ríos
cosas con ruedas
regalos que nunca hay que hacer
cosas que huelen mal
verduras verdes
trabajos con uniforme
cosas que hay en la playa
maneras de decir "no"
personajes históricos
cosas blandas
bailes
comidas que se comen con las manos
cosas que se encienden
islas
miedos comunes
cosas que hay en una oficina
salsas
nombres de perro
flores
cosas transparentes
cosas que odias del domingo
países que empiezan por S
utensilios de cocina
`);
export const VOLUME = L(`
has encontrado una araña en el zapato
tu equipo acaba de marcar
estás abriendo un regalo horrible
llegas tarde al avión
has mordido una guindilla
alguien te ha quitado el aparcamiento
te encuentras con tu amor del colegio
tus suegros llegan sin avisar
has ganado diez euros en un rasca
oyes un ruido en el sótano
buscas las gafas que llevas en la cabeza
el camarero se ha equivocado con tu pedido
un niño te pregunta "por qué" por décima vez
intentas no reírte en la iglesia
el gato ha tirado el jarrón
se ha acabado el café
te han organizado una fiesta sorpresa
`);
export const CONOSCO = P(`
¿Qué salvaría de un incendio?|El móvil|Las fotos|La comida|La ropa
¿Cómo reacciona ante una mala noticia?|Llora|Bromea|Calla|Se organiza
¿Su domingo ideal?|Sofá|Excursión|Comida larga|Limpieza
¿Qué superpoder elegiría?|Volar|Ser invisible|Parar el tiempo|Leer la mente
¿Qué odia más?|Esperar|El ruido|El desorden|Las llamadas
En una película sería...|Protagonista|Villano|Amigo gracioso|Quien muere primero
¿Cómo pide en un restaurante?|Lo de siempre|Lo más raro|Copia a otro|Lo más barato
¿Qué hace con los audios largos?|Los escucha enseguida|Los acelera|Los ignora|Responde "ok"
En vacaciones lleva...|Demasiadas cosas|Casi nada|Una lista|Lo que encuentra
¿Cómo se lleva con el despertador?|Salta de la cama|Lo pospone|Pone cinco|No lo oye
Si gana mil euros...|Los ahorra|Viaja|Invita a todos|Los gasta en una noche
¿Su capricho secreto?|Chocolate|Patatas fritas|Queso|Fruta, de verdad
¿Cómo conduce?|Como un abuelo|Como un piloto|Cantando|Mejor que no conduzca
¿Qué hace en las fiestas?|Baila|Come|Habla en la cocina|Se va pronto
Ante una araña...|Grita|La salva|La elimina|Llama a alguien
¿Qué estación elegiría para siempre?|Primavera|Verano|Otoño|Invierno
¿Qué hace cuando no tiene razón?|Lo admite|Cambia de tema|Insiste|"Era broma"
¿Qué trabajo haría por un día?|Pastelero|Agente secreto|Granjero|Presentador
`);
export const SCALE = P(`
Barato|Caro
Inútil|Imprescindible
Se come en el desayuno|Se come a medianoche
Da risa|Da pena
Silencioso|Ruidoso
De niños|De ancianos
Mal regalo|Regalo perfecto
Fácil de hacer|Imposible de hacer
Sobrevalorado|Infravalorado
Sano|Malo para la salud
Romántico|Incómodo
Aburrido|Emocionante
Pequeño|Gigantesco
Antiguo|Futurista
Se dice en público|Se dice en secreto
Sucio|Limpísimo
Peligroso|Seguro
Frío|Ardiente
Lo haría mañana|No lo haría jamás
`);
export const RARE = P(`
petricor|olor de la tierra cuando llueve tras un periodo seco
zangolotino|muchacho que quiere hacerse pasar por niño
cachivache|objeto inútil o arrinconado
sesquipedal|muy largo, dicho sobre todo de palabras o versos
gaznápiro|persona torpe y simple que se queda embobada con cualquier cosa
tiquismiquis|persona con escrúpulos ridículos por cosas sin importancia
alboroque|convite que se hace para celebrar una compraventa
cachidiablo|persona vestida de diablo en una fiesta
zascandil|persona inquieta que va de un lado a otro sin hacer nada útil
ultracrepidario|quien opina sobre temas que no conoce
nefelibata|persona soñadora que vive en las nubes
apotropaico|que sirve para alejar el mal o la mala suerte
onicofagia|costumbre de comerse las uñas
borborigmo|ruido que hacen las tripas
paniaguado|persona favorecida y protegida por otra
perillán|persona pícara y astuta
mondadientes|instrumento pequeño para limpiar los dientes
`);
export const REGOLE = L(`
El 3 y el 13 se intercambian.
El 7 se dice susurrando.
En vez del 5 se dice el nombre de la persona de tu derecha.
En vez del 4 se da una palmada.
El 8 se dice con la nariz tapada.
En vez del 2 hay que levantarse sin hablar.
El 9 se canta.
En vez del 6 se hace un ruido de animal.
Quien dice 1 tiene que mirar al techo.
Antes del 10 todos golpean la mesa.
No se pueden decir dos números justo después de que alguien diga dos.
No se pueden decir tres números justo después de que alguien diga tres.
El 12 y el 15 se dicen en otro idioma.
Quien dice 17 hace una reverencia.
Prohibido señalar con el dedo.
El 20 se enseña con los dedos, sin hablar.
En vez del 11 se dice una ciudad.
`);
export const MISSIONI = L(`
Haz que alguien diga la palabra "absolutamente".
Convence a alguien de que te cambie el sitio.
Haz que todos brinden por algo inventado.
Consigue que tres personas distintas te sirvan de beber.
Haz que alguien cuente una historia de cuando era pequeño.
Dale la razón a todos durante cinco minutos.
Haz que al menos dos personas canten juntas.
Pide prestado un objeto y quédatelo media hora.
Haz que todos miren hacia la ventana.
Mete el nombre de un pez en tres frases distintas.
Consigue que alguien elogie tu pelo.
Haz que alguien te diga "Tienes razón".
Haz que alguien explique una receta de principio a fin.
Convence a alguien de que pruebe una combinación rara de comida.
Choca los cinco con tres personas.
Imita los gestos de alguien durante dos minutos.
Haz que te cuenten un chiste.
Haz que todos se levanten con una excusa.
Usa la palabra "burocracia" hablando de comida.
Haz que alguien se quite los zapatos.
`);
export const OGGETTI = figures(`el pulpo|el limón|la trompeta|la pelota|la guindilla|el pato|el zapato|la sandía|la moto|la chistera|el queso|el caracol|el paraguas|el sofá|la tortuga|el tambor|la seta|la campana|el gallo|las tijeras|el pepino|el globo|el cangrejo|el reloj|la pizza|el martillo|la rana|el dado|la zanahoria|la bicicleta|el bebé|la góndola|el camello|la llave|el ancla|la vela|el violín|el reloj de arena|el gato|el farolillo`);
export const SMORFIA = `Italia|La niña|La gata|El cerdo|La mano|La que mira al suelo|La vasija de barro|La Virgen|La prole|Las judías|Los ratoncitos|El soldado|San Antonio|El borracho|El chico|El trasero|La desgracia|La sangre|La risa|La fiesta|La mujer desnuda|El loco|El tonto|Los guardias|Navidad|Anita|El orinal|El pecho|El padre de los niños|Las balas del teniente|El casero|La anguila|Los años de Cristo|La cabeza|El pajarito|Las castañuelas|El monje|Los palos|La soga al cuello|El aburrimiento|El cuchillo|El café|La mujer en el balcón|La cárcel|El buen vino|El dinero|El muerto|El muerto que habla|La carne|El pan|El jardín|La mamá|El viejo|El sombrero|La música|La caída|El jorobado|El paquete|Los pelos|El lamento|El cazador|El asesinado|La novia|El frac|El llanto|Las dos solteronas|El pulpo en la guitarra|La sopa caliente|Patas arriba|El palacio|El hombre sin modales|El asombro|El hospital|La gruta|Polichinela|La fuente|Las piernas de las mujeres|La chica guapa|El ladrón|La boca|Las flores|La mesa puesta|El mal tiempo|La iglesia|Las ánimas del purgatorio|La tienda|Los piojos|Los quesos caciocavallo|La vieja|El miedo`.split('|');
