"use strict";
/* La Spesa: the products the app knows by itself, in Italian and English (French and Dutch labels come with 4.5).
   One line per product: key aisle|Italian|English|other words for it, in both languages. A * after the aisle means that most kitchens have it.
   Singular and plural are the same to local.js, so "mele" is enough for "mela". Effects and icons come by themselves from effects.js and pixels.js. */
window.LS_PRODUCTS = Object.fromEntries(`
apples produce|Mele|Apples|mele rosse, mele verdi, granny smith, golden, green apples
pears produce|Pere|Pears|pere kaiser, pere conference
bananas produce|Banane|Bananas|
oranges produce|Arance|Oranges|
mandarins produce|Mandarini|Mandarins|clementine, clementines, tangerines
lemons produce|Limoni|Lemons|
limes produce|Lime|Limes|
grapefruit produce|Pompelmo|Grapefruit|
grapes produce|Uva|Grapes|
strawberries produce|Fragole|Strawberries|
blueberries produce|Mirtilli|Blueberries|
raspberries produce|Lamponi|Raspberries|
berries produce|Frutti di bosco|Berries|mixed berries
peaches produce|Pesche|Peaches|pesche noci, nectarines, nettarine
apricots produce|Albicocche|Apricots|
plums produce|Prugne|Plums|susine
cherries produce|Ciliegie|Cherries|
figs produce|Fichi|Figs|
melon produce|Melone|Melon|
watermelon produce|Anguria|Watermelon|cocomero
pineapple produce|Ananas|Pineapple|
mango produce|Mango|Mango|
kiwi produce|Kiwi|Kiwis|
avocado produce|Avocado|Avocados|
pomegranate produce|Melagrana|Pomegranate|melograno
fruit produce|Frutta|Fruit|
tomatoes produce|Pomodori|Tomatoes|vine tomatoes, tomatoes on the vine, pomodori ramati
cherrytom produce|Pomodorini|Cherry tomatoes|datterini, ciliegini
potatoes produce|Patate|Potatoes|
sweetpot produce|Patate dolci|Sweet potatoes|batate
carrots produce|Carote|Carrots|
onions produce|Cipolle|Onions|cipolla bianca, cipolla rossa, red onions, cipolle dorate
shallots produce|Scalogni|Shallots|
garlic produce|Aglio|Garlic|
leeks produce|Porri|Leeks|
springonion produce|Cipollotti|Spring onions|scallions
celery produce|Sedano|Celery|
celeriac produce|Sedano rapa|Celeriac|
courgettes produce|Zucchine|Courgettes|zucchini
aubergines produce|Melanzane|Aubergines|eggplants
peppers produce|Peperoni|Peppers|bell peppers, peperoni rossi, red peppers
chilli produce|Peperoncini freschi|Fresh chillies|chilli, chili, chilies
cucumber produce|Cetrioli|Cucumbers|
lettuce produce|Lattuga|Lettuce|
salad produce|Insalata|Salad|insalata mista, mixed salad, insalatina
rocket produce|Rucola|Rocket|arugula
spinach produce|Spinaci|Spinach|spinacino, baby spinach
chard produce|Bietole|Chard|bieta, coste
kale produce|Cavolo riccio|Kale|boerenkool, curly kale
blackkale produce|Cavolo nero|Black kale|
cabbage produce|Cavolo|Cabbage|cavolo cappuccio, verza, savoy cabbage
sauerkraut grocery|Crauti|Sauerkraut|
sprouts produce|Cavolini di Bruxelles|Brussels sprouts|cavoletti, cavolini, sprouts
broccoli produce|Broccoli|Broccoli|
cauliflower produce|Cavolfiore|Cauliflower|
fennel produce|Finocchi|Fennel|
artichokes produce|Carciofi|Artichokes|
asparagus produce|Asparagi|Asparagus|
greenbeans produce|Fagiolini|Green beans|
chicory produce|Indivia belga|Belgian endive|chicon, witlof, indivia, endive, belga
radicchio produce|Radicchio|Radicchio|
pumpkin produce|Zucca|Pumpkin|squash, butternut
mushrooms produce|Funghi|Mushrooms|champignon, funghi champignon
porcini grocery|Funghi porcini secchi|Dried porcini mushrooms|porcini
freshporcini produce|Funghi porcini freschi|Fresh porcini mushrooms|porcini freschi, fresh porcini
radishes produce|Ravanelli|Radishes|
beetroot produce|Barbabietole|Beetroot|rape rosse
turnip produce|Rape|Turnips|
corncob produce|Pannocchie|Corn on the cob|
parsley produce|Prezzemolo|Parsley|
basil produce|Basilico|Basil|pianta di basilico
mint produce|Menta|Mint|
rosemary produce|Rosmarino|Rosemary|
sage produce|Salvia|Sage|
thyme produce|Timo|Thyme|
chives produce|Erba cipollina|Chives|
coriander produce|Coriandolo|Coriander|cilantro
ginger produce|Zenzero|Ginger|
vegetables produce|Verdure|Vegetables|verdura, veggies, ortaggi
soupveg produce|Verdure per minestrone|Soup vegetables|
bread bakery|Pane|Bread|pagnotta, loaf, pane fresco, filone
wholebread bakery|Pane integrale|Wholemeal bread|brown bread, whole wheat bread
sandwichbread bakery|Pancarrè|Sliced bread|pan carre, pane in cassetta, toast bread, pan bauletto, sandwich bread
baguette bakery|Baguette|Baguette|
rolls bakery|Panini|Bread rolls|rolls, rosette, buns, pistolets
burgerbuns bakery|Panini per hamburger|Burger buns|hamburger buns
wraps bakery|Piadine|Wraps|tortillas, tortilla
pita bakery|Pane pita|Pita bread|pita
croissants bakery|Cornetti|Croissants|brioche vuote
painchoc bakery|Pain au chocolat|Pains au chocolat|
brioche bakery|Pan brioche|Brioche|
focaccia bakery|Focaccia|Focaccia|
ryebread bakery|Pane di segale|Rye bread|roggebrood
breadcrumbs grocery|Pangrattato|Breadcrumbs|pan grattato
breadsticks grocery|Grissini|Breadsticks|
mince butcher|Carne macinata|Minced meat|macinato, mince, trita, carne trita, ground meat
mincebeef butcher|Macinato di manzo|Beef mince|ground beef, minced beef, manzo macinato
mincepork butcher|Macinato di maiale|Pork mince|minced pork, ground pork, maiale macinato
chicken butcher|Pollo|Chicken|pollo intero, whole chicken
chickenbreast butcher|Petto di pollo|Chicken breast|petti di pollo, chicken fillet, filetti di pollo
chickenthighs butcher|Cosce di pollo|Chicken thighs|sovracosce, drumsticks
turkey butcher|Tacchino|Turkey|fesa di tacchino
beef butcher|Manzo|Beef|carne di manzo
stewbeef butcher|Spezzatino di manzo|Stewing beef|spezzatino, stew meat, carne per spezzatino
steak butcher|Bistecche|Steaks|bistecca, entrecote, tagliata
veal butcher|Fettine di vitello|Veal escalopes|vitello, veal, scaloppine
vealcutlet butcher|Costolette di vitello|Veal cutlets|cotolette, cutlets
pork butcher|Maiale|Pork|lonza, arista, carne di maiale
porkbelly butcher|Pancetta di maiale fresca|Pork belly|pancetta fresca, speklap, speklappen
porkchops butcher|Braciole di maiale|Pork chops|braciole
ribs butcher|Costine di maiale|Pork ribs|costine, ribs, spare ribs
lamb butcher|Agnello|Lamb|
mincelamb butcher|Macinato di agnello|Minced lamb|carne macinata di agnello, lamb mince, ground lamb
sausages butcher|Salsicce|Sausages|salsiccia fresca
smokedsausage deli|Salsiccia affumicata|Smoked sausage|rookworst
cotechino deli|Cotechino|Cotechino|zampone
burgers butcher|Hamburger|Burgers|hamburgers
meat butcher|Carne|Meat|
meatballs butcher|Polpette|Meatballs|
ham deli|Prosciutto cotto|Cooked ham|cotto, ham
rawham deli|Prosciutto crudo|Cured ham|crudo, prosciutto, parma ham, prosciutto di parma
salami deli|Salame|Salami|
mortadella deli|Mortadella|Mortadella|
speck deli|Speck|Speck|
bresaola deli|Bresaola|Bresaola|
coppa deli|Coppa|Coppa|capocollo
pancetta deli|Pancetta|Pancetta|pancetta a cubetti
bacon deli|Bacon|Bacon|lardons, pancetta affumicata, smoked bacon, spek
lardo deli|Lardo|Cured pork fat|lardo di colonnata
guanciale deli|Guanciale|Guanciale|
wurstel deli|Würstel|Frankfurters|wurstel, hot dogs, knakworst
coldcuts deli|Salumi misti|Cold cuts|affettati, salumi
fishfillet fish|Filetti di pesce|Fish fillets|pesce, fish, filetti di platessa
salmon fish|Salmone|Salmon|filetti di salmone, salmon fillet
smokedsalmon fish|Salmone affumicato|Smoked salmon|
cod fish|Merluzzo|Cod|cabillaud
swordfish fish|Pesce spada|Swordfish|
seabass fish|Branzino|Sea bass|
seabream fish|Orata|Sea bream|
freshtuna fish|Tonno fresco|Fresh tuna|
shrimp fish|Gamberetti|Shrimps|gamberetti grigi, grey shrimps
prawns fish|Gamberi|Prawns|gamberoni, mazzancolle
mussels fish|Cozze|Mussels|moules
clams fish|Vongole|Clams|
squid fish|Calamari|Squid|
octopus fish|Polpo|Octopus|
herring fish|Aringhe|Herring|
tuna grocery|Tonno in scatola|Tinned tuna|tonno, tuna, tonno sott'olio, canned tuna
anchovies grocery|Acciughe sott'olio|Anchovies|acciughe, alici
mozzarella cheese|Mozzarella|Mozzarella|mozzarelle, mozzarella di bufala, burrata
parmesan cheese|Parmigiano Reggiano|Parmesan|parmigiano, grana, grana padano
pecorino cheese|Pecorino romano|Pecorino|
gratedcheese cheese|Formaggio grattugiato|Grated cheese|
gorgonzola cheese|Gorgonzola|Gorgonzola|
gruyere cheese|Gruyère|Gruyère|groviera
emmental cheese|Emmental|Emmental|emmenthal
cheddar cheese|Cheddar|Cheddar|
gouda cheese|Gouda|Gouda|formaggio olandese, dutch cheese
brie cheese|Brie|Brie|camembert
feta cheese|Feta|Feta|
goatcheese cheese|Formaggio di capra|Goat's cheese|caprino, goat cheese
scamorza cheese|Scamorza|Scamorza|provola
slicedcheese cheese|Formaggio a fette|Sliced cheese|sottilette, cheese slices
cheese cheese|Formaggio|Cheese|formaggi
ricotta dairy|Ricotta|Ricotta|
saltedricotta cheese|Ricotta salata|Salted ricotta|
mascarpone dairy|Mascarpone|Mascarpone|
creamcheese dairy|Formaggio spalmabile|Cream cheese|philadelphia
milk dairy|Latte|Milk|latte intero, latte parzialmente scremato, whole milk
oatmilk dairy|Latte d'avena|Oat milk|bevanda vegetale, latte vegetale
buttermilk dairy|Latticello|Buttermilk|
eggs dairy|Uova|Eggs|uova fresche
butter dairy|Burro|Butter|
cream dairy|Panna fresca|Whipping cream|panna, cream, panna da montare, fresh cream, panna liquida
cookcream dairy|Panna da cucina|Cooking cream|
sourcream dairy|Panna acida|Sour cream|creme fraiche
yogurt dairy|Yogurt|Yoghurt|yoghurt, yogurt bianco, plain yogurt
greekyogurt dairy|Yogurt greco|Greek yoghurt|greek yogurt
skyr dairy|Skyr|Skyr|yogurt proteico, high protein yogurt
kefir dairy|Kefir|Kefir|
freshpasta fresh|Pasta fresca|Fresh pasta|tagliatelle fresche, tortellini, ravioli
lasagnesheets fresh|Sfoglie per lasagne|Lasagne sheets|lasagne, lasagna
gnocchi fresh|Gnocchi di patate|Potato gnocchi|gnocchi
pizzadough fresh|Impasto per pizza|Pizza dough|pasta per pizza, pasta pizza
puffpastry fresh|Pasta sfoglia|Puff pastry|sfoglia
shortcrust fresh|Pasta frolla|Shortcrust pastry|pasta brise, brisee
tofu fresh|Tofu|Tofu|
hummus fresh|Hummus|Hummus|houmous
freshpesto fresh|Pesto fresco|Fresh pesto|
roastchicken ready|Pollo arrosto|Roast chicken|
readymeal ready|Piatto pronto|Ready meal|piatti pronti
sushi ready|Sushi|Sushi|
soup ready|Zuppa pronta|Soup|zuppa, minestra
crisps aperitif|Patatine|Crisps|chips, patatine in busta, potato chips
olives aperitif|Olive|Olives|olive verdi, green olives
blackolives aperitif|Olive nere|Black olives|olive taggiasche
crackers aperitif|Cracker|Crackers|
taralli aperitif|Taralli|Taralli|
peanuts aperitif|Arachidi|Peanuts|noccioline
pistachios aperitif|Pistacchi|Pistachios|
popcorn aperitif|Popcorn|Popcorn|
nachos aperitif|Nachos|Tortilla chips|
tacoshells grocery|Gusci per tacos|Taco shells|tacos
spaghetti grocery|Spaghetti|Spaghetti|vermicelli
bucatini grocery|Bucatini|Bucatini|
penne grocery|Penne|Penne|rigatoni, fusilli, mezze maniche
smallpasta grocery|Pasta corta piccola|Small pasta shapes|ditalini, pastina
pasta grocery|Pasta|Pasta|pasta secca, pasta corta
rice grocery|Riso|Rice|basmati, riso basmati
risottorice grocery|Riso per risotti|Risotto rice|arborio, carnaroli, riso carnaroli, riso arborio
puddingrice grocery|Riso originario|Pudding rice|
couscous grocery|Couscous|Couscous|cous cous
quinoa grocery|Quinoa|Quinoa|
polenta grocery|Farina per polenta|Polenta|polenta
noodles grocery|Noodles|Noodles|
passata grocery|Passata di pomodoro|Tomato passata|passata, tomato sauce, salsa di pomodoro, sugo di pomodoro
peeledtom grocery|Pomodori pelati|Peeled tomatoes|pelati, tinned tomatoes, canned tomatoes, polpa di pomodoro, chopped tomatoes
tompaste grocery|Concentrato di pomodoro|Tomato paste|concentrato, tomato puree
pastasauce grocery|Sugo pronto|Pasta sauce|sugo, ragu pronto
pesto grocery|Pesto|Pesto|
chickpeas grocery|Ceci|Chickpeas|
borlotti grocery|Fagioli borlotti|Borlotti beans|
beans grocery|Fagioli|Beans|cannellini, kidney beans
splitpeas grocery|Piselli secchi spezzati|Split peas|piselli secchi
lentils grocery|Lenticchie|Lentils|
corn grocery|Mais in scatola|Sweetcorn|mais, corn
stock grocery|Brodo vegetale|Vegetable stock|brodo, dado, dado vegetale, stock cubes, stock, broth
beefstock grocery|Brodo di carne|Beef stock|
chickenstock grocery|Brodo di pollo|Chicken stock|
flour grocery*|Farina|Flour|farina 00, plain flour
selfflour grocery|Farina autolievitante|Self-raising flour|
buckwheat grocery|Farina di grano saraceno|Buckwheat flour|
capers grocery|Capperi|Capers|
gherkins grocery|Cetriolini sott'aceto|Gherkins|cetriolini, pickles, sottaceti
driedtom grocery|Pomodori secchi|Sun-dried tomatoes|
walnuts grocery|Noci|Walnuts|gherigli di noci
almonds grocery|Mandorle|Almonds|
hazelnuts grocery|Nocciole|Hazelnuts|
cashews grocery|Anacardi|Cashews|
pinenuts grocery|Pinoli|Pine nuts|
raisins grocery|Uvetta|Raisins|uva passa, sultanas
dates grocery|Datteri|Dates|
seeds grocery|Semi misti|Mixed seeds|chia, semi di chia, semi di zucca, semi di girasole, sunflower seeds, pumpkin seeds
coconutmilk grocery|Latte di cocco|Coconut milk|
soysauce grocery|Salsa di soia|Soy sauce|
mayo grocery|Maionese|Mayonnaise|mayo
ketchup grocery|Ketchup|Ketchup|
mustard grocery|Senape|Mustard|mosterd
applesyrup sweet|Sciroppo di mele e pere|Apple and pear syrup|sirop de liege
coffee grocery|Caffè|Coffee|caffe macinato, ground coffee, moka
capsules grocery|Capsule di caffè|Coffee capsules|cialde, capsule, coffee pods
tea grocery|Tè|Tea|te verde, green tea, the
herbaltea grocery|Tisana|Herbal tea|camomilla, chamomile
salt spices*|Sale|Salt|sale fino, sale grosso
pepper spices*|Pepe nero|Black pepper|pepe
nutmeg spices*|Noce moscata|Nutmeg|
cinnamon spices*|Cannella|Cinnamon|
oregano spices*|Origano|Oregano|
driedchilli spices*|Peperoncino|Chilli flakes|peperoncino secco
bayleaves spices*|Alloro|Bay leaves|
cloves spices*|Chiodi di garofano|Cloves|
juniper spices|Bacche di ginepro|Juniper berries|
paprika spices*|Paprika|Paprika|
curry spices*|Curry|Curry powder|curry
saffron spices|Zafferano|Saffron|
spices spices|Spezie|Spices|
oliveoil oils*|Olio extravergine d'oliva|Extra virgin olive oil|olio, olio evo, evo, olio d'oliva, olive oil, oil
seedoil oils|Olio di semi|Sunflower oil|vegetable oil, olio di girasole
fryoil oils|Olio per friggere|Frying oil|
vinegar oils*|Aceto|Vinegar|aceto di vino, wine vinegar
balsamic oils|Aceto balsamico|Balsamic vinegar|
sugar baking*|Zucchero|Sugar|zucchero semolato
brownsugar baking|Zucchero di canna|Brown sugar|cassonade
pearlsugar baking|Granella di zucchero|Pearl sugar|
icingsugar baking|Zucchero a velo|Icing sugar|powdered sugar
bakingpowder baking|Lievito per dolci|Baking powder|
yeast baking|Lievito di birra|Yeast|lievito
vanilla baking|Estratto di vaniglia|Vanilla extract|vaniglia, vanillina, vanilla, vanilla pod, bacca di vaniglia
cocoa baking|Cacao amaro|Cocoa powder|cacao, cocoa
gelatine baking|Gelatina in fogli|Gelatine sheets|gelatina, colla di pesce, gelatine, gelatin
cornstarch baking*|Amido di mais|Cornflour|maizena, cornstarch, fecola
chocchips baking|Gocce di cioccolato|Chocolate chips|
darkchoc sweet|Cioccolato fondente|Dark chocolate|
chocolate sweet|Cioccolato|Chocolate|tavoletta di cioccolato, cioccolata, milk chocolate, cioccolato al latte
nutella sweet|Crema alle nocciole|Hazelnut spread|nutella
jam sweet|Marmellata|Jam|confettura
honey sweet|Miele|Honey|
peanutbutter sweet|Burro di arachidi|Peanut butter|
speculoos sweet|Speculoos|Speculoos|biscoff
ladyfingers sweet|Savoiardi|Ladyfingers|
biscuits sweet|Biscotti|Biscuits|cookies, frollini
rusks sweet|Fette biscottate|Rusks|
cereal sweet|Cereali|Breakfast cereal|corn flakes, cornflakes, cereal
muesli sweet|Muesli|Muesli|granola
oats sweet|Fiocchi d'avena|Rolled oats|avena, oats, porridge
waffles sweet|Waffle|Waffles|gaufres, gaufre
stroopwafels sweet|Stroopwafel|Stroopwafels|
snacks sweet|Merendine|Snack cakes|snack, snacks, merende
sweets sweet|Caramelle|Sweets|candy, candies
gum sweet|Gomme da masticare|Chewing gum|gomme, cicche
cake sweet|Torta|Cake|crostata, pie, ciambella
panettone sweet|Panettone|Panettone|pandoro
frozenpeas frozen|Piselli surgelati|Frozen peas|piselli, peas, pisellini
frozenspinach frozen|Spinaci surgelati|Frozen spinach|
frozenveg frozen|Verdure surgelate|Frozen vegetables|
frozenberries frozen|Frutti di bosco surgelati|Frozen berries|
fries frozen|Patatine fritte surgelate|Frozen fries|patatine fritte, fries, french fries, frites, patatine surgelate
frozenpizza frozen|Pizza surgelata|Frozen pizza|pizza, pizze
fishfingers frozen|Bastoncini di pesce|Fish fingers|bastoncini, sofficini
icecream frozen|Gelato|Ice cream|gelati, ghiaccioli
ice frozen|Ghiaccio|Ice cubes|cubetti di ghiaccio, ice
water drinks|Acqua naturale|Still water|acqua, water, casse d'acqua
sparkling drinks|Acqua frizzante|Sparkling water|acqua gassata, fizzy water
orangejuice drinks|Succo d'arancia|Orange juice|spremuta
applejuice drinks|Succo di mela|Apple juice|
juice drinks|Succo di frutta|Fruit juice|succo, succhi, juice
cola drinks|Coca-Cola|Cola|coca cola, coca, coke, pepsi
softdrinks drinks|Bibite|Soft drinks|bibita, fanta, lemonade, limonata, sprite
icedtea drinks|Tè freddo|Iced tea|estathe, ice tea
tonic drinks|Acqua tonica|Tonic water|tonica
redwine wine|Vino rosso|Red wine|
whitewine wine|Vino bianco|White wine|
wine wine|Vino|Wine|rosato
prosecco wine|Prosecco|Prosecco|spumante, champagne, cava
beer wine|Birra|Beer|birre
brownbeer wine|Birra scura|Brown ale|birra bruna, dark beer
aperol wine|Aperol|Aperol|campari, spritz
marsala wine|Marsala|Marsala|
toothpaste hygiene|Dentifricio|Toothpaste|
toothbrush hygiene|Spazzolino|Toothbrush|
shampoo hygiene|Shampoo|Shampoo|
conditioner hygiene|Balsamo|Conditioner|
showergel hygiene|Bagnoschiuma|Shower gel|docciaschiuma, body wash
soap hygiene|Sapone|Soap|sapone mani, hand soap
deodorant hygiene|Deodorante|Deodorant|
razors hygiene|Rasoi|Razors|lamette, schiuma da barba, shaving foam
pads hygiene|Assorbenti|Sanitary pads|tampons, tamponi
tissues hygiene|Fazzoletti|Tissues|
cotton hygiene|Cotone|Cotton pads|dischetti, cotton fioc, cotton buds
sunscreen hygiene|Crema solare|Sunscreen|
nappies hygiene|Pannolini|Nappies|diapers, pampers
wipes hygiene|Salviette umidificate|Wet wipes|salviette, wipes
toiletpaper household|Carta igienica|Toilet paper|toilet roll
kitchenroll household|Carta da cucina|Kitchen roll|scottex, paper towels, rotoloni
napkins household|Tovaglioli|Napkins|
detergent household|Detersivo per lavatrice|Laundry detergent|detersivo, detergent, washing powder
softener household|Ammorbidente|Fabric softener|
dishsoap household|Detersivo per piatti|Washing-up liquid|dish soap, sapone per piatti
dishtabs household|Pastiglie lavastoviglie|Dishwasher tablets|pastiglie per lavastoviglie, dishwasher tabs
cleaner household|Detergente multiuso|All-purpose cleaner|sgrassatore, candeggina, bleach
sponges household|Spugne|Sponges|spugnette
binbags household|Sacchi della spazzatura|Bin bags|sacchetti spazzatura, garbage bags, trash bags, sacchi spazzatura
foil household|Carta stagnola|Aluminium foil|alluminio, foil, carta alluminio
clingfilm household|Pellicola trasparente|Cling film|pellicola
bakingpaper household|Carta da forno|Baking paper|carta forno
candles household|Candele|Candles|
bulbs household|Lampadine|Light bulbs|
batteries household|Pile|Batteries|batterie
dogfood household|Cibo per cani|Dog food|crocchette, crocchette per cani
catfood household|Cibo per gatti|Cat food|
flowers household|Fiori|Flowers|
nectar drinks|Nettare di frutta|Fruit nectar|succo ace, ace
persimmons produce|Cachi|Persimmons|kaki
passionfruit produce|Frutto della passione|Passion fruit|maracuja
papaya produce|Papaya|Papaya|
coconut produce|Cocco|Coconut|noce di cocco
blackberries produce|More|Blackberries|
redcurrants produce|Ribes|Redcurrants|
rhubarb produce|Rabarbaro|Rhubarb|
lychee produce|Litchi|Lychees|
chestnuts produce|Castagne|Chestnuts|marroni
lambslettuce produce|Valeriana|Lamb's lettuce|songino, veldsla, mache
iceberg produce|Lattuga iceberg|Iceberg lettuce|iceberg
romaine produce|Lattuga romana|Romaine lettuce|lattuga romana, cos lettuce, little gem
watercress produce|Crescione|Watercress|
pakchoi produce|Pak choi|Pak choi|bok choy, cavolo cinese, chinese cabbage
redcabbage produce|Cavolo rosso|Red cabbage|cavolo viola
kohlrabi produce|Cavolo rapa|Kohlrabi|
turniptops produce|Cime di rapa|Turnip tops|friarielli, broccoli rabe
agretti produce|Agretti|Agretti|barba di frate
parsnips produce|Pastinaca|Parsnips|
jerusalem produce|Topinambur|Jerusalem artichokes|
snowpeas produce|Taccole|Mangetout|snow peas, piattoni
freshpeas produce|Piselli freschi|Fresh peas|
broadbeans produce|Fave|Broad beans|
edamame frozen|Edamame|Edamame|
dill produce|Aneto|Dill|
tarragon produce|Dragoncello|Tarragon|
marjoram produce|Maggiorana|Marjoram|
lemongrass produce|Citronella|Lemongrass|
beansprouts produce|Germogli di soia|Bean sprouts|germogli
portobello produce|Funghi portobello|Portobello mushrooms|
soffritto produce|Misto per soffritto|Diced soup vegetables|soffritto
newpotatoes produce|Patate novelle|New potatoes|
ciabatta bakery|Ciabatta|Ciabatta|
bagels bakery|Bagel|Bagels|
naan bakery|Naan|Naan bread|naan
sourdough bakery|Pane a lievitazione naturale|Sourdough bread|sourdough, pane con lievito madre
friselle bakery|Friselle|Friselle|freselle
muffins bakery|Muffin|Muffins|
donuts bakery|Ciambelle|Doughnuts|donuts, bomboloni, krapfen
pancakes bakery|Pancake|Pancakes|crepes, crespelle, pannenkoeken
turkeybreast deli|Affettato di tacchino|Sliced turkey|fesa affettata
chickencold deli|Affettato di pollo|Sliced chicken|
nduja deli|Nduja|Nduja|
chorizo deli|Chorizo|Chorizo|
pate deli|Pâté|Pâté|pate
filetamericain deli|Filet américain|Filet américain|americain, preparato di carne cruda
duck butcher|Anatra|Duck|petto d'anatra, duck breast
rabbit butcher|Coniglio|Rabbit|
liver butcher|Fegato|Liver|
ossobuco butcher|Ossobuco|Osso buco|ossibuchi
chickenwings butcher|Alette di pollo|Chicken wings|ali di pollo, alette
nuggets frozen|Bocconcini di pollo|Chicken nuggets|nuggets, crocchette di pollo
turkeyburger butcher|Hamburger di pollo|Chicken burgers|
porkfillet butcher|Filetto di maiale|Pork tenderloin|
roastbeef butcher|Roast beef|Roast beef|roastbeef, arrosto, rosbif
carpaccio butcher|Carpaccio|Carpaccio|
porchetta deli|Porchetta|Porchetta|
sole fish|Sogliola|Sole|
trout fish|Trota|Trout|
mackerel fish|Sgombro|Mackerel|
sardines fish|Sardine|Sardines|sarde
baccala fish|Baccalà|Salt cod|stoccafisso
crab fish|Granchio|Crab|polpa di granchio
surimi fish|Surimi|Surimi|crab sticks, bastoncini di granchio
cuttlefish fish|Seppie|Cuttlefish|
fishstew fish|Misto per zuppa di pesce|Seafood mix|misto mare, frutti di mare, seafood
asiago cheese|Asiago|Asiago|
taleggio cheese|Taleggio|Taleggio|
fontina cheese|Fontina|Fontina|
stracchino cheese|Stracchino|Stracchino|crescenza, squacquerone
caciocavallo cheese|Caciocavallo|Caciocavallo|
halloumi cheese|Halloumi|Halloumi|
bluecheese cheese|Formaggio erborinato|Blue cheese|roquefort
raclette cheese|Raclette|Raclette|
babybel cheese|Formaggini|Cheese portions|babybel, formaggino
cottage dairy|Fiocchi di latte|Cottage cheese|
quark dairy|Quark|Quark|platte kaas
lactosefree dairy|Latte senza lattosio|Lactose-free milk|latte zymil, latte delattosato
skimmed dairy|Latte scremato|Skimmed milk|semi skimmed milk
condensed baking|Latte condensato|Condensed milk|
sprayscream dairy|Panna spray|Spray cream|squirty cream
margarine dairy|Margarina|Margarine|
puddings dairy|Budino|Pudding|budini, panna cotta, custard, dessert, creme caramel
drinkyogurt dairy|Yogurt da bere|Drinking yoghurt|actimel, yakult
eggwhites dairy|Albumi|Egg whites|
bechamel fresh|Besciamella|Béchamel sauce|bechamel, white sauce
seitan fresh|Seitan|Seitan|
tempeh fresh|Tempeh|Tempeh|
veggieburger fresh|Burger vegetali|Veggie burgers|burger vegetariani, hamburger vegetali, vegan burgers
guacamole fresh|Guacamole|Guacamole|
tzatziki fresh|Tzatziki|Tzatziki|
gazpacho fresh|Gazpacho|Gazpacho|
arancini ready|Arancini|Arancini|suppli
olivesascolane frozen|Olive ascolane|Stuffed fried olives|
nutsmix aperitif|Frutta secca mista|Mixed nuts|frutta secca, nuts, noci miste
pretzels aperitif|Salatini|Pretzels|salatini misti
ricecakes sweet|Gallette di riso|Rice cakes|gallette
linguine grocery|Linguine|Linguine|bavette
tagliatelle grocery|Tagliatelle|Tagliatelle|fettuccine, pappardelle
orecchiette grocery|Orecchiette|Orecchiette|
farfalle grocery|Farfalle|Farfalle|
wholepasta grocery|Pasta integrale|Wholewheat pasta|
gfpasta grocery|Pasta senza glutine|Gluten-free pasta|
wholerice grocery|Riso integrale|Brown rice|
spelt grocery|Farro|Spelt|
barley grocery|Orzo|Pearl barley|orzo perlato, barley
bulgur grocery|Bulgur|Bulgur|
semolina grocery|Semola rimacinata|Semolina|semolino, semola
wholeflour grocery|Farina integrale|Wholemeal flour|
manitoba grocery|Farina manitoba|Strong bread flour|manitoba, bread flour
almondflour baking|Farina di mandorle|Ground almonds|almond flour
blackbeans grocery|Fagioli neri|Black beans|
redlentils grocery|Lenticchie rosse|Red lentils|
artichokehearts grocery|Carciofini sott'olio|Artichoke hearts|carciofini
grilledpeppers grocery|Peperoni sott'olio|Peppers in oil|
truffle grocery|Crema al tartufo|Truffle paste|tartufo, truffle, salsa tartufata
harissa grocery|Harissa|Harissa|
tabasco grocery|Salsa piccante|Hot sauce|tabasco, sriracha
bbqsauce grocery|Salsa barbecue|Barbecue sauce|salsa bbq, bbq sauce
worcester grocery|Salsa Worcester|Worcestershire sauce|worcester
currypaste grocery|Pasta di curry|Curry paste|
ricenoodles grocery|Spaghetti di riso|Rice noodles|noodles di riso
ricepaper grocery|Fogli di riso|Rice paper|carta di riso
nori grocery|Alga nori|Nori seaweed|alghe
tahini grocery|Tahina|Tahini|tahin
misopaste grocery|Miso|Miso paste|miso
fishsauce grocery|Salsa di pesce|Fish sauce|
oystersauce grocery|Salsa di ostriche|Oyster sauce|
ramen grocery|Ramen istantaneo|Instant ramen|ramen, instant noodles
peachtin grocery|Pesche sciroppate|Tinned peaches|frutta sciroppata, tinned fruit
decaf grocery|Caffè decaffeinato|Decaf coffee|decaffeinato, decaf
instantcoffee grocery|Caffè solubile|Instant coffee|nescafe, orzo solubile
coffeebeans grocery|Caffè in grani|Coffee beans|chicchi di caffe
hotchoc sweet|Cioccolata calda|Hot chocolate|cacao solubile, nesquik, ciobar
turmeric spices|Curcuma|Turmeric|
cumin spices|Cumino|Cumin|
cardamom spices|Cardamomo|Cardamom|
gingerpowder spices|Zenzero in polvere|Ground ginger|
garlicpowder spices|Aglio in polvere|Garlic powder|
smokedpaprika spices|Paprika affumicata|Smoked paprika|
italianherbs spices|Erbe aromatiche|Mixed herbs|erbe provenzali, herbes de provence, italian herbs
driedbasil spices|Basilico secco|Dried basil|
fennelseeds spices|Semi di finocchio|Fennel seeds|
sesame spices|Semi di sesamo|Sesame seeds|sesamo, sesame
poppy spices|Semi di papavero|Poppy seeds|
pinkpepper spices|Pepe rosa|Pink pepper|
sesameoil oils|Olio di sesamo|Sesame oil|
coconutoil oils|Olio di cocco|Coconut oil|
applevinegar oils|Aceto di mele|Cider vinegar|apple cider vinegar
bicarb baking|Bicarbonato|Bicarbonate of soda|baking soda, bicarbonato di sodio
fondant baking|Pasta di zucchero|Fondant icing|
sprinkles baking|Codette colorate|Sprinkles|zuccherini, codette
coconutflakes baking|Cocco grattugiato|Desiccated coconut|cocco rape
almondflakes baking|Mandorle a lamelle|Flaked almonds|
potatostarch baking|Fecola di patate|Potato starch|
psyllium baking|Psillio|Psyllium husk|psyllium
sweetener baking|Dolcificante|Sweetener|stevia, eritritolo, erythritol
maplesyrup sweet|Sciroppo d'acero|Maple syrup|
agave sweet|Sciroppo d'agave|Agave syrup|
marshmallows sweet|Marshmallow|Marshmallows|
whitechoc sweet|Cioccolato bianco|White chocolate|
cerealbars sweet|Barrette ai cereali|Cereal bars|barrette, granola bars
proteinbars sweet|Barrette proteiche|Protein bars|
whey sweet|Proteine in polvere|Protein powder|whey, proteine
wafers sweet|Wafer|Wafers|
amaretti sweet|Amaretti|Amaretti|
meringues sweet|Meringhe|Meringues|
gingerbread sweet|Pan di zenzero|Gingerbread|peperkoek
pralines sweet|Cioccolatini|Box of chocolates|praline, pralines, scatola di cioccolatini
torrone sweet|Torrone|Nougat|
colomba sweet|Colomba|Colomba cake|
frozenfish frozen|Pesce surgelato|Frozen fish|
frozenprawns frozen|Gamberi surgelati|Frozen prawns|
frozenbeans frozen|Fagiolini surgelati|Frozen green beans|
frozenmash frozen|Minestrone surgelato|Frozen soup vegetables|minestrone
frozenmango frozen|Mango surgelato|Frozen mango|
croquettes frozen|Crocchette di patate|Potato croquettes|kroketten, croquettes
sorbet frozen|Sorbetto|Sorbet|
orangesoda drinks|Aranciata|Orangeade|
chinotto drinks|Chinotto|Chinotto|
gingerale drinks|Ginger beer|Ginger beer|ginger ale
energydrink drinks|Bevanda energetica|Energy drink|red bull, monster
syrup drinks|Sciroppo|Cordial|sciroppo di menta, grenadine, syrup
coconutwater drinks|Acqua di cocco|Coconut water|
tomatojuice drinks|Succo di pomodoro|Tomato juice|
kombucha drinks|Kombucha|Kombucha|
almondmilk dairy|Latte di mandorla|Almond milk|
soymilk dairy|Latte di soia|Soy milk|
gin wine|Gin|Gin|
rum wine|Rum|Rum|
vodka wine|Vodka|Vodka|
whisky wine|Whisky|Whisky|whiskey
vermouth wine|Vermouth|Vermouth|martini
limoncello wine|Limoncello|Limoncello|
amaro wine|Amaro|Amaro|digestivo
cider wine|Sidro|Cider|
zerobeer wine|Birra analcolica|Alcohol-free beer|birra zero, non alcoholic beer
cookingwine wine|Vino da cucina|Cooking wine|
mouthwash hygiene|Collutorio|Mouthwash|
floss hygiene|Filo interdentale|Dental floss|
handcream hygiene|Crema mani|Hand cream|
bodylotion hygiene|Crema corpo|Body lotion|crema idratante, moisturiser
makeupremover hygiene|Struccante|Make-up remover|acqua micellare
plasters hygiene|Cerotti|Plasters|band aids
painkillers hygiene|Antidolorifici|Painkillers|paracetamolo, paracetamol, ibuprofene, ibuprofen, tachipirina
vitamins hygiene|Vitamine|Vitamins|integratori, supplements
babymilk hygiene|Latte in polvere per neonati|Baby formula|latte artificiale, formula milk
babyfood grocery|Omogeneizzati|Baby food|pappe
hairgel hygiene|Gel per capelli|Hair gel|lacca, hairspray
colourcatcher household|Fogli acchiappacolore|Colour catcher sheets|acchiappacolore
stainremover household|Smacchiatore|Stain remover|
glasscleaner household|Detergente vetri|Glass cleaner|
floorcleaner household|Detersivo per pavimenti|Floor cleaner|
wccleaner household|Detergente WC|Toilet cleaner|anitra wc
descaler household|Anticalcare|Limescale remover|descaler, decalcificante
dishsalt household|Sale per lavastoviglie|Dishwasher salt|
rinseaid household|Brillantante|Rinse aid|
cloths household|Panni|Cleaning cloths|panni in microfibra, strofinacci, tea towels
gloves household|Guanti di gomma|Rubber gloves|
matches household|Fiammiferi|Matches|accendino, lighter
freezerbags household|Sacchetti gelo|Freezer bags|sacchetti per alimenti
paperplates household|Piatti di carta|Paper plates|
papercups household|Bicchieri di carta|Paper cups|
dogtreats household|Snack per cani|Dog treats|biscottini per cani, dog chews
poopbags household|Sacchetti per cani|Dog poo bags|sacchetti igienici, poop bags
catlitter household|Lettiera per gatti|Cat litter|lettiera, litter
shoppingbag household|Borsa riutilizzabile|Shopping bag|borsa, shopper
`.trim().split("\n").map(l => { const [h, it, en, also] = l.split("|"), [k, a] = h.split(" "); return [k, { it, en, aisle: a.replace("*", ""), home: a.endsWith("*"), also: also ? also.split(",").map(x => x.trim()).filter(Boolean) : [] }]; }));
