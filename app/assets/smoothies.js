
/* form: how it falls into the blender: liquid | creamy | chunk | leaf | powder | paste | frozen | ice
   buy:  how the shop sells it: { pack, u, label } packs of that size · { jar } one jar covers it · { bunch } so many units per bunch · nothing = by piece or gram
   home: true = never on the shopping list. g: grams per spoon, for spoon amounts. */
window.LS_SMOO_PRODUCTS = {
  milk:      { fr:"Lait entier", nl:"Volle melk", it:"Latte intero", en:"Whole milk", aisle:"dairy", fx:"milk", form:"liquid", buy:{ pack:1000, u:"ml", label:"1 l" } },
  water:     { fr:"Eau froide", nl:"Koud water", it:"Acqua fredda", en:"Cold water", form:"liquid", icon:"water", color:"#cfeaf5", home:true },
  skyr:      { fr:"Skyr nature", nl:"Skyr natuur", it:"Skyr bianco (yogurt proteico)", en:"Plain skyr (high-protein yogurt)", aisle:"dairy", fx:"yogurt", form:"creamy", buy:{ pack:450, u:"g", label:"450 g" } },
  carrot:    { fr:"Carottes", nl:"Wortelen", it:"Carote", en:"Carrots", aisle:"produce", fx:"carrot", form:"chunk", same:true },
  walnut:    { fr:"Cerneaux de noix", nl:"Walnoten (gepeld)", it:"Gherigli di noci", en:"Walnut halves", aisle:"grocery", fx:"nuts", form:"chunk" },
  oats:      { fr:"Flocons d'avoine", nl:"Havermout", it:"Fiocchi d'avena", en:"Rolled oats", aisle:"sweet", fx:"oats", form:"powder", g:{ tsp:2, tbsp:6 }, buy:{ jar:true }, pantry:true },
  cinnamon:  { fr:"Cannelle moulue", nl:"Gemalen kaneel", it:"Cannella in polvere", en:"Ground cinnamon", aisle:"spices", fx:"cinnamon", form:"powder", buy:{ jar:true }, g:{ tsp:2.6 }, pantry:true, same:true },
  banana:    { fr:"Bananes", nl:"Bananen", it:"Banane", en:"Bananas", aisle:"produce", fx:"banana", form:"frozen", tip:"freeze", same:true },
  blueberry: { fr:"Myrtilles surgelées", nl:"Diepvries blauwe bessen", it:"Mirtilli surgelati", en:"Frozen blueberries", aisle:"frozen", fx:"berries", form:"frozen" },
  strawberry:{ fr:"Fraises surgelées", nl:"Diepvriesaardbeien", it:"Fragole surgelate", en:"Frozen strawberries", aisle:"frozen", fx:"berries", form:"frozen", color:"#e8586a" },
  peanut:    { fr:"Beurre de cacahuète", nl:"Pindakaas", it:"Burro di arachidi", en:"Peanut butter", aisle:"sweet", fx:"peanut", form:"paste", g:{ tbsp:16 }, buy:{ jar:true }, pantry:true, same:true },
  honey:     { fr:"Miel", nl:"Honing", it:"Miele", en:"Honey", aisle:"sweet", fx:"honey", form:"paste", g:{ tsp:7, tbsp:20 }, buy:{ jar:true }, pantry:true, same:true },
  apple:     { fr:"Pommes Granny Smith", nl:"Granny Smith-appels", it:"Mele verdi Granny Smith", en:"Granny Smith apples", aisle:"produce", fx:"apple", form:"chunk" },
  applesweet:{ fr:"Pommes douces (Jonagold ou Gala)", nl:"Zoete appels (Jonagold of Gala)", it:"Mele dolci (Jonagold o Gala)", en:"Sweet apples (Jonagold or Gala)", aisle:"produce", fx:"apple", color:"#f3e3a8", form:"chunk" },
  spinach:   { fr:"Jeunes pousses d'épinards", nl:"Babyspinazie", it:"Spinacino", en:"Baby spinach", aisle:"produce", fx:"leafy", form:"leaf", tip:"freezeHalf" },
  celery:    { fr:"Céleri branche", nl:"Selder", it:"Sedano", en:"Celery", aisle:"produce", fx:"celery", form:"chunk", buy:{ bunch:8 }, same:true },
  lemon:     { fr:"Citron", nl:"Citroen", it:"Limone", en:"Lemon", aisle:"produce", fx:"citrus", icon:"lemon", form:"liquid" },
  lime:      { fr:"Citron vert", nl:"Limoen", it:"Lime", en:"Lime", aisle:"produce", fx:"citrus", icon:"lime", color:"#c6e88a", form:"liquid" },
  orange:    { fr:"Oranges", nl:"Sinaasappelen", it:"Arance", en:"Oranges", aisle:"produce", fx:"citrus", icon:"orange", color:"#f8a63c", form:"chunk" },
  basil:     { fr:"Basilic frais", nl:"Verse basilicum", it:"Basilico fresco", en:"Fresh basil", aisle:"produce", fx:"basil", form:"leaf", buy:{ bunch:40 } },
  fizz:      { fr:"Eau pétillante", nl:"Bruiswater", it:"Acqua frizzante", en:"Sparkling water", aisle:"drinks", icon:"fizz", color:"#dff3fa", form:"liquid", buy:{ pack:1000, u:"ml", label:"1 l" } },
  whey:      { fr:"Whey au chocolat", nl:"Chocoladewhey", it:"Whey al cioccolato", en:"Chocolate whey", fx:"protein", icon:"whey", color:"#9a6a48", form:"powder", home:true },
  granola:   { fr:"Granola nature", nl:"Granola", it:"Granola", en:"Plain granola", aisle:"sweet", fx:"granola", form:"chunk", g:{ tbsp:5 }, buy:{ pkt:true } },
  cornflakes:{ fr:"Corn flakes", nl:"Cornflakes", it:"Corn flakes", en:"Corn flakes", aisle:"sweet", fx:"cereal", form:"chunk", buy:{ pkt:true } },
  cocoa:     { fr:"Cacao en poudre non sucré", nl:"Cacaopoeder (ongezoet)", it:"Cacao amaro", en:"Unsweetened cocoa powder", aisle:"baking", fx:"cocoa", form:"powder", g:{ tbsp:7 }, buy:{ jar:true }, pantry:true },
  coffee:    { fr:"Café soluble", nl:"Oploskoffie", it:"Caffè solubile", en:"Instant coffee", aisle:"grocery", fx:"coffee", form:"powder", g:{ tsp:2 }, buy:{ jar:true }, pantry:true },
  wheyv:     { fr:"Whey à la vanille", nl:"Vanillewhey", it:"Whey alla vaniglia", en:"Vanilla whey", fx:"protein", icon:"wheyv", color:"#f7e6b5", form:"powder", home:true },
  mango:     { fr:"Mangue surgelée", nl:"Diepvriesmango", it:"Mango surgelato", en:"Frozen mango", aisle:"frozen", fx:"mango", form:"frozen" },
  vanilla:   { fr:"Extrait de vanille", nl:"Vanille-extract", it:"Estratto di vaniglia", en:"Vanilla extract", aisle:"baking", fx:"vanilla", color:"#8a5a34", form:"paste", buy:{ jar:true }, pantry:true },
  brew:      { fr:"Café froid", nl:"Koude koffie", it:"Caffè freddo", en:"Cold coffee", aisle:"grocery", fx:"coffee", icon:"cup", form:"liquid", buy:{ cup:120 }, pantry:true, tip:"brew" },
  dates:     { fr:"Dattes dénoyautées", nl:"Ontpitte dadels", it:"Datteri denocciolati", en:"Pitted dates", aisle:"grocery", fx:"dates", form:"chunk" },
  melon:     { fr:"Melon", nl:"Meloen", it:"Melone", en:"Melon (galia or cantaloupe)", aisle:"produce", fx:"melon", form:"chunk", same:true },
  cucumber:  { fr:"Mini-concombre", nl:"Minikomkommer", it:"Cetriolino fresco", en:"Mini cucumber", aisle:"produce", fx:"cucumber", form:"chunk", same:true },
  mint:      { fr:"Menthe fraîche", nl:"Verse munt", it:"Menta fresca", en:"Fresh mint", aisle:"produce", fx:"mint", form:"leaf", buy:{ bunch:40 }, same:true },
  raspberry: { fr:"Framboises surgelées", nl:"Diepvriesframbozen", it:"Lamponi surgelati", en:"Frozen raspberries", aisle:"frozen", fx:"berries", form:"frozen", color:"#d63a5e" },
  beet:      { fr:"Betterave rouge cuite", nl:"Gekookte rode biet", it:"Barbabietola cotta", en:"Cooked beetroot", aisle:"produce", fx:"beet", form:"chunk", same:true },
  pear:      { fr:"Poires", nl:"Peren", it:"Pere", en:"Pears", aisle:"produce", fx:"pear", form:"chunk", same:true },
  ginger:    { fr:"Gingembre frais", nl:"Verse gember", it:"Zenzero fresco", en:"Fresh ginger", aisle:"produce", fx:"ginger", form:"chunk", g:{ cm:6 }, same:true },
  applejuice:{ fr:"Jus de pomme", nl:"Appelsap", it:"Succo di mela", en:"Apple juice", aisle:"drinks", fx:"juicebox", form:"liquid", buy:{ pack:1000, u:"ml", label:"1 l" }, same:true },
  coconut:   { fr:"Eau de coco", nl:"Kokoswater", it:"Acqua di cocco", en:"Coconut water", aisle:"drinks", fx:"coconut", form:"liquid", buy:{ pack:330, u:"ml", label:"330 ml" }, same:true },
  pineapple: { fr:"Ananas en morceaux", nl:"Ananasstukjes", it:"Ananas a pezzi", en:"Pineapple chunks", aisle:"produce", fx:"pineapple", form:"chunk" },
  creatine:  { fr:"Créatine monohydrate", nl:"Creatine monohydraat", it:"Creatina monoidrato", en:"Creatine monohydrate", fx:"creatine", form:"powder", home:true },
  vitamins:  { fr:"Vitamines", nl:"Vitaminen", it:"Vitamine", en:"Vitamins", fx:"vitamins", form:"chunk", home:true },
  ice:       { fr:"Glaçons", nl:"IJsblokjes", it:"Ghiaccio", en:"Ice", form:"ice", icon:"frozen", color:"#d6f0fb", home:true }
};
/* `yield` glasses per cup of 700 ml. `match`: ids that shopping lists used for the same smoothie. add: [product, amount, unit, prep?, flags?] */
{
  const cut = { it:"a pezzi", en:"in pieces", fr:"en morceaux", nl:"in stukken" }, frozen = { it:"congelata, a metà", en:"frozen, halved", fr:"congelée, en deux", nl:"bevroren, gehalveerd" }, juice = { it:"solo il succo", en:"juice only", fr:"le jus", nl:"alleen het sap" };
  const scoop = { it:"1 dose", en:"1 scoop", fr:"1 dose", nl:"1 schep" };
  const core = { it:"con la buccia, senza torsolo, a pezzi", en:"skin on, cored, in pieces", fr:"avec la peau, sans trognon, en morceaux", nl:"met schil, zonder klokhuis, in stukken" };
  const hand = { it:"una manciata", en:"a handful", fr:"une poignée", nl:"een handvol" };
  window.LS_SMOOTHIES = [
    { id:"carota", type:"cake", kind:"meal", color:"#F08A3C", yield:1, kcal:550, protein:25, match:["smoothie-carota"], source:"https://walnuts.org/recipe/carrot-cake-smoothie/",
      title:{ it:"Carrot cake", en:"Carrot cake", fr:"Carrot cake", nl:"Carrot cake" },
      tip:{ it:"Se la carota resta granulosa, ripeti il programma. Troppo denso? Un goccio di latte.", en:"Still grainy? Run the programme again. Too thick? Add a splash of milk.", fr:"La carotte reste granuleuse ? Relance le programme. Trop épais ? Un peu de lait.", nl:"Nog korrelig? Start het programma opnieuw. Te dik? Een scheutje melk." },
      add:[["milk",180,"ml"],["skyr",150,"g"],["carrot",2,"pc",{ it:"a pezzetti di 1 cm", en:"in 1 cm pieces", fr:"en morceaux de 1 cm", nl:"in stukjes van 1 cm" }],["walnut",30,"g"],["oats",1,"tsp",null,{ optional:true }],["cinnamon",.5,"tsp"],["banana",1,"pc",frozen]] },
    { id:"mirtilli", type:"berry", kind:"meal", color:"#7A4FA3", yield:1, kcal:600, protein:28, match:["smoothie-mirtilli"], source:"https://manuals.plus/m/8619ddee469cc299b52c3e4347e786b09ad1cacad903fa54d3acff9feeb0876b",
      title:{ it:"Blueberry power", en:"Blueberry power", fr:"Blueberry power", nl:"Blueberry power" },
      tip:{ it:"Il ghiaccio non serve: i mirtilli sono già congelati.", en:"No ice needed: the blueberries are frozen already.", fr:"Pas besoin de glaçons : les myrtilles sont déjà congelées.", nl:"Geen ijs nodig: de bessen zijn al bevroren." },
      add:[["milk",180,"ml"],["skyr",150,"g"],["apple",.5,"pc",cut],["spinach",30,"g",hand],["honey",1,"tbsp"],["peanut",30,"g"],["blueberry",150,"g"]] },
    { id:"verde", type:"green", kind:"snack", color:"#7DBB42", yield:1, kcal:230, protein:14, match:["smoothie-verde"], source:"https://www.healthyseasonalrecipes.com/green-apple-smoothie/",
      title:{ it:"Mela verde e spinaci", en:"Green apple and spinach", fr:"Pomme verte et épinards", nl:"Groene appel en spinazie" },
      tip:{ it:"Lascia la buccia alla mela, togli il torsolo.", en:"Keep the apple's skin, remove the core.", fr:"Garde la peau de la pomme, retire le trognon.", nl:"Laat de schil aan de appel, haal het klokhuis weg." },
      add:[["milk",120,"ml"],["skyr",100,"g"],["apple",.5,"pc",cut],["spinach",30,"g",hand],["banana",.5,"pc",frozen],["ice",4,"pc"]] },
    { id:"sedano", type:"fresh", kind:"snack", color:"#C9DE7A", yield:1, kcal:200, protein:9, match:["smoothie-sedano"], source:"https://cantina.protothema.gr/mediterranean-cooking/apple-celery-yogurt-smoothie",
      title:{ it:"Mela verde e sedano", en:"Green apple and celery", fr:"Pomme verte et céleri", nl:"Groene appel en selder" },
      tip:{ it:"Bevilo subito, la mela scurisce.", en:"Drink it right away, apple turns brown.", fr:"Bois-le tout de suite, la pomme brunit.", nl:"Drink meteen, appel wordt bruin." },
      add:[["water",150,"ml"],["skyr",100,"g"],["lemon",1/3,"pc",juice],["apple",1,"pc",{ it:"sbucciata, a pezzi", en:"peeled, in pieces", fr:"pelée, en morceaux", nl:"geschild, in stukken" }],["celery",1/3,"stick",{ it:"a fettine", en:"sliced", fr:"en tranches", nl:"in plakjes" }],["honey",2,"tsp"],["ice",4,"pc"]] },
    { id:"granola", type:"crunch", kind:"choco", color:"#A9744F", yield:1, kcal:460, protein:31, match:["smoothie-granola"], source:"https://www.blendtec.com/recipes/protein-power-crunch",
      title:{ it:"Choco granola crunch", en:"Choco granola crunch", fr:"Choco granola crunch", nl:"Choco granola crunch" },
      tip:{ it:"Tieni da parte il cucchiaio di granola per la fine, o non resta niente di croccante.", en:"Keep the spoonful of granola for the end, or nothing stays crunchy.", fr:"Garde la cuillère de granola pour la fin, sinon plus rien ne croque.", nl:"Hou de lepel granola voor het einde, anders blijft niets krokant." },
      add:[["milk",180,"ml"],["banana",1,"pc",cut,{ fresh:true }],["whey",30,"g",scoop],["granola",25,"g"],["ice",4,"pc"],["granola",1,"tbsp",null,{ glass:true }]] },
    { id:"mocha", type:"mocha", kind:"choco", color:"#5B3A29", yield:1, kcal:300, protein:42, match:["smoothie-mocha"], source:"https://www.solin.stream/recipes/395192/high-protein-hot-chocolate-shake-with-corn-flakes",
      title:{ it:"Mocha corn flakes", en:"Mocha corn flakes", fr:"Mocha corn flakes", nl:"Mocha corn flakes" },
      tip:{ it:"I corn flakes solo alla fine, sopra. La sera salta il caffè.", en:"Corn flakes only at the end, on top. Skip the coffee in the evening.", fr:"Les corn flakes seulement à la fin, dessus. Le soir, sans café.", nl:"Cornflakes pas op het einde, erbovenop. Laat 's avonds de koffie weg." },
      add:[["water",100,"ml"],["skyr",240,"g"],["whey",30,"g",scoop],["cocoa",1,"tbsp"],["coffee",1,"tsp",null,{ optional:true }],["ice",4,"pc"],["cornflakes",10,"g",hand,{ glass:true }]] },
    { id:"mango", type:"vanilla", kind:"vanilla", color:"#FFC95C", yield:1, kcal:330, protein:31, match:["smoothie-mango"], source:"https://eatingonadime.com/mango-protein-smoothie",
      title:{ it:"Mango vanilla", en:"Mango vanilla", fr:"Mango vanilla", nl:"Mango vanilla" },
      tip:{ it:"Il mango va dentro ancora congelato: il ghiaccio non serve.", en:"The mango goes in still frozen, so no ice needed.", fr:"La mangue va dedans encore congelée : pas besoin de glaçons.", nl:"De mango gaat er bevroren in, ijs is niet nodig." },
      add:[["milk",120,"ml"],["skyr",60,"g"],["honey",1.5,"tsp"],["vanilla",.25,"tsp"],["wheyv",30,"g",scoop],["mango",115,"g"]] },
    { id:"applepie", type:"pie", kind:"vanilla", color:"#D9A15B", yield:1, kcal:520, protein:41, match:["smoothie-applepie"], source:"https://stemilt.com/recipe/apple-pie-protein-smoothie/",
      title:{ it:"Apple pie", en:"Apple pie", fr:"Apple pie", nl:"Apple pie" },
      tip:{ it:"Il cucchiaio di granola sopra fa da crosta della torta.", en:"The spoonful of granola on top is the pie crust.", fr:"La cuillère de granola au-dessus fait la croûte de la tarte.", nl:"De lepel granola bovenop is de taartkorst." },
      add:[["milk",120,"ml"],["skyr",120,"g"],["apple",1,"pc",cut],["vanilla",1,"tsp"],["wheyv",30,"g",scoop],["cinnamon",1,"tsp"],["oats",2,"tbsp"],["peanut",1,"tbsp"],["banana",.5,"pc",frozen],["granola",1,"tbsp",null,{ glass:true, optional:true }]] },
    { id:"wakeup", type:"coffee", kind:"coffee", color:"#B98A63", yield:1, kcal:270, protein:8, match:["smoothie-wakeup"], source:"https://www.liveeatlearn.com/wake-me-up-coffee-smoothie/",
      title:{ it:"Wake me up", en:"Wake me up", fr:"Wake me up", nl:"Wake me up" },
      tip:{ it:"Fai il caffè la sera prima e mettilo in frigo: caldo non va nel frullatore.", en:"Brew the coffee the night before and chill it: nothing hot goes in the blender.", fr:"Prépare le café la veille et mets-le au frigo : rien de chaud dans le blender.", nl:"Zet de koffie de avond ervoor en koel hem: niets warms in de blender." },
      add:[["brew",120,"ml"],["milk",120,"ml"],["oats",25,"g"],["banana",1,"pc",frozen]] },
    { id:"walnutmocha", type:"coffee", kind:"coffee", color:"#7A5238", yield:1, kcal:490, protein:13, match:["smoothie-walnutmocha"], source:"https://walnuts.org/recipe/walnut-mocha-smoothie/",
      title:{ it:"Walnut mocha", en:"Walnut mocha", fr:"Walnut mocha", nl:"Walnut mocha" },
      tip:{ it:"Se i datteri sono duri, ammollali 10 minuti in acqua tiepida.", en:"If the dates are hard, soak them in warm water for 10 minutes.", fr:"Si les dattes sont dures, trempe-les 10 minutes dans l'eau tiède.", nl:"Zijn de dadels hard, week ze dan 10 minuten in lauw water." },
      add:[["brew",120,"ml"],["milk",120,"ml"],["dates",2,"pc"],["walnut",30,"g"],["cocoa",2,"tbsp"],["banana",.5,"pc",frozen],["ice",2,"pc"]] },
    { id:"frizzante", type:"fizz", kind:"drink", color:"#F0705A", yield:2, match:[],
      title:{ it:"Frizzante fragola, arancia e basilico", en:"Strawberry, orange and basil fizz", fr:"Pétillant fraise, orange et basilic", nl:"Bruisende aardbei, sinaasappel en basilicum" },
      tip:{ it:"L'acqua frizzante va solo nei bicchieri, mai nel frullatore: farebbe pressione.", en:"The sparkling water goes in the glasses only, never in the blender: it would build pressure.", fr:"L'eau pétillante va dans les verres, jamais dans le blender : elle ferait pression.", nl:"Bruiswater gaat alleen in de glazen, nooit in de blender: dat geeft druk." },
      add:[["water",150,"ml"],["lime",1,"pc",juice],["orange",2,"pc",{ it:"pelate, a spicchi", en:"peeled, in segments", fr:"pelées, en quartiers", nl:"gepeld, in partjes" }],["basil",6,"leaf"],["honey",1,"tsp"],["strawberry",250,"g"],["fizz",300,"ml",null,{ glass:true }]] },
    { id:"succomela", type:"orchard", kind:"juice", color:"#DDA63A", pulp:"#EBDCA6", strain:true, yield:1, kcal:95, match:[], source:"https://alphafoodie.com/how-to-make-apple-juice/",
      title:{ it:"Succo di mela", en:"Apple juice", fr:"Jus de pomme", nl:"Appelsap" },
      tip:{ it:"Mele fredde di frigo: il ghiaccio lo annacqua. Il limone rallenta l'imbrunimento. Con un telo viene più limpido che con il colino. Bevilo entro 24 ore.", en:"Use apples cold from the fridge: ice waters it down. The lemon slows the browning. A cloth gives a clearer juice than a sieve. Drink it within 24 hours.", fr:"Prends des pommes froides du frigo : les glaçons diluent le jus. Le citron ralentit le brunissement. Un linge donne un jus plus clair qu'une passoire. À boire dans les 24 heures.", nl:"Neem appels koud uit de koelkast: ijs verwatert het sap. Citroen vertraagt het bruin worden. Een doek geeft helderder sap dan een zeef. Drink het binnen 24 uur." },
      add:[["water",60,"ml"],["lemon",.25,"pc",juice],["applesweet",1,"pc",core],["apple",1,"pc",core]] },
    { id:"succoarancia", type:"wheels", kind:"juice", color:"#FF9F1F", pulp:"#FFC772", strain:true, mode:"Pulse", yield:1, kcal:95, match:[], source:"https://www.alphafoodie.com/how-to-make-orange-juice/",
      how:{ it:"Colpi brevi, solo finché è liquido", en:"Short pulses, just until it's liquid", fr:"Par à-coups, juste le temps que ce soit liquide", nl:"Korte stoten, net tot het vloeibaar is" },
      title:{ it:"Succo d'arancia", en:"Orange juice", fr:"Jus d'orange", nl:"Sinaasappelsap" },
      tip:{ it:"Via la pellicina bianca e i semi: sono loro che lo rendono amaro. Non frullare a lungo. Arance fredde, niente ghiaccio. Bevilo subito.", en:"Take off the white pith and the seeds: they make it bitter. Don't blend for long. Cold oranges, no ice. Drink it right away.", fr:"Retire la peau blanche et les pépins : ce sont eux qui le rendent amer. Ne mixe pas longtemps. Oranges froides, sans glaçons. À boire tout de suite.", nl:"Haal het wit en de pitten weg: die maken het bitter. Mix niet lang. Koude sinaasappels, geen ijs. Drink het meteen." },
      add:[["water",45,"ml"],["orange",3,"pc",{ it:"pelate al vivo, a spicchi, senza semi", en:"peeled without the white, in segments, no seeds", fr:"pelées à vif, en quartiers, sans pépins", nl:"zonder schil en wit, in partjes, zonder pitten" }]] },
    { id:"succopera", type:"dew", kind:"juice", color:"#D9C667", pulp:"#EFE8C4", strain:true, yield:1, kcal:100, match:[], source:"https://www.cleaneatingkitchen.com/pear-juice/",
      title:{ it:"Succo di pera", en:"Pear juice", fr:"Jus de poire", nl:"Perensap" },
      tip:{ it:"Pere mature e fredde di frigo: più sono mature, più succo fanno. Se resta granuloso, filtralo due volte. Bevilo subito, scurisce in fretta.", en:"Ripe pears, cold from the fridge: the riper, the more juice. Still grainy? Strain it twice. Drink it right away, it browns fast.", fr:"Des poires mûres et froides du frigo : plus elles sont mûres, plus elles donnent de jus. Encore granuleux ? Filtre-le deux fois. À boire tout de suite, il brunit vite.", nl:"Rijpe peren, koud uit de koelkast: hoe rijper, hoe meer sap. Nog korrelig? Zeef twee keer. Drink het meteen, het wordt snel bruin." },
      add:[["water",80,"ml"],["lemon",.25,"pc",juice],["pear",2,"pc",core]] },
    { id:"melone", type:"mojito", kind:"snack", color:"#CFE39A", yield:1, kcal:65, match:[], source:"https://www.abelandcole.co.uk/box-recipes/minty-melon-mojito-smoothie",
      title:{ it:"Mojito di melone", en:"Melon mojito", fr:"Mojito de melon", nl:"Meloenmojito" },
      tip:{ it:"Niente alcol, solo fresco. Se non trovi un melone maturo, va bene anche surgelato: allora niente ghiaccio.", en:"No alcohol, just fresh. No ripe melon? Frozen works too, then skip the ice.", fr:"Sans alcool, juste frais. Pas de melon mûr ? Surgelé, ça marche aussi, sans glaçons.", nl:"Geen alcohol, gewoon fris. Geen rijpe meloen? Diepvries kan ook, dan zonder ijs." },
      add:[["water",150,"ml"],["lime",.5,"pc",{ it:"succo e scorza", en:"juice and zest", fr:"jus et zeste", nl:"sap en schil" }],["melon",.25,"pc",{ it:"sbucciato, a pezzi", en:"peeled, in pieces", fr:"pelé, en morceaux", nl:"geschild, in stukken" }],["cucumber",.5,"pc",cut],["mint",8,"leaf"],["ice",3,"pc"]] },
    { id:"rubino", type:"beat", kind:"snack", color:"#B3264F", yield:1, kcal:215, protein:3, match:[], source:"https://www.kitchenaid.com/countertop-appliances/recipes/beet-berry-smoothie",
      title:{ it:"Rubino: lampone e barbabietola", en:"Ruby beet and raspberry", fr:"Rubis : framboise et betterave", nl:"Robijn: framboos en rode biet" },
      tip:{ it:"La barbabietola cotta è più dolce e si frulla meglio. Macchia: niente maglietta bianca.", en:"Cooked beetroot is sweeter and blends smoother. It stains, so no white shirt.", fr:"La betterave cuite est plus douce et se mixe mieux. Elle tache : pas de t-shirt blanc.", nl:"Gekookte biet is zoeter en mixt fijner. Ze maakt vlekken: geen wit T-shirt." },
      add:[["applejuice",180,"ml"],["pear",.5,"pc",{ it:"con la buccia, a pezzi", en:"skin on, in pieces", fr:"avec la peau, en morceaux", nl:"met schil, in stukken" }],["beet",.5,"pc",cut],["ginger",1,"cm"],["raspberry",125,"g"]] },
    { id:"pera", type:"spark", kind:"snack", color:"#E9D9A0", yield:1, kcal:265, protein:14, match:[], source:"https://flavorthemoments.com/pear-ginger-smoothie/",
      title:{ it:"Pera e zenzero", en:"Pear and ginger", fr:"Poire et gingembre", nl:"Peer en gember" },
      tip:{ it:"Lascia la buccia alla pera. Con latte di mandorla senza zucchero sono circa 60 kcal in meno, come nella ricetta originale.", en:"Leave the skin on. With unsweetened almond milk, as in the original recipe, it's about 60 kcal less.", fr:"Garde la peau de la poire. Avec du lait d'amande sans sucre, comme dans la recette, environ 60 kcal de moins.", nl:"Laat de schil aan de peer. Met ongezoete amandelmelk, zoals in het recept, zo'n 60 kcal minder." },
      add:[["milk",120,"ml"],["skyr",100,"g"],["pear",1,"pc",cut],["ginger",2,"cm",{ it:"grattugiato", en:"grated", fr:"râpé", nl:"geraspt" }],["ice",4,"pc"]] },
    { id:"agrumi", type:"gym", kind:"gym", color:"#FFC65C", yield:1, kcal:125, protein:1, match:[], source:"https://wellbeingnutrition.com/blogs/listing/creatine-smoothies-a-tasty-twist-for-muscle-builders",
      title:{ it:"Agrumi e cocco, da allenamento", en:"Citrus and coconut, for the gym", fr:"Agrumes et coco, pour la salle", nl:"Citrus en kokos, voor de gym" },
      tip:{ it:"Leggero, da sorseggiare in palestra. Creatina: di solito 3-5 g al giorno in tutto, segui la tua etichetta. Vitamine effervescenti solo nel bicchiere, mai nel frullatore chiuso.", en:"Light, to sip at the gym. Creatine: usually 3-5 g a day in total, follow your label. Fizzy vitamins go in the glass only, never in the closed blender.", fr:"Léger, à siroter à la salle. Créatine : en général 3-5 g par jour en tout, suis l'étiquette. Vitamines effervescentes dans le verre seulement, jamais dans le blender fermé.", nl:"Licht, om van te nippen in de gym. Creatine: meestal 3-5 g per dag in totaal, volg je etiket. Bruisvitaminen alleen in het glas, nooit in de gesloten blender." },
      add:[["coconut",120,"ml"],["lemon",.5,"pc",juice],["orange",.5,"pc",{ it:"pelata, a spicchi", en:"peeled, in segments", fr:"pelée, en quartiers", nl:"gepeld, in partjes" }],["creatine",3,"g"],["honey",1,"tbsp"],["ice",4,"pc"],["vitamins",1,"pc",{ it:"dose dell'etichetta", en:"dose on the label", fr:"dose de l'étiquette", nl:"dosis op het etiket" },{ glass:true, optional:true }]] },
    { id:"ananas", type:"tropical", kind:"gym", color:"#B9D25A", yield:1, kcal:155, protein:3, match:[], source:"https://www.cleaneatzkitchen.com/a/blog/simple-carb-creatine-recipes-for-recovery",
      title:{ it:"Ananas verde, dopo l'allenamento", en:"Green pineapple, after the gym", fr:"Ananas vert, après la séance", nl:"Groene ananas, na de training" },
      tip:{ it:"Bevilo appena fatto: la creatina non ama stare nel liquido. Se hai già preso la dose di oggi, saltala. Vuoi più proteine? Una dose di whey alla vaniglia.", en:"Drink it fresh: creatine doesn't keep well in liquid. Had today's dose already? Leave it out. More protein? Add a scoop of vanilla whey.", fr:"Bois-le tout de suite : la créatine n'aime pas rester dans le liquide. Déjà prise aujourd'hui ? Saute-la. Plus de protéines ? Une dose de whey vanille.", nl:"Drink meteen: creatine blijft niet goed in vocht. Vandaag al genomen? Laat ze weg. Meer eiwit? Een schep vanillewhey." },
      add:[["water",240,"ml"],["pineapple",85,"g"],["spinach",30,"g",hand],["creatine",3,"g"],["banana",1,"pc",frozen],["vitamins",1,"pc",{ it:"dose dell'etichetta", en:"dose on the label", fr:"dose de l'étiquette", nl:"dosis op het etiket" },{ glass:true, optional:true }]] }
  ];
}

/* ---------- interface strings, added to i18n.js ---------- */
{
  const S = {
    en:{ smTab:"Smoothies", smToday:"On this list", smLib:"Library", smMeal:"Meal", smSnack:"Snack", smDrink:"Drink", smIntro:"Tap a smoothie to see how to make it.", smCup:"Cup", smPitcher:"Pitcher", smGlass:"1 glass", smGlasses:"{n} glasses", smHow:"How to make it", smNext:"Next", smPlay:"Watch it all", smPause:"Pause", smAgain:"From the start", smMade:"Made it!", smUnmade:"Not made yet",
      smStartCup:"Start with an empty cup", smStartPitcher:"Start with an empty pitcher", smBlades:"Screw the blades on tight", smFlip:"Flip it onto the base", smFlipSub:"What was on top is now at the bottom, on the blades", smLid:"Close the lid, the pitcher stays as it is", smBlend:"Press {x}", smPour:"Pour and enjoy", smgJuice:"Juice from whole fruit", smStrain:"Strain it", smStrainSub:"Through a fine sieve or a clean cloth, and press well", smTopUp:"In the glasses, not in the blender", smFirst:"First", smLast:"Last", smMax:"Don't go past the MAX line.",
      smBuy:"Put it on the shopping list", smOnce:"Once", smWeek:"For a week", smAdd:"Add to the list", smUpdate:"Update the list", smTakeOff:"Take it off", smAdded:"{x} is on the list", smRemoved:"{x} is off the list", smAlready:"This smoothie came with today's list. What you add here comes on top.", smInLib:"On the list: {n}", smGot:"{d} of {t} bought", smHome:"at home", smFreeze:"Peel, halve and freeze", smFreezeHalf:"Keeps 3-4 days: freeze half", smPantry:"Check at home first", smAlso:"also on the list: {x}", smForget:"Remove from the library", smForgot:"{x} removed from the library", smOptional:"optional", smTimes:"Made {n}×", 
      smPkt:"1 pack", smgCoffee:"Coffee", smgVanilla:"Vanilla protein", smgChoco:"Chocolate protein", smgMeal:"Big meals", smgSnack:"For a small hunger", smgGym:"At the gym: creatine and vitamins", smCm:"cm", smgDrink:"Drinks", smBrew:"Brew it the night before and chill it", smCups:"{n} cups", smCup:"1 cup", smPick:"Pick your smoothies", smPickSub:"{n} recipes, for once or for a week", smPicked:"{n} on the list, {g}", smGo:"See the list", smMany:"How many in the week?", smNews:"Smoothies are now in their own tab: choose the ones you want on the list", smPlus:"{x} for the smoothies", smLess:"Fewer", smMoreBtn:"More", smJar:"1 jar", smTsp:"tsp", smTbsp:"tbsp", smStick:"stick", smLeaf:"leaves",  },
    it:{ smTab:"Smoothie", smToday:"In questa spesa", smLib:"Libreria", smMeal:"Pasto", smSnack:"Spuntino", smDrink:"Bevanda", smIntro:"Tocca uno smoothie per vedere come si fa.", smCup:"Bicchiere", smPitcher:"Caraffa", smGlass:"1 bicchiere", smGlasses:"{n} bicchieri", smHow:"Come si fa", smNext:"Avanti", smPlay:"Guarda tutto", smPause:"Pausa", smAgain:"Dall'inizio", smMade:"Fatto!", smUnmade:"Non ancora fatto",
      smStartCup:"Parti con il bicchiere vuoto", smStartPitcher:"Parti con la caraffa vuota", smBlades:"Avvita bene le lame", smFlip:"Capovolgi sulla base", smFlipSub:"Quello che era in cima ora è in basso, sulle lame", smLid:"Chiudi il coperchio, la caraffa resta com'è", smBlend:"Premi {x}", smPour:"Versa e gusta", smgJuice:"Succhi dalla frutta intera", smStrain:"Filtra il succo", smStrainSub:"Con un colino fitto o un telo pulito, e strizza bene", smTopUp:"Nei bicchieri, non nel frullatore", smFirst:"Per primo", smLast:"Per ultimo", smMax:"Non superare la linea MAX.",
      smBuy:"Metti nella spesa", smOnce:"Una volta", smWeek:"Una settimana", smAdd:"Aggiungi alla lista", smUpdate:"Aggiorna la lista", smTakeOff:"Togli", smAdded:"{x}: è nella lista", smRemoved:"{x}: tolto dalla lista", smAlready:"Questo smoothie è già nella lista di oggi. Quello che aggiungi qui è in più.", smInLib:"In lista: {n}", smGot:"{d} di {t} comprati", smHome:"in casa", smFreeze:"Sbuccia, dividi a metà e congela", smFreezeHalf:"Dura 3-4 giorni: congelane metà", smPantry:"Controlla prima a casa", smAlso:"già in lista: {x}", smForget:"Togli dalla libreria", smForgot:"{x}: tolto dalla libreria", smOptional:"facoltativo", smTimes:"Fatto {n}×", 
      smPkt:"1 pacco", smgCoffee:"Caffè", smgVanilla:"Proteine alla vaniglia", smgChoco:"Proteine al cioccolato", smgMeal:"Pasti sostanziosi", smgSnack:"Piccola fame", smgGym:"In palestra: creatina e vitamine", smCm:"cm", smgDrink:"Bevande", smBrew:"Fallo la sera prima e mettilo in frigo", smCups:"{n} tazze", smCup:"1 tazza", smPick:"Scegli i tuoi smoothie", smPickSub:"{n} ricette, per una volta o per la settimana", smPicked:"{n} in lista, {g}", smGo:"Vai alla lista", smMany:"Quanti nella settimana?", smNews:"Gli smoothie ora sono nella loro pagina: scegli tu quali mettere in lista", smPlus:"{x} per gli smoothie", smLess:"Meno", smMoreBtn:"Di più", smJar:"1 vasetto", smTsp:"cucchiaini", smTbsp:"cucchiai", smStick:"coste", smLeaf:"foglie",  },
    fr:{ smTab:"Smoothies", smToday:"Dans cette liste", smLib:"Bibliothèque", smMeal:"Repas", smSnack:"En-cas", smDrink:"Boisson", smIntro:"Touche un smoothie pour voir comment le faire.", smCup:"Gobelet", smPitcher:"Carafe", smGlass:"1 verre", smGlasses:"{n} verres", smHow:"La recette pas à pas", smNext:"Suivant", smPlay:"Tout regarder", smPause:"Pause", smAgain:"Depuis le début", smMade:"C'est fait !", smUnmade:"Pas encore fait",
      smStartCup:"Commence avec le gobelet vide", smStartPitcher:"Commence avec la carafe vide", smBlades:"Visse bien les lames", smFlip:"Retourne-le sur la base", smFlipSub:"Ce qui était en haut est maintenant en bas, sur les lames", smLid:"Ferme le couvercle, la carafe ne bouge pas", smBlend:"Appuie sur {x}", smPour:"Verse et savoure", smgJuice:"Jus de fruits entiers", smStrain:"Filtre le jus", smStrainSub:"Dans une passoire fine ou un linge propre, en pressant bien", smTopUp:"Dans les verres, pas dans le blender", smFirst:"D'abord", smLast:"En dernier", smMax:"Ne dépasse pas la ligne MAX.",
      smBuy:"Mettre dans les courses", smOnce:"Une fois", smWeek:"Une semaine", smAdd:"Ajouter à la liste", smUpdate:"Mettre à jour", smTakeOff:"Retirer", smAdded:"{x} : dans la liste", smRemoved:"{x} : retiré de la liste", smAlready:"Ce smoothie est déjà dans la liste du jour. Ce que tu ajoutes ici vient en plus.", smInLib:"Dans la liste : {n}", smGot:"{d} sur {t} achetés", smHome:"à la maison", smFreeze:"Éplucher, couper en deux et congeler", smFreezeHalf:"Se garde 3-4 jours : congeler la moitié", smPantry:"Vérifier d'abord à la maison", smAlso:"déjà dans la liste : {x}", smForget:"Retirer de la bibliothèque", smForgot:"{x} : retiré de la bibliothèque", smOptional:"facultatif", smTimes:"Fait {n}×", 
      smPkt:"1 paquet", smgCoffee:"Café", smgVanilla:"Protéines vanille", smgChoco:"Protéines chocolat", smgMeal:"Vrais repas", smgSnack:"Petite faim", smgGym:"À la salle : créatine et vitamines", smCm:"cm", smgDrink:"Boissons", smBrew:"À préparer la veille et à mettre au frigo", smCups:"{n} tasses", smCup:"1 tasse", smPick:"Choisis tes smoothies", smPickSub:"{n} recettes, pour une fois ou pour la semaine", smPicked:"{n} dans la liste, {g}", smGo:"Voir la liste", smMany:"Combien dans la semaine ?", smNews:"Les smoothies ont maintenant leur page : choisis ceux que tu veux dans la liste", smPlus:"{x} pour les smoothies", smLess:"Moins", smMoreBtn:"Plus", smJar:"1 pot", smTsp:"c. à café", smTbsp:"c. à soupe", smStick:"branches", smLeaf:"feuilles",  },
    nl:{ smTab:"Smoothies", smToday:"Op deze lijst", smLib:"Bibliotheek", smMeal:"Maaltijd", smSnack:"Tussendoor", smDrink:"Drankje", smIntro:"Tik op een smoothie om te zien hoe je hem maakt.", smCup:"Beker", smPitcher:"Kan", smGlass:"1 glas", smGlasses:"{n} glazen", smHow:"Zo maak je hem", smNext:"Volgende", smPlay:"Alles bekijken", smPause:"Pauze", smAgain:"Vanaf het begin", smMade:"Gemaakt!", smUnmade:"Nog niet gemaakt",
      smStartCup:"Begin met een lege beker", smStartPitcher:"Begin met een lege kan", smBlades:"Schroef de messen goed vast", smFlip:"Draai om op de basis", smFlipSub:"Wat bovenaan zat, zit nu onderaan bij de messen", smLid:"Sluit het deksel, de kan blijft staan", smBlend:"Druk op {x}", smPour:"Schenk in en geniet", smgJuice:"Sap van hele vruchten", smStrain:"Zeef het sap", smStrainSub:"Door een fijne zeef of een schone doek, en druk goed aan", smTopUp:"In de glazen, niet in de blender", smFirst:"Eerst", smLast:"Laatst", smMax:"Ga niet voorbij de MAX-lijn.",
      smBuy:"Op de boodschappenlijst", smOnce:"Eén keer", smWeek:"Voor een week", smAdd:"Toevoegen aan de lijst", smUpdate:"Lijst bijwerken", smTakeOff:"Weghalen", smAdded:"{x} staat op de lijst", smRemoved:"{x} is van de lijst", smAlready:"Deze smoothie staat al op de lijst van vandaag. Wat je hier toevoegt, komt erbij.", smInLib:"Op de lijst: {n}", smGot:"{d} van {t} gekocht", smHome:"in huis", smFreeze:"Pellen, halveren en invriezen", smFreezeHalf:"3-4 dagen houdbaar: vries de helft in", smPantry:"Kijk eerst thuis", smAlso:"staat al op de lijst: {x}", smForget:"Uit de bibliotheek halen", smForgot:"{x} is uit de bibliotheek", smOptional:"mag weg", smTimes:"{n}× gemaakt", 
      smPkt:"1 pak", smgCoffee:"Koffie", smgVanilla:"Vanille-eiwit", smgChoco:"Chocolade-eiwit", smgMeal:"Stevige maaltijden", smgSnack:"Kleine honger", smgGym:"In de gym: creatine en vitaminen", smCm:"cm", smgDrink:"Drankjes", smBrew:"Zet hem de avond ervoor en koel hem", smCups:"{n} koppen", smCup:"1 kop", smPick:"Kies je smoothies", smPickSub:"{n} recepten, voor één keer of voor een week", smPicked:"{n} op de lijst, {g}", smGo:"Naar de lijst", smMany:"Hoeveel in de week?", smNews:"Smoothies hebben nu hun eigen pagina: kies welke op de lijst komen", smPlus:"{x} voor de smoothies", smLess:"Minder", smMoreBtn:"Meer", smJar:"1 pot", smTsp:"koffielepels", smTbsp:"eetlepels", smStick:"stengels", smLeaf:"blaadjes",  }
  };
  for (const l in S) Object.assign(window.LS_UI[l], S[l]);
}

/* ================= library logic =================
   list.smoothies = [{ id, times (glasses in the week), vessel }]: what was added from the library. Their sections ("lib-<id>") and items ("lib-<product>")
   are worked out from it, so two smoothies that share milk give one line of milk. A product that the
   shopping list already has gets the extra amount on its own line (item.mix keeps what was there), unless it is ticked: then a new line holds what is missing. */
window.SmooLib = (() => {
  const P = window.LS_SMOO_PRODUCTS, LIST = window.LS_SMOOTHIES, COL = { en:1, it:2, fr:3, nl:4 }, KIND = { coffee:"smgCoffee", vanilla:"smgVanilla", choco:"smgChoco", meal:"smgMeal", snack:"smgSnack", drink:"smgDrink", juice:"smgJuice", gym:"smgGym" };
  const L4 = l => COL[l] ? l : "en";
  const saved = () => load(K.library, []);
  const all = () => LIST.concat(saved());
  const get = id => all().find(r => r.id === id);
  const title = r => r.title[uiLang()] || r.title.it || r.title.en || Object.values(r.title)[0];
  const per = v => v === "pitcher" ? 2 : 1;                        // the 2.1 l pitcher takes two cups' worth
  const factor = (r, v) => per(v) / per(r.from ? r.vessel : "cup");   // a smoothie from a list keeps the amounts of its own vessel
  const glasses = (r, times, vessel) => (r.yield || 1) * factor(r, vessel) * times;
  const known = (sec, name) => LIST.find(r => r.match.includes(sec.id) || Object.values(r.title).some(x => norm(x) === norm(name)));
  const glassTxt = n => n === 1 ? t("smGlass") : t("smGlasses", { n });
  const FR = [[1/4,"¼"],[1/3,"⅓"],[1/2,"½"],[2/3,"⅔"],[3/4,"¾"]];
  function num(n, l){
    const w = Math.floor(n + .001), f = n - w, h = FR.find(x => Math.abs(x[0] - f) < .02);
    if (h) return (w || "") + h[1];
    const s = String(Math.round(n * 10) / 10); return l === "en" ? s : s.replace(".", ",");
  }
  function weight(n, u, l){ return n >= 1000 ? String(Math.ceil(n / 100 - .001) / 10).replace(".", l === "en" ? "." : ",") + (u === "ml" ? " l" : " kg") : Math.ceil(n) + " " + u; }
  const UNIT = { tsp:"smTsp", tbsp:"smTbsp", stick:"smStick", leaf:"smLeaf", cm:"smCm" };
  const unit = (u, l) => u === "pc" ? "" : UNIT[u] ? " " + (window.LS_UI[l] || window.LS_UI.en)[UNIT[u]] : " " + u;
  const amount = (n, u, l) => u === "g" || u === "ml" ? weight(n, u, l) : num(n, l) + unit(u, l);
  /* Amounts written as text on a list ("½, a pezzi", "3-4 cubetti"): multiply the first number */
  function scale(txt, m){
    txt = String(txt || ""); if (m === 1 || !txt) return txt; let hit = false; const one = s => FR.some(f => f[1] === s) ? FR.find(f => f[1] === s)[0] : parseFloat(s.replace(",", "."));
    const r = txt.replace(/(\d+(?:[.,]\d+)?|[¼⅓½⅔¾])(?:\s*[-–]\s*(\d+))?/, (_, a, b) => { hit = true; return num(one(a) * m, uiLang()) + (b ? "-" + num(+b * m, uiLang()) : ""); });
    return hit ? r : txt + " × " + m;
  }

  /* What a list's own smoothie looks like: its section, its how-to step, and the library recipe it belongs to */
  const isSmooStep = s => { const sec = s.section && findSec(s.section); return !!sec && (sec.fx === "smoothie" || !!known(sec, s.title || sec.title)); };
  const guessType = (s, items) => { const k = items.map(i => window.LS_fxKey(i)), x = v => v.some(y => k.includes(y)), txt = (s.title + " " + items.map(i => i.name).join(" ")).toLowerCase();
    if (/p[ée]tillant|frizzant|sparkling|bruis/.test(txt)) return "fizz"; if (x(["granola","cereal"])) return "crunch"; if (x(["coffee"])) return "coffee"; if (x(["creatine"])) return "gym"; if (x(["cocoa"])) return "mocha"; if (x(["vanilla"])) return "vanilla"; if (x(["pineapple","mango"])) return "tropical"; if (x(["beet"])) return "beat"; if (x(["melon"])) return "mojito"; if (x(["pear"]) && x(["ginger"])) return "spark"; if (x(["berries","beet"])) return "berry"; if (x(["carrot","cinnamon","dates"])) return "cake";
    if (x(["cucumber","celery","ginger","mint"])) return "fresh"; if (x(["leafy","apple","kiwi","avocado"])) return "green"; return "classic"; };
  function formOf(name, fx, first){
    const s = String(name || "").toLowerCase();
    if (/ghiacci|\bice\b|glaçon|ijsblok/.test(s)) return "ice"; if (/congel|surgel|frozen|bevror|diepvries/.test(s)) return "frozen"; if (/acqua|water|\beau\b|succo|juice|\bjus\b|\bsap\b/.test(s)) return "liquid";
    if (fx === "coffee" && /\d\s*(ml|cl)\b/.test(s)) return "liquid"; return ({ milk:"liquid", vanilla:"paste", yogurt:"creamy", avocado:"creamy", tofu:"creamy", peanut:"paste", honey:"paste", dates:"paste", leafy:"leaf", mint:"leaf", oats:"powder", seeds:"powder", protein:"powder", creatine:"powder", sugar:"powder", cream:"liquid", juicebox:"liquid", cranberry:"liquid", coconut:"liquid", basil:"leaf", cinnamon:"powder", cocoa:"powder", coffee:"powder" })[fx] || "chunk";
  }
  const fromProduct = (a, m) => { const p = P[a[0]], e = window.LS_FX[p.fx] || {}, l = uiLang(), f = a[4] || {}; return { key: a[0], item: place(a[0]), name: p[l] || p.en, prep: a[3] ? a[3][l] || a[3].en : "", amt: amount(a[1] * m, a[2], l), form: f.fresh ? "chunk" : p.form, icon: p.icon || e.icon || "bag", color: p.color || e.color || "#c9b79a", colors: e.colors, sound: e.sound, home: !!p.home, optional: !!f.optional, glass: !!f.glass }; };
  const fromStep = (a, m) => { const f = a.item && findItem(a.item), it = f ? f.it : { name: a.name || a.item, tr: {}, fx: a.fx || "", aisle: "" }, k = window.LS_fxKey(it), e = window.LS_FX[k] || {}, nm = f ? itemLabel(it) : (a.tr && a.tr[uiLang()]) || it.name;
    const form = formOf(nm + " " + it.name + " " + a.amount, k), wet = /acqua|water|\beau\b/i.test(nm), cut = String(a.amount).match(/^(.*?)(?:,\s+|\s+\()(.*?)\)?$/) || [0, a.amount, ""]; return { key: a.item || nm, item: f ? a.item : null, name: nm, prep: cut[2], amt: scale(cut[1], m), form, icon: form === "ice" ? "frozen" : /whey/i.test(nm) ? (/vani/i.test(nm) ? "wheyv" : "whey") : k === "coffee" && form === "liquid" ? "cup" : iconOf(it), color: form === "ice" ? "#d6f0fb" : wet ? "#cfeaf5" : e.color || "#c9b79a", colors: e.colors, sound: e.sound, home: !f, optional: !!it.optional, glass: !!a.glass }; };
  /* The line of a library product: its own, or the shopping list's line it was added to */
  function place(key){ if (findItem("lib-" + key)) return "lib-" + key; const i = allItems().find(x => x.mix && x.mix.key === key); return i ? i.id : "lib-" + key; }
  /* Every smoothie to show: { id, r (recipe or null), step, sec, today } */
  function cards(){
    const out = [], used = new Set(), steps = list.instructions ? visSteps().filter(isSmooStep) : [];
    steps.forEach(s => { const sec = findSec(s.section), nm = s.title || sec.title, r = known(sec, nm) || saved().find(x => x.from === sec.id && x.title.it === nm); used.add(r && r.id); out.push({ id: "st:" + s.id, step: s, sec, r, today: true }); });
    all().forEach(r => { const sec = findSec("lib-" + r.id); if (sec) out.push({ id: r.id, r, sec, today: false, lib: true }); else if (!used.has(r.id)) out.push({ id: r.id, r, today: false }); });
    return out;
  }
  const card = id => cards().find(c => c.id === id) || (get(id) ? { id, r: get(id), today: false } : null);
  function info(c){
    const r = c.r || {}, s = c.step, its = s ? s.add.map(a => findItem(a.item)).filter(Boolean).map(f => f.it) : [];
    return { title: c.r && !r.from ? title(r) : s ? s.title || c.sec.title : title(r), type: r.type || (c.sec && c.sec.type) || guessType(s || c.sec, its), color: (c.sec && c.sec.color) || r.color || "#a9d65c", kind: KIND[r.kind] ? t(KIND[r.kind]) : "", kcal: r.kcal, protein: r.protein,
      tip: s && s.text ? s.text : r.tip ? r.tip[uiLang()] || r.tip.en || r.tip.it || "" : "", mode: (s && s.mode) || r.mode || "BlendSense", strain: !!r.strain && !s, pulp: r.pulp, how: r.how ? r.how[uiLang()] || r.how.en : "", source: r.source || (c.sec && c.sec.source) || "", vessel: s && /caraffa|pitcher|carafe|\bkan\b/i.test(s.container) ? "pitcher" : r.vessel || "cup" };
  }
  const ingredients = (c, m) => c.step ? c.step.add.map(a => fromStep(a, m)) : c.r.add.map(a => Array.isArray(a) ? fromProduct(a, m) : Object.assign(fromStep(a, m), { item: place(a.key), home: !!a.home, optional: !!a.optional }));
  const bought = c => { const v = (c.step || (c.r && c.sec) ? ingredients(c, 1) : []).filter(a => a.item && !a.home && !a.optional && findItem(a.item)); return { d: v.filter(a => checked[a.item]).length, t: v.length, miss: v.filter(a => !checked[a.item]) }; };

  /* ---------- shopping ---------- */
  function totals(entries){
    const m = new Map();
    entries.forEach(e => { const r = get(e.id); if (!r) return; const k = factor(r, e.vessel) * e.times;
      r.add.forEach(a => { const key = Array.isArray(a) ? a[0] : a.key, p = Array.isArray(a) ? P[key] : a; if (p.home) return;
        const o = m.get(key) || { key, p, first: r.id, users: [], n: 0, u: "", opt: true, txt: "" }; if (!o.users.includes(r.id)) o.users.push(r.id); o.opt = o.opt && !!(Array.isArray(a) ? a[4] && a[4].optional : a.optional);
        if (Array.isArray(a)){ const g = p.g && p.g[a[2]]; o.u = g ? "g" : a[2]; o.n += (g ? a[1] * g : a[1]) * k; } else { o.n += k; o.txt = o.txt || a.amount; }
        m.set(key, o); }); });
    return m;
  }
  function qty(o, l){
    const b = o.p.buy || {}; if (!o.u){   // a smoothie from a list: its amount is text. Whole pieces are rounded up, "a pezzi" stays out
      const v = String(o.txt).replace(/,\s.*$|\s*\(.*$/, ""), m = v.match(/^([\d.,]+|[¼⅓½⅔¾])\s*(g|ml)?$/), x = m && (FR.find(f => f[1] === m[1]) || [parseFloat(m[1].replace(",", "."))])[0] * o.n;
      return !m ? scale(v, o.n) : m[2] ? weight(x, m[2], l) : String(Math.ceil(x - .001));
    }
    if (b.pack){ const k = Math.ceil(o.n / b.pack - .001); return (k > 1 ? k + " x " : "") + b.label + " (" + weight(o.n, o.u, l) + ")"; }
    if (b.cup){ const U = window.LS_UI[l] || window.LS_UI.en, k = Math.ceil(o.n / b.cup - .001); return k === 1 ? U.smCup : U.smCups.replace("{n}", k); }
    if (b.jar) return (window.LS_UI[l] || window.LS_UI.en).smJar + " (" + amount(o.n, o.u, l) + ")";
    if (b.pkt) return (window.LS_UI[l] || window.LS_UI.en).smPkt + " (" + weight(o.n, o.u, l) + ")";
    if (b.bunch) return Math.ceil(o.n / b.bunch - .001) + " (" + num(Math.ceil(o.n - .001), l) + unit(o.u, l) + ")";
    return o.u === "pc" ? String(Math.ceil(o.n - .001)) : weight(o.n, o.u, l);
  }
  /* What a line of the shopping list already asks for, in unit u: "1 petite (75 g)" is 75 ml of milk. null when it can't be read */
  function reads(txt, p, u){
    const s = String(txt || ""), m = ((s.match(/\(([^)]*\d[^)]*)\)/) || [])[1] || s).trim().match(/^([\d.,]+|[¼⅓½⅔¾])\s*(.*)$/); if (!m) return null;
    const n = (FR.find(f => f[1] === m[1]) || [parseFloat(m[1].replace(",", "."))])[0], x = m[2].toLowerCase();
    const [k, v] = !x ? [1, "pc"] : /^kg\b/.test(x) ? [1000, "g"] : /^g\b/.test(x) ? [1, "g"] : /^ml\b/.test(x) ? [1, "ml"] : /^l\b/.test(x) ? [1000, "ml"] : /à café|cucchiain|tsp|teasp|koffiel|theel/.test(x) ? [1, "tsp"] : /à soupe|cucchiai|tbsp|tablesp|eetl/.test(x) ? [1, "tbsp"] : /^(branch|cost|stick|steng)/.test(x) ? [1, "stick"] : [0, ""];
    if (!v) return null; if (v === u || (u === "ml" && v === "g") || (u === "g" && v === "ml")) return n * k; return u === "g" && p.g && p.g[v] ? n * p.g[v] : null;
  }
  const sum = (base, o, l) => { const n = o.u ? reads(base, o.p, o.u) : null; return n === null ? [base, qty(o, l)].filter(Boolean).join(" + ") : qty(Object.assign({}, o, { n: n + o.n }), l); };
  const labels = x => ["it","en","fr","nl"].map(l => x[l]).concat(x.name, Object.values(x.tr || {})).filter(Boolean).map(norm);
  const hostOf = (l, p) => { const mine = labels(p); return l.sections.flatMap(s => s.items.filter(i => !i.id.startsWith("lib-") && (!i.when) && (!s.when))).find(i => labels(i).some(x => mine.includes(x)) || p.same && window.LS_fxKey(i) === p.fx); };
  function build(l, entries, ticks){
    const before = totals(l.smoothies || []), now = totals(entries), lang = L4(l.lang), mine = i => i.id.startsWith("lib-"), old = new Map(), changed = [];
    l.sections.forEach(s => s.items.forEach(i => { if (mine(i)) old.set(i.id, i); }));
    l.smoothies = entries.map(e => ({ id: e.id, times: e.times, vessel: e.vessel }));
    l.sections.forEach(s => { s.items = s.items.filter(i => !mine(i)); });
    l.sections = l.sections.filter(s => !s.id.startsWith("lib-") || s.items.length || entries.some(e => "lib-" + e.id === s.id));
    const hosts = new Map(), all = l.sections.flatMap(s => s.items);
    for (const o of now.values()){
      const h = all.find(i => i.mix && i.mix.key === o.key) || (old.has("lib-" + o.key) ? null : hostOf(l, o.p)); if (!h || (h.mix && h.mix.key !== o.key)) continue; let m = h.mix;
      if (m && h.qty !== m.shown){ hosts.set(o.key, { h, rest: 0 }); continue; }                              // its amount was changed by hand: leave it
      if (!ticks[h.id] && !old.has("lib-" + o.key)){ m = h.mix = { key: o.key, base: m ? m.base : h.qty, n: o.n }; h.qty = m.shown = sum(m.base, o, lang); m.extra = o.u ? amount(o.n, o.u, lang) : ""; }
      const got = m ? m.n : 0; hosts.set(o.key, { h, rest: Math.max(0, o.n - got) });
    }
    all.forEach(i => { if (i.mix && !now.has(i.mix.key)){ if (i.qty === i.mix.shown) i.qty = i.mix.base; delete i.mix; } });
    entries.forEach(e => {
      const r = get(e.id); if (!r) return; let s = l.sections.find(x => x.id === "lib-" + r.id);
      if (!s){ s = { id: "lib-" + r.id, items: [] }; const at = l.sections.findIndex(x => /^(basics|extras?)$/i.test(x.course || x.title)); l.sections.splice(at < 0 ? l.sections.length : at, 0, s); }
      const g = glasses(r, e.times, e.vessel);
      Object.assign(s, { course: "Smoothie", title: title(r), note: glassTxt(g) + (r.kcal ? ` - ${r.kcal} kcal` : ""), source: r.source || "", when: null, fx: "smoothie", color: r.color, uses: [] });
      const own = [];
      for (const o of now.values()){
        if (!o.users.includes(r.id)) continue; const id = "lib-" + o.key; const at = hosts.get(o.key), rest = at ? at.rest : o.n;
        if (at && at.h.mix) s.uses.push(at.h.id); if (rest < .001) continue; if (o.first !== r.id){ s.uses.push(id); continue; }
        const was = before.get(o.key), grew = !was || o.n > was.n + .001, had = old.get(id);
        if (was && !grew && !had) continue;                      // taken off by hand, and nothing more is needed
        if (had && was && Math.abs(o.n - was.n) < .001){ own.push(had); continue; }
        const p = o.p, tr = {}; if (p.tr) Object.assign(tr, p.tr); else ["it","en","fr","nl"].forEach(x => { if (x !== lang && p[x]) tr[x] = p[x]; });
        const also = at && at.h;
        const note = [p.tip === "freeze" ? t("smFreeze") : p.tip === "brew" ? t("smBrew") : p.tip && e.times > 1 ? t("smFreezeHalf") : p.pantry ? t("smPantry") : "", also ? t("smAlso", { x: also.qty || also.name }) : ""].filter(Boolean).join(" - ");
        own.push({ id, name: p[lang] || p.name, qty: qty(Object.assign({}, o, { n: rest }), lang), aisle: AISLE_ROW[p.aisle] ? AISLE_ROW[p.aisle].r[COL[lang]] : p.aisle || "", note, tr, when: null, fx: p.fx || "none", optional: o.opt });
        if (grew) changed.push(id);
      }
      s.items = own.concat(s.items);
    });
    return { changed, gone: [...old.keys()].filter(id => !l.sections.some(s => s.items.some(i => i.id === id))) };
  }
  function set(entries){ const r = build(list, entries, checked); r.changed.concat(r.gone).forEach(id => delete checked[id]); newPrize(); persist(); return r; }
  const entry = id => (list.smoothies || []).find(e => e.id === id && findSec("lib-" + id));
  const live = () => (list.smoothies || []).filter(e => findSec("lib-" + e.id));
  const add = (id, times, vessel) => set(live().filter(e => e.id !== id).concat({ id, times, vessel }));
  const remove = id => set(live().filter(e => e.id !== id));
  const preview = (r, times, vessel) => [...totals([{ id: r.id, times, vessel }]).values()].map(o => ({ name: o.p[uiLang()] || (o.p.tr && o.p.tr[uiLang()]) || o.p.name || o.p.en, qty: qty(o, L4(list.lang)), icon: o.p.icon || (window.LS_FX[o.p.fx] || {}).icon || "bag", on: (allItems().find(i => i.id === "lib-" + o.key) || hostOf(list, o.p) || {}).qty }));
  /* A newer version of the list: the amounts that the smoothies added go on the new lines */
  function remix(l, before){ const o = totals(l.smoothies); before.forEach(b => { const i = l.sections.flatMap(s => s.items).find(x => x.id === b.id), x = o.get(b.mix.key); if (!i || i.mix || !x) return; const m = Object.assign({}, b.mix, { base: i.qty }); i.qty = m.shown = sum(i.qty, Object.assign({}, x, { n: m.n }), L4(l.lang)); i.mix = m; }); }
  /* A list can ask for library smoothies: "smoothies": ["carota"] or [{ "id": "verde", "times": 7, "vessel": "pitcher" }] */
  const norml = v => { const seen = new Set(); return (Array.isArray(v) ? v : []).map(e => typeof e === "string" ? { id: e } : e).filter(e => e && get(e.id) && !seen.has(e.id) && seen.add(e.id)).map(e => ({ id: String(e.id), times: Math.min(14, Math.max(1, Math.round(+e.times) || 1)), vessel: e.vessel === "pitcher" ? "pitcher" : "cup" })); };
  function fill(l){ const want = l.smoothies.filter(e => !l.sections.some(s => s.id === "lib-" + e.id)); if (want.length){ const have = l.smoothies.filter(e => !want.includes(e)); l.smoothies = have; build(l, have.concat(want), {}); } return l; }

  /* Smoothies that come with an imported list stay in the library afterwards */
  function harvest(){
    if (!list.instructions) return []; const lib = saved(), fresh = [];
    list.instructions.steps.filter(isSmooStep).forEach(s => {
      const sec = findSec(s.section), nm = s.title || sec.title; if (known(sec, nm) || !s.add.length) return;
      const id = "my-" + norm(nm).replace(/[^a-z0-9]+/g, "-").slice(0, 40), at = lib.findIndex(r => r.id === id), its = s.add.map(a => findItem(a.item)).filter(Boolean).map(f => f.it);
      const r = { id, from: sec.id, type: sec.type || guessType(s, its), kind: "", color: sec.color, yield: 1, match: [], source: sec.source, title: { it: nm }, tip: { it: s.text }, mode: s.mode, vessel: /caraffa|pitcher|carafe|\bkan\b/i.test(s.container) ? "pitcher" : "cup",
        add: s.add.map(a => { const f = findItem(a.item), i = f && f.it; return i ? { key: i.id, name: i.name, tr: i.tr, aisle: aisleKey(i.aisle) || i.aisle, fx: window.LS_fxKey(i) || "", amount: a.amount, optional: i.optional, glass: a.glass } : { key: norm(a.name), name: a.name, amount: a.amount, home: true }; }) };
      r.yield = per(r.vessel); if (at < 0){ lib.push(r); fresh.push(nm); } else lib[at] = r;
    });
    put(K.library, lib); return fresh;
  }
  const forget = id => put(K.library, saved().filter(r => r.id !== id));
  return { live, set, all, get, title, cards, card, info, ingredients, bought, glasses, glassTxt, add, remove, entry, preview, norml, fill, remix, harvest, forget, isSmooStep, factor, guessType };
})();
