// Questions and words in English. One entry per line: to add one, just add a line.
// Entries starting with "*" only appear when "Spicy questions" is on.
import { L, P, figures, themes } from './format.js';

export const simon = 'Simon says';
export const order = (real, not, x) => `${real ? 'Simon says: ' : ''}${not ? 'DON\'T touch' : 'touch'} ${x}!`.replace(/^./, c => c.toUpperCase());
export const likely = x => `Who is most likely to ${x}?`;

export const PAROLE = themes(`
In the kitchen|colander|rolling pin|grater|kettle|blender|chopping board|ladle|tin opener
At the beach|parasol|bucket|lilo|lifeguard|ice lolly|jellyfish|pedalo|rock pool
In the mountains|hiking boots|cabin|cable car|flask|marmot|avalanche|rope|sledge
Jobs|plumber|lawyer|baker|dentist|postman|hairdresser|astronaut|traffic warden
Animals|hedgehog|flamingo|otter|camel|owl|tortoise|badger|octopus
In the living room|remote control|sofa|rug|lamp|fireplace|bookcase|painting|armchair
At school|blackboard|exam|caretaker|backpack|break time|ruler|report card|canteen
At a wedding|confetti|bouquet|best man|speech|toast|veil|cake|first dance
Travelling|passport|suitcase|toll booth|map|service station|souvenir|gate|hostel
Desserts|cheesecake|trifle|apple pie|brownie|meringue|pancake|doughnut|ice cream
In hospital|stretcher|stethoscope|plaster cast|white coat|X-ray|bandage|ambulance|thermometer
Sports|fencing|curling|water polo|diving|rugby|cycling|bowls|climbing
In the bathroom|toothbrush|bathrobe|scales|hairdryer|mirror|sponge|razor|sink
In the city|traffic lights|newsstand|roundabout|manhole|bench|underground|market|fountain
At Christmas|mistletoe|cracker|mince pie|sleigh|stocking|turkey|tinsel|carol
`);

export const INDOVINA = L(`
orchestra conductor
fisherman
ghost
vampire
penguin
celebrity chef
knitting granny
football referee
magician
kangaroo
statue
mermaid
pirate
beekeeper
ballet dancer
robot
cowboy
dentist
giraffe
scuba diver
tightrope walker
taxi driver
pharaoh
gladiator
clown
influencer
postman
chameleon
lifeguard
Sherlock Holmes
baby
bride
electrician
koala
skier
barista
knight in armour
flamingo
boxer
astronaut
skydiver
police officer
snail
puppet
opera singer
chess player
mosquito
tourist
Cleopatra
Father Christmas
William Shakespeare
Leonardo da Vinci
Napoleon
Robin Hood
Dracula
`);

export const VIETATE = P(`
pizza|cheese|Italy|slice|tomato
umbrella|rain|wet|open|handle
alarm clock|morning|wake|ring|time
fridge|cold|kitchen|food|freeze
wedding|bride|ring|church|marry
holiday|summer|beach|work|travel
traffic lights|red|green|car|stop
ice cream|cone|cold|flavour|summer
beard|man|shave|face|hair
aeroplane|fly|wings|pilot|airport
coffee|cup|drink|morning|bean
snow|white|cold|winter|man
guitar|strings|play|music|instrument
neighbour|next|door|house|street
lie|truth|nose|tell|false
birthday|candles|cake|years|party
dentist|teeth|drill|mouth|pain
mother-in-law|wife|husband|mum|family
mosquito|bite|summer|blood|insect
mirror|reflection|look|glass|bathroom
lift|floor|up|stairs|building
cheddar|cheese|yellow|sandwich|England
football|ball|goal|team|kick
sofa|sit|living room|television|cushion
driving licence|car|test|drive|card
remote control|television|channel|buttons|sofa
suntan|sun|skin|cream|beach
grandmother|old|mum|knit|grandchildren
password|secret|computer|login|letters
yawn|tired|mouth|sleep|bored
moon|night|sky|full|space
thief|steal|police|rob|prison
washing machine|clothes|clean|spin|soap
diet|eat|weight|food|lose
lock|key|door|open|close
tickle|laugh|feet|touch|fingers
rush hour|traffic|cars|busy|morning
queue|line|wait|stand|British
spaghetti|pasta|long|Italian|sauce
ghost|sheet|dead|haunted|scary
selfie|photo|phone|yourself|stick
carpet|floor|rug|room|soft
karaoke|sing|microphone|songs|bar
suitcase|travel|clothes|pack|wheels
strike|work|train|union|protest
referee|whistle|card|match|rules
sandwich|bread|lunch|butter|filling
library|books|quiet|borrow|read
tea|cup|milk|biscuit|bag
zombie|dead|brain|walk|bite
`);

// Hard ones, for the end of the quiz.
export const DIFFICILI = P(`
Which letter is the chemical symbol for tungsten?|W|T|U|Y
How many keys does a modern piano have?|88|76|92|100
What is the capital of New Zealand?|Wellington|Auckland|Christchurch|Hamilton
What is the capital of Turkey?|Ankara|Istanbul|Izmir|Antalya
Who wrote "One Hundred Years of Solitude"?|Gabriel García Márquez|Mario Vargas Llosa|Jorge Luis Borges|Pablo Neruda
Which planet spins almost lying on its side?|Uranus|Neptune|Saturn|Mars
In what year did the Titanic sink?|1912|1905|1918|1923
What do the interior angles of a pentagon add up to?|540°|360°|480°|720°
What is the smallest prime number?|2|1|3|0
What is the atomic number of carbon?|6|12|8|4
Which strait separates Asia from North America?|Bering|Magellan|Gibraltar|Hormuz
Who composed "The Four Seasons"?|Vivaldi|Mozart|Bach|Handel
In what year did the Western Roman Empire fall?|476|410|395|1453
Where is the smallest bone in the human body?|Ear|Nose|Hand|Foot
What is the currency of Poland?|Złoty|Koruna|Forint|Leu
What is the capital of Kazakhstan?|Astana|Almaty|Tashkent|Bishkek
About how many minutes does sunlight take to reach Earth?|8|1|24|60
Who painted "Guernica"?|Picasso|Dalí|Miró|Goya
What is the deepest lake in the world?|Baikal|Tanganyika|Victoria|Superior
How many symphonies did Beethoven complete?|9|5|7|12
What is the hottest planet in the Solar System?|Venus|Mercury|Mars|Jupiter
In which country is Angkor Wat?|Cambodia|Thailand|Vietnam|Indonesia
Who discovered penicillin?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch
What is the square root of 169?|13|12|14|17
Who painted "The Starry Night"?|Vincent van Gogh|Claude Monet|Paul Cézanne|Paul Gauguin
Which sea has no coastline?|Sargasso Sea|Coral Sea|Caspian Sea|Red Sea
How many moons does Mars have?|2|0|1|4
What is the capital of Morocco?|Rabat|Casablanca|Marrakesh|Fez
`);
export const QUIZ = P(`
What is the largest planet in the Solar System?|Jupiter|Saturn|Neptune|Earth
Which country gave the Statue of Liberty to the USA?|France|Spain|Italy|Germany
How many players from each team are on court in volleyball?|6|5|7|11
What is the longest river in the United Kingdom?|Severn|Thames|Trent|Tay
Which metal has the chemical symbol Fe?|Iron|Phosphorus|Lead|Fluorine
How many legs does a spider have?|8|6|10|12
What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth
Which animal is a Shetland, among other things?|Pony|Goose|Trout|Spider
How many sides does a heptagon have?|7|6|8|9
Who painted the Mona Lisa?|Leonardo da Vinci|Raphael|Botticelli|Caravaggio
In what year did people first land on the Moon?|1969|1959|1972|1965
What is the fastest land animal?|Cheetah|Lion|Antelope|Horse
What is the main ingredient of hummus?|Chickpeas|Lentils|Broad beans|Aubergine
Which ocean lies between Europe and North America?|Atlantic|Pacific|Indian|Arctic
How many strings does a violin have?|4|5|6|3
What is the capital of Portugal?|Lisbon|Porto|Madrid|Coimbra
Which organ produces insulin?|Pancreas|Liver|Spleen|Kidneys
What does an anemometer measure?|Wind speed|Rainfall|Humidity|Pressure
How many minutes are there in a football match, without added time?|90|80|100|120
Which volcano destroyed Pompeii?|Vesuvius|Etna|Stromboli|Krakatoa
Which city hosted the 2012 Summer Olympics?|London|Paris|Beijing|Athens
Which gas makes up most of the air we breathe?|Nitrogen|Oxygen|Carbon dioxide|Argon
What is a baby kangaroo called?|Joey|Cub|Kit|Calf
How many years are there in a decade?|10|5|20|100
Which instrument has black and white keys?|Piano|Harp|Oboe|Cello
What is the currency of Japan?|Yen|Won|Yuan|Baht
About how many bones does an adult human have?|206|106|306|406
Which plant is tequila made from?|Agave|Sugar cane|Maize|Aloe
Which is the highest mountain in Africa?|Kilimanjaro|Mount Kenya|Toubkal|Table Mountain
Who wrote "Romeo and Juliet"?|William Shakespeare|Charles Dickens|Jane Austen|Oscar Wilde
Which river flows through Paris?|Seine|Loire|Rhine|Danube
How many hearts does an octopus have?|3|1|2|8
What is the Roman numeral for 50?|L|C|D|X
What does an ornithologist study?|Birds|Insects|Fish|Rocks
On which continent is the Gobi Desert?|Asia|Africa|Australia|South America
Which vitamin does sunlight help us make?|D|A|C|K
How many seconds are there in an hour?|3600|360|6000|1800
What is guacamole mainly made of?|Avocado|Peas|Lime|Cucumber
What is the largest island in the Mediterranean?|Sicily|Sardinia|Crete|Cyprus
Which planet is closest to the Sun?|Mercury|Venus|Mars|Earth
How many degrees are there in a right angle?|90|45|180|60
Which bird is a symbol of peace?|Dove|Swan|Eagle|Robin
What kind of animal is a beluga?|Whale|Bear|Bird|Lizard
What is the capital of Canada?|Ottawa|Toronto|Montreal|Vancouver
Which nut is used in a classic pesto?|Pine nut|Pecan|Hazelnut|Cashew
What colour are most sapphires?|Blue|Red|Green|Purple
How many days does February have in a leap year?|29|28|30|27
Which sport is played at Wimbledon?|Tennis|Golf|Cricket|Polo
Which is the smallest country in the world?|Vatican City|Monaco|San Marino|Malta
How many squares are there on a chessboard?|64|49|81|100
`);

export const VERITA = L(`
What was the last lie you told today?
Which present have you regifted?
Whose messages at this table would you most like to read?
What's the strangest thing you've eaten in secret?
Which song do you love but would deny listening to?
What was your most embarrassing moment at work or school?
What do you search for online when nobody's watching?
Who in this room annoyed you most recently?
Which habit at home are you embarrassed to admit?
Which message do you regret sending?
What's the longest you've gone without washing your hair?
Which relative's cooking do you only pretend to like?
What's your go-to excuse for not going out?
Whose life in this room would you swap with for a day?
What's the most pointless thing you bought this year?
What makes you cry, even if you won't admit it?
Whose secret have you let slip?
What's the most childish thing you still do?
*Whose profile did you last look at in secret?
*What was your most disastrous date?
*Have you ever replied to an ex after midnight? Tell us.
*Who here would be the worst flatmate, and why?
*What's the boldest thing you've done to impress someone?
*Which flaw of yours does a new partner discover first?
`);
export const SFIDE = L(`
Commentate on the person to your right like a sports reporter for 30 seconds.
Speak in rhyme until your next turn.
Impersonate a relative until someone guesses who it is.
Convince the table to buy your fork.
Sing a made-up lullaby with the names of three people here.
Do ten squats while counting in an invented language.
Give an acceptance speech for a ridiculous award.
Show the last non-embarrassing photo on your phone and describe it like a film.
Walk to the door and back like a catwalk model.
Tell us about your day using only animal noises.
Pay a sincere compliment to everyone at the table.
Stay frozen like a statue for 30 seconds while the others try to make you laugh.
Read a bottle label as if it were a love poem.
Dance without music for 20 seconds, very seriously.
Swap an item of clothing with someone until the end of the game.
Give a weather forecast for the kitchen.
Draw an object in the air with your finger: someone has to guess it.
Say the alphabet backwards from M.
*Declare your love to the fridge.
*Let the table choose your profile photo for the next hour.
*Text "We need to talk about that thing" to someone you choose, then explain the joke.
*Give a chair your most seductive look.
`);

export const PROBABILE = L(`
be late for their own wedding
cry at an advert
become famous by accident
get lost with the sat nav on
adopt seven animals in one year
forget their best friend's birthday
eat the last slice without asking
survive on a desert island
argue with a voice assistant
fall asleep at the cinema
say "you too" when the waiter says enjoy your meal
spend a whole month's pay in one night
become mayor
invent a word and use it forever
get thrown out of a library
break their phone within a month
talk to plants
move abroad tomorrow morning
win the lottery and lose the ticket
tell the same story three times
laugh at the wrong moment
make friends in a queue
turn up to a party on the wrong day
read the ending first
*text an ex after two drinks
*fall in love on every holiday
*lie about their age
*get married three times
*kiss someone to win a bet
*end up on a reality show
`);

export const DILEMMI = P(`
Only speak by singing|Only move by dancing
Always know the truth|Never be caught lying
Live without music|Live without films
Only eat sweet food|Only eat savoury food
A cat that talks|A dog that cooks
Go back to school for a year|Work nights for a year
Always have cold hands|Always have wet feet
Read minds|Be invisible
A huge house far from town|A tiny flat in the centre
Summer without the sea|Winter without heating
Never use emojis again|Reply only with emojis
Have dinner with an ancestor|Have dinner with a great-grandchild
Lose your phone|Lose your wallet
Laugh at a funeral|Cry in a meeting
Tea without milk forever|Toast without butter forever
Always wake up at 5|Always go to bed at 9
Have a lazy clone|Have a twin who's better at everything
A year without sweets|A year without coffee
Travel to the past|Travel to the future
Know how every book ends|Forget every book you've read
A neighbour who plays the drums|A neighbour who spies
Green hair for a month|No eyebrows for a month
*Everyone sees your search history|Everyone reads your chats
*Go on a date with your boss|Go on a date with your ex's sibling
*A kiss with garlic breath|A kiss with a hint of chilli
`);

export const CATEGORIE = L(`
cheeses
things you find in a drawer
cities without the letter A
excuses for skipping the gym
animals with horns
round things
things that always get lost
ice cream flavours
parts of a car
things you do in pyjamas
things that make noise at night
first names starting with G
things people say on the phone
tools
types of pasta
cold things
ball sports
things a grandad keeps in the garage
European capitals
musical instruments
things people buy and never use
words that rhyme with "day"
yellow things
things to take camping
fruit
jobs you do standing up
things you find in a handbag
sandwich fillings
affectionate nicknames
things you shouldn't say to a police officer
`);

export const TRE = L(`
things that break easily
animals that swim
hot drinks
things you do before bed
words you only use at Christmas
rivers
things with wheels
presents you should never give
things that smell bad
green vegetables
jobs with a uniform
things you find on a beach
ways to say "no"
historical figures
soft things
dances
foods you eat with your hands
things you can switch on
islands
common fears
things you count
things you find in an office
sauces
names for a dog
things children do in secret
flowers
see-through things
things you hate about Sundays
countries starting with S
kitchen utensils
`);

export const VOLUME = L(`
you've found a spider in your shoe
your team has just scored
you're opening an awful present
you're late for your flight
you've bitten into a chilli
someone has stolen your parking space
you bump into your school crush
your in-laws turn up without warning
you've won ten pounds on a scratch card
you hear a noise in the cellar
you're looking for the glasses on your head
the waiter has got your order wrong
a child asks you "why" for the tenth time
you're trying not to laugh in church
the cat has knocked over the vase
there's no coffee left
you have to move a wardrobe
they've thrown you a surprise party
`);

export const CONOSCO = P(`
What would they save from a fire?|Their phone|The photos|The food|Their clothes
How do they react to bad news?|They cry|They joke|They go quiet|They get organised
Their ideal Sunday?|The sofa|A day out|A long lunch|Cleaning
Which superpower would they choose?|Flying|Invisibility|Stopping time|Reading minds
What do they hate most?|Waiting|Noise|Mess|Phone calls
In a film they'd be...|The hero|The villain|The funny sidekick|The first to die
How do they order at a restaurant?|The usual|The strangest dish|Copy someone else|The cheapest
What do they do with long voice messages?|Listen right away|Speed them up|Ignore them|Reply "ok"
On holiday they pack...|Far too much|Almost nothing|From a list|Whatever they find
How do they get on with their alarm clock?|They jump up|They snooze it|They set five|They never hear it
If they won a thousand pounds they'd...|Save it|Travel|Treat everyone|Spend it in a night
Their secret snack?|Chocolate|Crisps|Cheese|Fruit, honestly
How do they drive?|Like a grandad|Like a racing driver|Singing|Don't let them
What do they do at parties?|Dance|Eat|Chat in the kitchen|Leave early
Faced with a spider they...|Scream|Rescue it|Get rid of it|Call someone
Which season would they pick forever?|Spring|Summer|Autumn|Winter
What do they do when they're wrong?|Admit it|Change the subject|Insist|"I was joking"
Their worst flaw, in their own opinion?|Stubbornness|Laziness|Worrying|Being touchy
How would they rate their own cooking?|Ten|Seven|Five|They order in
Which job would they do for a day?|Pastry chef|Secret agent|Farmer|TV presenter
`);

export const SCALE = P(`
Cheap|Expensive
Useless|Essential
Breakfast food|Midnight snack
Makes you laugh|Makes you cry
Quiet|Loud
For children|For old people
Awful present|Perfect present
Easy to do|Impossible to do
Overrated|Underrated
Good for you|Bad for you
Romantic|Embarrassing
Boring|Thrilling
Tiny|Gigantic
Ancient|Futuristic
You say it in public|You say it in secret
Dirty|Spotless
Dangerous|Safe
For the rich|For the poor
Cold|Boiling hot
I'd do it tomorrow|I'd never do it
`);

export const RARE = P(`
borborygmus|the rumbling noise made by an empty stomach
petrichor|the smell of earth when rain falls after a dry spell
flibbertigibbet|a silly person who talks too much
defenestration|the act of throwing someone or something out of a window
kerfuffle|a noisy fuss over something unimportant
collywobbles|a nervous feeling in the stomach
absquatulate|to leave suddenly and in secret
bumfuzzle|to confuse someone completely
gongoozler|a person who enjoys watching boats on a canal
snollygoster|a clever person without principles
taradiddle|a small lie, or pretentious nonsense
widdershins|in the direction opposite to the clock
cattywampus|not lined up properly, askew
philtrum|the groove between the nose and the upper lip
tittle|the small dot over the letters i and j
lollygag|to waste time doing nothing useful
sesquipedalian|using or made of very long words
crapulous|feeling ill from too much food or drink
ultracrepidarian|someone who gives opinions on things they know nothing about
mumpsimus|a person who sticks to a mistake even after being corrected
nudiustertian|relating to the day before yesterday
interrobang|a punctuation mark that combines a question and an exclamation
`);

export const REGOLE = L(`
3 and 13 swap places.
Say 7 in a whisper.
Instead of 5, say the name of the person on your right.
Instead of 4, clap once.
Say 8 while holding your nose.
Instead of 2, stand up without speaking.
Sing number 9.
Instead of 6, make an animal noise.
Whoever says 1 must look at the ceiling.
Before 10, everyone thumps the table.
You can't say two numbers right after someone said two.
You can't say three numbers right after someone said three.
Say 12 and 15 in another language.
Whoever says 17 takes a bow.
No pointing.
No laughing while you say a number.
Show 20 with your fingers, without speaking.
Instead of 11, name a city.
`);

export const MISSIONI = L(`
Get someone to say the word "absolutely".
Convince someone to swap seats with you.
Get everyone to toast something you made up.
Have three different people pour you a drink.
Get someone to tell a story from when they were little.
Agree with everyone for five minutes straight.
Get at least two people to sing together.
Borrow an object and keep it for half an hour.
Get everyone to look at the window.
Slip the name of a fish into three different sentences.
Get someone to compliment your hair.
Get someone to say "You're right".
Move an object on the table every time someone laughs, five times.
Get someone to explain a recipe from start to finish.
Convince someone to try a strange food combination.
Call someone by the wrong name until they correct you twice.
Get high fives from three people.
Get two people to talk about the weather for at least a minute.
Copy someone's gestures for two minutes.
Get someone to tell you a joke.
Get everyone to stand up with an excuse.
Use the word "bureaucracy" while talking about food.
Get someone to guess your age in an old photo.
Get someone to take off their shoes.
`);

export const OGGETTI = figures(`the octopus|the lemon|the trumpet|the ball|the chilli|the duck|the shoe|the watermelon|the scooter|the top hat|the cheese|the snail|the umbrella|the sofa|the turtle|the drum|the mushroom|the bell|the rooster|the scissors|the cucumber|the balloon|the crab|the clock|the pizza|the hammer|the frog|the dice|the carrot|the bicycle|the baby|the gondola|the camel|the key|the anchor|the candle|the violin|the hourglass|the cat|the lantern`);

export const SMORFIA = `Italy|The little girl|The cat|The pig|The hand|The one that looks at the ground|The clay pot|The Madonna|The offspring|The beans|The little mice|The soldier|Saint Anthony|The drunkard|The boy|The backside|Misfortune|Blood|Laughter|The party|The naked woman|The madman|The fool|The guards|Christmas|Little Anna|The chamber pot|The bosom|The father of the children|The lieutenant's bullets|The landlord|The eel|The years of Christ|The head|The little bird|The castanets|The monk|The beating|The noose|Boredom|The knife|Coffee|The lady on the balcony|The prison|Good wine|Money|The dead man|The dead man who speaks|Meat|Bread|The garden|Mum|The old man|The hat|Music|The fall|The hunchback|The parcel|Hairs|The lament|The hunter|The murdered man|The bride|The tailcoat|Weeping|The two spinsters|The octopus in the guitar|The hot soup|Upside down|The palace|The man without manners|Amazement|The hospital|The cave|Punch|The fountain|The ladies' legs|The pretty girl|The thief|The mouth|Flowers|The laid table|Bad weather|The church|The souls in purgatory|The shop|Lice|The caciocavallo cheeses|The old woman|Fear`.split('|');
