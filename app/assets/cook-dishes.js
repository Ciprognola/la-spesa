"use strict";
window.LS_DISH_COOK = (() => {
  const TEXT = `
@carbonara 25
boil|pot|~acqua/water, ~sale/salt|hi|Porta a bollore una pentola d'acqua salata per la pasta.|Bring a pot of salted water to the boil for the pasta.
cut|board|guanciale 150 g|strips|Togli la cotenna al guanciale. Taglialo a fette, poi a striscioline di circa 1 cm.|Cut the rind off the guanciale. Slice it, then cut it into strips of about 1 cm.
brown|board>pan|guanciale|10' med {croccante, non bruciato/crisp, not burnt}|Rosola il guanciale in una padella antiaderente a fiamma medio-alta. Tienilo d'occhio: se scurisce troppo diventa amaro.|Fry the guanciale in a non-stick pan over medium-high heat. Keep an eye on it: too dark and it turns bitter.
boil|pot|spaghetti 320 g|hi {al dente/al dente}|Intanto cuoci gli spaghetti nell'acqua bollente, per il tempo scritto sul pacco.|Meanwhile cook the spaghetti in the boiling water, for the time on the pack.
whisk|bowl|~tuorli/egg yolks=eggs 6 pc, pecorino 50 g, pepper|{crema liscia/a smooth cream}|In una ciotola sbatti a mano i tuorli con il pecorino grattugiato e tanto pepe.|In a bowl, whisk the yolks with the grated pecorino and plenty of pepper by hand.
move|pan>bowl 2|guanciale||Spegni il fuoco. Togli il guanciale e tienilo da parte: il suo grasso resta in padella.|Turn off the heat. Take out the guanciale and set it aside: its fat stays in the pan.
pour|pan|~acqua di cottura/pasta water||Versa in padella un mestolo di acqua di cottura della pasta.|Pour a ladle of pasta water into the pan.
toss|pot>pan|spaghetti|med|Scola la pasta direttamente in padella e saltala un momento nel suo condimento.|Drain the pasta straight into the pan and toss it for a moment.
mix|bowl>pan||off {cremosa/creamy}|Togli la padella dal fuoco, versa la crema di uova e mescola in fretta: lontano dal fuoco le uova non si strapazzano. Se è troppo densa, aggiungi poca acqua di cottura.|Take the pan off the heat, pour in the egg cream and stir quickly: away from the heat the eggs don't scramble. If it's too thick, add a little pasta water.
mix|bowl 2>pan|guanciale|off|Rimetti il guanciale e dai un'ultima mescolata.|Put the guanciale back and stir once more.
plate|pan>plate|||Servi subito, con altro pecorino e un pizzico di pepe.|Serve at once, with more pecorino and a pinch of pepper.
@amatriciana 35
boil|pot|~acqua/water, salt|hi|Metti a bollire l'acqua per la pasta e salala.|Bring the water for the pasta to the boil and salt it.
cut|board|guanciale 150 g|strips|Togli la cotenna al guanciale. Taglialo a fette di 1 cm, poi a listarelle di mezzo centimetro.|Cut the rind off the guanciale. Slice it 1 cm thick, then into strips of half a centimetre.
fry|board>pan|guanciale|7-8' low {grasso trasparente, carne croccante/clear fat, crisp meat}|Fai sciogliere il grasso a fuoco basso, senza olio, mescolando spesso.|Let the fat melt over low heat, without oil, stirring often.
deglaze|pan|whitewine 50 ml|hi {il vino è evaporato/the wine has evaporated}|Alza la fiamma, versa il vino e lascialo evaporare.|Turn up the heat, pour in the wine and let it evaporate.
move|pan>plate|guanciale||Togli il guanciale e tienilo da parte su un piatto. Il grasso resta in padella.|Set the guanciale aside on a plate. The fat stays in the pan.
simmer|pan|chilli 1 pc, peeledtom 400 g, salt|10' med|Nella stessa padella metti il peperoncino intero senza semi e i pelati sfilacciati a mano. Cuoci il sugo, regola di sale e alla fine togli il peperoncino.|In the same pan, add the whole chilli without its seeds and the tomatoes, torn by hand. Cook the sauce, season with salt and take out the chilli at the end.
boil|pot|spaghetti 320 g|hi {al dente/al dente}|Intanto cuoci gli spaghetti, per il tempo scritto sul pacco.|Meanwhile cook the spaghetti, for the time on the pack.
mix|plate>pan|guanciale||Rimetti il guanciale nel sugo e mescola.|Put the guanciale back into the sauce and stir.
toss|pot>pan|spaghetti|med|Scola la pasta nella padella e saltala in fretta. Se la vuoi più morbida, aggiungi un po' d'acqua di cottura.|Drain the pasta into the pan and toss it quickly. For a softer bite, add a little pasta water.
grate|plate 2|pecorino 75 g||Grattugia il pecorino.|Grate the pecorino.
plate|pan>plate|pecorino||Servi subito, con il pecorino sopra.|Serve at once, with the pecorino on top.
@cacioepepe 30
grate|bowl|pecorino 200 g||Grattugia fine il pecorino. Tienine da parte un po' per i piatti.|Grate the pecorino finely. Keep a little aside for the plates.
boil|pot|~acqua/water, spaghetti 320 g|hi {2-3 minuti prima del tempo sul pacco/2-3 minutes short of the time on the pack}|Porta a bollore circa metà dell'acqua che usi di solito, così è più ricca di amido. Salala poco e butta la pasta.|Boil about half the water you normally use, so it holds more starch. Salt it lightly and add the pasta.
crush|board|pepper||Pesta il pepe in grani con un batticarne, oppure macinalo grosso.|Crush the peppercorns with a meat mallet, or grind them coarsely.
toast|board>pan|pepper|low {profumato/fragrant}|Tosta il pepe in una padella larga a fuoco basso, mescolando.|Toast the pepper in a wide pan over low heat, stirring.
pour|pan|~acqua di cottura/pasta water|low|Aggiungi un paio di mestoli di acqua di cottura e continua a mescolare.|Add a couple of ladles of pasta water and keep stirring.
toss|pot>pan|spaghetti|med {pasta cotta, fondo quasi asciutto/pasta done, pan almost dry}|Scola la pasta in padella e finisci la cottura girandola con le pinze. Aggiungi acqua calda solo quando il fondo è quasi asciutto.|Move the pasta to the pan and finish cooking it, turning it with tongs. Add hot water only when the pan is almost dry.
whisk|bowl|~acqua di cottura/pasta water|{una pasta densa/a thick paste}|Poco prima di usarlo, sbatti il pecorino con un mestolo di acqua di cottura calda.|Just before you need it, whisk the pecorino with a ladle of hot pasta water.
toss|bowl>pan||off {cremosa/creamy}|Spegni il fuoco, unisci la crema di pecorino e gira senza fermarti. Regola con poca acqua o altro pecorino.|Turn off the heat, add the pecorino cream and toss without stopping. Adjust with a little water or more pecorino.
plate|pan>plate|||Servi subito, con il pecorino tenuto da parte e pepe appena macinato.|Serve at once, with the pecorino you kept and freshly ground pepper.
@pomodoro 80
fry|pan|oliveoil 30 ml, garlic 1 clove|2' hi|Scalda l'olio con l'aglio sbucciato e diviso a metà, senza il germe.|Heat the oil with the garlic, peeled, halved and without its germ.
simmer|pan|peeledtom 800 g, salt|60' low|Aggiungi i pelati e il sale. Copri e cuoci a fuoco dolcissimo per almeno un'ora, mescolando ogni tanto.|Add the tomatoes and salt. Cover and simmer over very low heat for at least an hour, stirring now and then.
mash|pan>bowl||{sugo liscio/a smooth sauce}|Togli l'aglio e passa i pomodori al passaverdure.|Take out the garlic and pass the tomatoes through a food mill.
simmer|bowl>pan|basil 1 bunch|low {pochi minuti/a few minutes}|Rimetti il sugo in padella a fuoco bassissimo con il basilico. Dopo pochi minuti spegni e tienilo al caldo. Tieni qualche foglia per i piatti.|Return the sauce to the pan over very low heat, with the basil. After a few minutes turn it off and keep it warm. Save a few leaves for the plates.
boil|pot|~acqua/water, spaghetti 320 g|hi {al dente/al dente}|Cuoci gli spaghetti in abbondante acqua salata, per il tempo scritto sul pacco.|Cook the spaghetti in plenty of salted water, for the time on the pack.
toss|pot>pan|spaghetti|hi|Scola la pasta nel sugo e saltala un momento a fuoco vivo.|Drain the pasta into the sauce and toss it briefly over high heat.
plate|pan>plate|basil||Servi con foglie di basilico fresco.|Serve with fresh basil leaves.
@arrabbiata 30
cut|board|parsley 1 bunch|chopped|Trita fine il prezzemolo e tienilo da parte.|Chop the parsley finely and set it aside.
cut|board 2|chilli 1 pc|rings|Taglia il peperoncino a rondelle sottili.|Slice the chilli into thin rounds.
fry|board 2>pan|garlic 1 clove, oliveoil|3-4' low|In una padella larga scalda un filo d'olio con l'aglio e il peperoncino.|In a large pan, warm a drizzle of oil with the garlic and chilli.
crush|bowl|peeledtom 420 g||Intanto schiaccia i pelati con una forchetta.|Meanwhile crush the tomatoes with a fork.
simmer|bowl>pan|salt|20' med {denso, non acquoso/thick, not watery}|Versa i pomodori in padella, sala e cuoci il sugo.|Add the tomatoes to the pan, salt them and cook the sauce.
boil|pot|~acqua/water, penne 320 g|hi {al dente/al dente}|Quando al sugo mancano circa 10 minuti, cuoci le penne in acqua salata bollente, per il tempo scritto sul pacco.|When the sauce has about 10 minutes left, cook the penne in boiling salted water, for the time on the pack.
toss|pot>pan|penne|1' med|Togli l'aglio dal sugo. Scola la pasta in padella e saltala bene.|Take the garlic out of the sauce. Drain the pasta into the pan and toss well.
garnish|pan>plate|parsley||Unisci il prezzemolo e servi subito.|Stir in the parsley and serve right away.
@aglioolio 15
cut|board|garlic 3 clove|slices|Sbuccia l'aglio, dividilo a metà, togli il germe e affettalo sottile.|Peel the garlic, halve it, take out the germ and slice it thinly.
cut|board|chilli 1 pc|chopped|Apri il peperoncino per il lungo, togli i semi a piacere e tritalo.|Split the chilli lengthways, remove as many seeds as you like and chop it.
cut|board 2|parsley 1 bunch|chopped|Lava, asciuga e trita fine il prezzemolo.|Wash, dry and finely chop the parsley.
boil|pot|~acqua/water, salt, spaghetti 320 g|hi {a tre quarti del tempo sul pacco/at three quarters of the time on the pack}|Cuoci gli spaghetti in acqua salata bollente.|Cook the spaghetti in boiling salted water.
fry|board>pan|oliveoil 70 ml|10' low {senza prendere colore/without browning}|Intanto scalda l'olio con aglio e peperoncino a fuoco medio-basso, mescolando spesso.|Meanwhile warm the oil with the garlic and chilli over medium-low heat, stirring often.
toss|pot>pan|spaghetti, ~acqua di cottura/pasta water|med {al dente/al dente}|Sposta la pasta in padella e finisci di cuocerla, aggiungendo poca acqua di cottura alla volta.|Move the pasta to the pan and finish cooking it, adding a little pasta water at a time.
toss|board 2>pan|parsley|off|Spegni il fuoco, unisci il prezzemolo e mescola.|Turn off the heat, add the parsley and toss.
plate|pan>plate|||Servi subito, con il fondo della padella.|Serve right away, with the juices from the pan.
@vongole 40
wash|bowl|clams 1000 g||Butta le vongole rotte o vuote. Battile sul tagliere: quelle che si aprono hanno sabbia. Poi sciacquale.|Throw away broken or empty clams. Tap them on a board: the ones that open hold sand. Then rinse them.
soak|bowl|~acqua/water, salt|120-180'|Lascia le vongole in acqua e sale grosso, così perdono la sabbia. Poi scolale e sciacquale di nuovo.|Leave the clams in water with coarse salt, so they lose their sand. Then drain and rinse them again.
fry|pan|oliveoil, garlic 1 clove|med {aglio dorato/golden garlic}|Scalda un po' d'olio con lo spicchio d'aglio intero.|Heat some oil with the whole garlic clove.
steam|bowl>pan|clams|hi {tutte aperte/all open}|Versa le vongole nella padella calda, copri e cuoci a fuoco vivo pochi minuti, scuotendo la padella. Spegni appena sono tutte aperte.|Tip the clams into the hot pan, cover and cook over high heat for a few minutes, shaking the pan. Turn it off as soon as they are all open.
cut|board|parsley 1 bunch|chopped|Trita fine il prezzemolo.|Chop the parsley finely.
drain|pan>colander|clams||Scola le vongole e tieni il loro sugo. Butta l'aglio e le vongole rimaste chiuse.|Drain the clams and keep their juice. Throw away the garlic and any clams that stayed shut.
boil|pot|~acqua/water, spaghetti 320 g|hi {a metà del tempo sul pacco/at half the time on the pack}|Cuoci gli spaghetti in acqua poco salata.|Cook the spaghetti in lightly salted water.
toss|pot>pan|spaghetti, ~sugo delle vongole/clam juice, ~acqua di cottura/pasta water, pepper|med {al dente/al dente}|Rimetti in padella il sugo delle vongole con la pasta, un mestolo di acqua di cottura e il pepe. Finisci la cottura, aggiungendo acqua se serve.|Put the clam juice back in the pan with the pasta, a ladle of pasta water and pepper. Finish cooking, adding water if needed.
toss|colander>pan|clams, parsley||Unisci le vongole e il prezzemolo e mescola un attimo.|Add the clams and parsley and toss briefly.
plate|pan>plate|||Servi subito.|Serve at once.
@tonno 15
boil|pot|~acqua/water, salt|hi|Metti a bollire l'acqua per la pasta e salala.|Bring the water for the pasta to the boil and salt it.
cut|board|onions 0.5 pc|slices|Affetta sottile la cipolla.|Slice the onion thinly.
fry|board>pan|oliveoil|low {morbida/soft}|Scalda l'olio e fai appassire la cipolla per qualche minuto, mescolando spesso.|Heat the oil and soften the onion for a few minutes, stirring often.
stir|pan|tuna 150 g|2' med|Scola il tonno dall'olio, spezzettalo con le mani e fallo rosolare con la cipolla.|Drain the tuna, break it up by hand and fry it with the onion.
crush|bowl|peeledtom 400 g||Schiaccia i pelati con una forchetta.|Crush the tomatoes with a fork.
simmer|bowl>pan|peeledtom|10'|Versali in padella e cuoci il sugo.|Add them to the pan and simmer the sauce.
boil|pot|spaghetti 320 g|hi {al dente/al dente}|Intanto cuoci gli spaghetti, per il tempo scritto sul pacco.|Meanwhile cook the spaghetti, for the time on the pack.
toss|pot>pan|spaghetti, pepper|med|Scola la pasta nella padella con il sugo. Pepa e mescola.|Drain the pasta into the pan with the sauce. Add pepper and toss.
garnish|pan>plate|basil 1 bunch|off|Spegni il fuoco, unisci il basilico fresco e servi.|Turn off the heat, add the fresh basil and serve.
@norma 85
cut|board|aubergines 1 pc|rings|Lava la melanzana, togli le punte e tagliala a fette tonde di circa 8 mm.|Wash the aubergine, trim the ends and cut it into rounds of about 8 mm.
rest|board>colander|aubergines, salt|15'|Metti le fette in uno scolapasta con il sale e lasciale spurgare per almeno 15 minuti.|Put the slices in a colander with salt and let them drain for at least 15 minutes.
cut|board 2|tomatoes 1500 g|halves|Lava i pomodori, togli il picciolo e tagliali a metà.|Wash the tomatoes, remove the stems and halve them.
simmer|board 2>pan|garlic 3 clove, basil 0.5 bunch, salt|30' low|Cuoci i pomodori con l'aglio, metà del basilico e un pizzico di sale, senza coperchio e senza acqua: la fanno da soli.|Cook the tomatoes with the garlic, half the basil and a pinch of salt, uncovered and without water: they release their own.
mash|pan>bowl||{salsa liscia/a smooth sauce}|Togli aglio e basilico, poi passa i pomodori al passaverdure.|Take out the garlic and basil, then pass the tomatoes through a food mill.
simmer|bowl>pan|garlic 1 clove, basil 0.25 bunch|40' low {densa/thick}|Rimetti la salsa sul fuoco con uno spicchio d'aglio e un ciuffo di basilico. Mescola ogni tanto.|Return the sauce to the heat with a garlic clove and a sprig of basil. Stir now and then.
deepfry|colander>pot|fryoil, aubergines|175° {dorate/golden}|Sciacqua le melanzane e asciugale bene. Friggile poche alla volta in olio a 170-180 °C e scolale su carta da cucina.|Rinse the aubergines and dry them well. Fry a few at a time in oil at 170-180 °C and drain them on kitchen paper.
boil|pot 2|~acqua/water, pasta 500 g|hi {al dente/al dente}|Cuoci la pasta in acqua salata, per il tempo scritto sul pacco.|Cook the pasta in salted water, for the time on the pack.
toss|pot 2>pan|pasta||Togli il basilico dalla salsa e aggiungi un cucchiaio dell'olio di frittura. Scola la pasta e saltala in fretta nel sugo.|Take the basil out of the sauce and add a spoonful of the frying oil. Drain the pasta and toss it quickly in the sauce.
grate|plate 2|saltedricotta 150 g||Grattugia la ricotta salata.|Grate the salted ricotta.
garnish|pan>plate|aubergines, saltedricotta, basil 0.25 bunch||Servi con le melanzane fritte, tanta ricotta salata e una foglia di basilico.|Serve with the fried aubergine, plenty of salted ricotta and a basil leaf.
@pesto 40|La ricetta originale è solo per il pesto: per la pasta segui il pacco.|The original recipe is only for the pesto: for the pasta, follow the pack.
wash|colander|basil 70 g||Stacca le foglie di basilico e sciacquale un attimo sotto l'acqua fredda.|Pick the basil leaves and rinse them briefly under cold water.
rest|colander>board|basil|{completamente asciutte/completely dry}|Asciuga le foglie su un panno, con delicatezza.|Dry the leaves gently on a cloth.
crush|bowl|garlic 2 clove|{una crema/a cream}|Sbuccia l'aglio, togli il germe e pestalo nel mortaio.|Peel the garlic, remove the germ and pound it in a mortar.
crush|bowl|pinenuts 30 g|{una pasta/a paste}|Aggiungi i pinoli e continua a pestare.|Add the pine nuts and keep pounding.
crush|board>bowl|basil, salt|{cremoso e uniforme/creamy and even}|Unisci il basilico e il sale grosso. Prima pesta, poi gira il pestello, raccogliendo quello che resta sui bordi.|Add the basil and coarse salt. Pound first, then grind in circles, scraping down the sides.
mix|bowl|pecorino 30 g, parmesan 50 g||Incorpora il pecorino a pezzetti, poi il Parmigiano.|Work in the pecorino in small pieces, then the Parmesan.
mix|bowl|oliveoil 70 ml|{cremoso/creamy}|Versa l'olio e gira ancora un momento.|Pour in the oil and stir a little longer.
boil|pot|~acqua/water, pasta 320 g|hi {al dente/al dente}|Cuoci la pasta in acqua salata, per il tempo scritto sul pacco. Tieni un po' della sua acqua.|Cook the pasta in salted water, for the time on the pack. Keep a little of its water.
toss|pot>bowl|pasta|off|Condisci la pasta lontano dal fuoco: il pesto non va scaldato. Allungalo con poca acqua di cottura.|Dress the pasta away from the heat: pesto shouldn't be cooked. Loosen it with a little pasta water.
plate|bowl>plate|||Servi subito.|Serve at once.
@lasagne 300|Nella ricetta la sfoglia è fatta in casa. Con quella comprata, guarda sulla confezione se va sbollentata.|The recipe makes its own pasta. With bought sheets, check the pack to see whether they need blanching.
cut|board|onions 110 g, celery 110 g, carrots 110 g|chopped|Trita fine cipolla, sedano e carota.|Chop the onion, celery and carrot finely.
cut|board 2|pancetta 270 g|chopped|Trita la pancetta.|Chop the pancetta.
fry|board 2>pot|oliveoil 6 tbsp|med {ben rosolata/well browned}|In una casseruola fai sciogliere la pancetta nell'olio.|In a casserole, let the pancetta melt in the oil.
stir|board>pot||low {morbide, senza bruciare/soft, not burnt}|Aggiungi il trito e fallo appassire piano, mescolando spesso.|Add the chopped vegetables and soften them slowly, stirring often.
brown|pot|mincebeef 700 g|10' hi {asciutta e sfrigolante/dry and sizzling}|Alza la fiamma, aggiungi la carne e mescola bene.|Turn up the heat, add the mince and stir well.
deglaze|pot|redwine 110 ml|hi {non si sente più l'alcol/no smell of alcohol left}|Sfuma con il vino e lascialo evaporare del tutto.|Pour in the wine and let it evaporate completely.
simmer|pot|tompaste 2 tbsp, passata 350 g, stock 350 ml, salt, pepper|120' low {arancione scuro e cremoso/dark orange and creamy}|Unisci concentrato, passata e brodo caldo. Copri e cuoci piano per 2 ore. A metà cottura regola di sale e pepe.|Add the tomato paste, passata and warm stock. Cover and simmer gently for 2 hours. Season halfway through.
heat|pot 2|milk 800 ml|{caldo, senza bollire/hot, not boiling}|Scalda il latte.|Warm the milk.
melt|pot 3|butter 50 g, flour 50 g|{dorato/golden}|In un altro pentolino sciogli il burro, versa la farina in un colpo solo e cuoci qualche minuto.|In another pan, melt the butter, add the flour all at once and cook for a few minutes.
whisk|pot 2>pot 3|nutmeg, salt|{cremosa ma fluida/creamy but runny}|Versa il latte caldo in tre volte, mescolando con la frusta. Insaporisci con sale e noce moscata. Copri la besciamella con la pellicola a contatto.|Add the hot milk in three goes, whisking. Season with salt and nutmeg. Cover the surface of the béchamel with cling film.
preheat|oven||170°|Scalda il forno statico.|Heat the oven, without fan.
layer|pot 3>dish|~besciamella/béchamel, ~ragù/ragù, lasagnesheets 250 g, parmesan 150 g||Nella pirofila (30×20 cm) stendi un velo di besciamella e uno di ragù. Poi pasta, besciamella, ragù e Parmigiano, per 6 strati di pasta.|In a dish (30×20 cm), spread a thin layer of béchamel and one of ragù. Then pasta, béchamel, ragù and Parmesan, for 6 layers of pasta.
sprinkle|dish|||Copri l'ultimo strato con il ragù rimasto, il resto del Parmigiano e qualche fiocchetto di burro.|Cover the last layer with the remaining ragù, the rest of the Parmesan and a few knobs of butter.
bake|dish||40' 170°|Cuoci in forno statico.|Bake without fan.
cool|dish|||Lasciala intiepidire un po' prima di servirla.|Let it cool a little before serving.
@ragu 160|La ricetta originale è solo per il ragù: per la pasta segui la confezione.|The original recipe is only for the sauce: for the pasta, follow the pack.
cut|board|onions 60 g, celery 60 g, carrots 60 g|chopped|Trita fine cipolla, sedano e carota.|Chop the onion, celery and carrot finely.
cut|board 2|pancetta 150 g|chopped|Trita fine la pancetta.|Chop the pancetta finely.
fry|board 2>pot|oliveoil 3 tbsp|med {sciolta e sfrigolante/melted and sizzling}|In una casseruola scalda l'olio e fai sciogliere la pancetta, mescolando spesso.|Heat the oil in a casserole and let the pancetta melt, stirring often.
stir|board>pot||low {morbide, senza colore/soft, not browned}|Aggiungi il trito e fallo appassire lentamente.|Add the chopped vegetables and soften them slowly.
brown|pot|mincebeef 400 g|10' hi|Alza la fiamma, aggiungi la carne e mescola bene.|Turn up the heat, add the mince and stir well.
deglaze|pot|redwine 100 ml|hi {l'alcol è evaporato/the alcohol is gone}|Versa il vino e lascialo evaporare.|Pour in the wine and let it evaporate.
simmer|pot|tompaste 1 tbsp, passata 200 g, stock 200 ml, salt, pepper|120' low {arancione scuro, ricco e cremoso/dark orange, rich and creamy}|Unisci concentrato, passata e brodo caldo. Copri e cuoci piano per 2 ore, mescolando ogni tanto. A metà regola di sale e pepe. Se asciuga, aggiungi brodo.|Add the tomato paste, passata and warm stock. Cover and simmer gently for 2 hours, stirring now and then. Season halfway. If it dries out, add stock.
boil|pot 2|~acqua/water, freshpasta 400 g|hi {al dente/al dente}|Cuoci le tagliatelle in acqua salata, per il tempo scritto sulla confezione.|Cook the tagliatelle in salted water, for the time on the pack.
toss|pot 2>pot|freshpasta||Scola la pasta e condiscila con il ragù.|Drain the pasta and toss it with the ragù.
plate|pot>plate|||Servi subito.|Serve at once.
@risottomilanese 60|La ricetta fa il brodo in casa con ossa e midollo: qui il brodo è comprato, quindi non serve il midollo.|The recipe makes its own stock with bones and marrow: here the stock is bought, so there is no marrow.
heat|pot|beefstock 1000 ml||Scalda il brodo e tienilo caldo.|Heat the stock and keep it hot.
cut|board|onions 1 pc|chopped|Trita la cipolla.|Chop the onion.
melt|pan|butter 40 g|low|In una padella larga sciogli metà del burro a fuoco basso.|In a wide pan, melt half the butter over low heat.
stir|board>pan||low {morbida/soft}|Fai appassire la cipolla nel burro.|Soften the onion in the butter.
toast|pan|risottorice 320 g|3-4' med {chicchi caldi al tatto/grains hot to the touch}|Aggiungi il riso e tostalo, mescolando spesso.|Add the rice and toast it, stirring often.
deglaze|pan|whitewine 50 ml|{evaporato del tutto/fully evaporated}|Sfuma con il vino bianco.|Pour in the white wine.
simmer|pan|~brodo caldo/hot stock|11-13' med|Aggiungi un mestolo di brodo caldo alla volta, quando il riso ha assorbito quello di prima.|Add the hot stock one ladle at a time, when the rice has absorbed the last one.
mix|bowl|saffron 2 sachet, ~brodo caldo/hot stock||Intanto sciogli lo zafferano in poco brodo.|Meanwhile dissolve the saffron in a little stock.
simmer|bowl>pan||5' med|A circa 5 minuti dalla fine unisci lo zafferano e continua con il brodo. In tutto il riso cuoce 16-18 minuti.|About 5 minutes before the end, add the saffron and carry on with the stock. The rice cooks for 16-18 minutes in all.
mix|pan|butter 40 g, parmesan 80 g, salt, pepper|off {all'onda/loose and wavy}|Spegni il fuoco. Unisci il resto del burro freddo, il Parmigiano grattugiato e un goccio di brodo. Regola di sale e pepe.|Turn off the heat. Stir in the rest of the butter, cold, the grated Parmesan and a splash of stock. Season.
plate|pan>plate|||Servi subito.|Serve at once.
@risottofunghi 45
heat|pot|stock 1000 ml||Scalda il brodo e tienilo caldo.|Heat the stock and keep it hot.
wash|board|freshporcini 400 g||Raschia il gambo dei porcini con un coltellino e puliscili con un panno umido. Sciacquali solo se sono molto sporchi.|Scrape the stems of the porcini with a small knife and wipe them with a damp cloth. Rinse them only if they are very dirty.
cut|board|~porcini/porcini|slices|Tagliali a fette di 7-8 mm.|Cut them into slices of 7-8 mm.
fry|pan|oliveoil 2 tbsp, garlic 1 clove|med|Scalda l'olio con lo spicchio d'aglio schiacciato.|Warm the oil with the crushed garlic clove.
brown|board>pan|pepper, salt|10' hi {ben coloriti/well coloured}|Alza la fiamma e rosola i funghi. Pepa durante la cottura e sala alla fine, poi mettili da parte.|Turn up the heat and brown the mushrooms. Add pepper while they cook and salt at the end, then set them aside.
cut|board 2|onions 1 pc, parsley 1 bunch|chopped|Trita fine la cipolla e il prezzemolo.|Chop the onion and the parsley finely.
stir|board 2>pot 2|onions, butter 30 g|10-15' low {trasparente/translucent}|In un tegame sciogli metà del burro e fai appassire la cipolla. Se serve, aggiungi un mestolo di brodo.|In a saucepan, melt half the butter and soften the onion. Add a ladle of stock if needed.
toast|pot 2|risottorice 320 g|2' {quasi trasparente/almost translucent}|Aggiungi il riso e tostalo.|Add the rice and toast it.
simmer|pot 2|~brodo caldo/hot stock|med {molto al dente/very al dente}|Aggiungi il brodo un mestolo alla volta, mescolando spesso. Deve sobbollire sempre, senza fiamma troppo forte.|Add the stock one ladle at a time, stirring often. Keep it bubbling, over a moderate flame.|La pagina non dà il tempo del riso: assaggialo. / The page gives no time for the rice: taste it.
mix|pan>pot 2|||Qualche minuto prima della fine unisci i funghi. Regola di sale e pepe.|A few minutes before the end, add the mushrooms. Season.
mix|pot 2|butter 30 g, parmesan 50 g|off {all'onda/loose and wavy}|A fuoco spento unisci il resto del burro freddo e il Parmigiano. Se serve, aggiungi un mestolo di brodo.|Off the heat, stir in the rest of the butter, cold, and the Parmesan. Add a ladle of stock if needed.
garnish|pot 2>plate|parsley||Cospargi di prezzemolo e servi.|Sprinkle with parsley and serve.
@gnocchi 70
boil|pot|~acqua/water, potatoes 1000 g|30-40' {la forchetta entra facilmente/a fork goes in easily}|Lava le patate e lessale con la buccia.|Wash the potatoes and boil them in their skins.
simmer|pan|oliveoil, garlic 1 clove, passata 600 g, basil 1 bunch, salt|30' low|Per il sugo metti in padella olio, aglio intero, passata, sale e basilico. Copri e cuoci a fuoco medio-basso.|For the sauce, put oil, the whole garlic clove, passata, salt and basil in a pan. Cover and cook over medium-low heat.
mash|pot>board|potatoes, flour 300 g||Fai una fontana con la farina. Schiaccia le patate ancora calde al centro, con lo schiacciapatate.|Make a well in the flour. Press the hot potatoes into the middle with a ricer.
knead|board|eggs 1 pc, salt|{uniforme e morbido, non appiccicoso/even and soft, not sticky}|Aggiungi l'uovo e un pizzico di sale. Impasta in fretta e copri con un panno pulito.|Add the egg and a pinch of salt. Knead quickly and cover with a clean cloth.
shape|board>tray|||Forma dei filoncini di 2-3 cm e tagliali a tocchetti. Se vuoi le righe, passali sui rebbi di una forchetta. Appoggiali su un vassoio infarinato.|Roll ropes 2-3 cm thick and cut them into pieces. For ridges, roll them over the tines of a fork. Lay them on a floured tray.
move|pan>bowl|||Togli l'aglio dal sugo. Versane la maggior parte in una ciotola grande e tieni il resto per la pirofila.|Take the garlic out of the sauce. Pour most of it into a large bowl and keep the rest for the baking dish.
simmer|tray>pot|~acqua/water|{vengono a galla/they float}|Cuoci gli gnocchi in 2-3 volte in acqua salata che bolle piano. Scolali con la schiumarola.|Cook the gnocchi in 2-3 batches in gently boiling salted water. Lift them out with a slotted spoon.
mix|pot>bowl|||Mettili nel sugo e mescola con delicatezza.|Put them into the sauce and stir gently.
layer|bowl>dish|mozzarella 250 g, parmesan 70 g||Nella pirofila stendi il sugo tenuto da parte e un filo d'olio. Fai due strati di gnocchi, ognuno con mozzarella a cubetti e Parmigiano.|Spread the reserved sauce and a drizzle of oil in the dish. Make two layers of gnocchi, each with diced mozzarella and Parmesan.
bake|dish||5' 250° {formaggio sciolto/melted cheese}|Cuoci in forno statico già caldo, con il grill acceso.|Bake in a hot oven without fan, with the grill on.
plate|dish>plate|||Servi ben caldi.|Serve hot.
@pastaefagioli 125
soak|bowl|~acqua/water, borlotti 200 g|720'|Metti i fagioli secchi in ammollo per tutta la notte, circa 12 ore.|Soak the dried beans overnight, for about 12 hours.
simmer|bowl>pot|borlotti, ~acqua/water, bayleaves|80'|Sciacqua i fagioli. Cuocili in abbondante acqua con l'alloro, contando dal bollore. Tieni l'acqua di cottura.|Rinse the beans. Cook them in plenty of water with the bay leaves, counting from the boil. Keep the cooking water.
cut|board|onions 30 g, celery 30 g, carrots 30 g|chopped|Trita fine cipolla, sedano e carota. Sbuccia l'aglio.|Chop the onion, celery and carrot finely. Peel the garlic.
cut|board 2|rawham 80 g, lardo 80 g|strips|Taglia a listarelle il prosciutto e il lardo.|Cut the ham and the lardo into strips.
stir|board>pot 2|oliveoil, garlic 1 clove|5'|In una casseruola scalda un filo d'olio e fai soffriggere l'aglio con il trito.|In a casserole, heat a little oil and fry the garlic with the chopped vegetables.
brown|board 2>pot 2||2'|Aggiungi prosciutto e lardo.|Add the ham and lardo.
simmer|pot>pot 2|borlotti, passata 250 g, salt, pepper, ~acqua dei fagioli/bean water|20' med|Unisci i fagioli scolati, circa metà della loro acqua e la passata. Sala poco e pepa.|Add the drained beans, about half of their water and the passata. Salt lightly and add pepper.
blend|pot 2>bowl 2|borlotti||Togli due mestoli di fagioli e frullali fino a una crema.|Take out two ladles of beans and blend them to a cream.
simmer|pot 2|smallpasta 320 g, ~acqua dei fagioli/bean water|med {al dente/al dente}|Butta la pasta nella pentola e coprila con altra acqua dei fagioli. Mescola ogni tanto e segui il tempo sul pacco.|Add the pasta to the pot and cover it with more bean water. Stir now and then and follow the time on the pack.
rest|bowl 2>pot 2|rosemary 1 sprig|2'|Unisci la crema di fagioli e il rosmarino tritato. Spegni, copri e lascia riposare.|Stir in the bean cream and chopped rosemary. Turn off the heat, cover and let it rest.
plate|pot 2>plate|||Servi con altro pepe.|Serve with more pepper.
@pastaececi 50
cut|board|carrots 1 pc, onions 1 pc, celery 1 stick|chopped|Trita fine carota, cipolla e sedano.|Chop the carrot, onion and celery finely.
cut|board 2|pancetta 100 g, rosemary 1 sprig|strips|Togli la cotenna alla pancetta e tienila. Taglia il resto a listarelle. Trita il rosmarino e lascia qualche ago intero.|Cut the rind off the pancetta and keep it. Cut the rest into strips. Chop the rosemary and leave a few needles whole.
stir|board>pot|oliveoil|{qualche minuto/a few minutes}|In una casseruola scalda un filo d'olio e fai soffriggere il trito.|In a casserole, heat a drizzle of oil and fry the chopped vegetables.
brown|board 2>pot||{ben rosolata/well browned}|Aggiungi la cotenna, la pancetta e il rosmarino.|Add the rind, the pancetta and the rosemary.
deglaze|pot|whitewine 50 ml, salt, pepper|{evaporato del tutto/fully evaporated}|Sfuma con il vino, poi sala e pepa.|Pour in the wine, then add salt and pepper.
simmer|pot|chickpeas 500 g, passata 250 g|15'|Unisci i ceci scolati e la passata.|Add the drained chickpeas and the passata.
boil|pot 2|~acqua/water, smallpasta 320 g|hi {molto al dente/very al dente}|Intanto cuoci la pasta in acqua salata e scolala qualche minuto prima. Tieni la sua acqua.|Meanwhile cook the pasta in salted water and drain it a few minutes early. Keep its water.
mix|pot|tompaste 1 tsp, ~acqua di cottura/pasta water||Unisci il concentrato e un mestolo di acqua di cottura. Togli la cotenna.|Stir in the tomato paste and a ladle of pasta water. Take out the rind.
blend|pot>bowl|chickpeas|{cremosi/creamy}|Frulla circa un terzo dei ceci, poi rimettili nella casseruola.|Blend about a third of the chickpeas, then put them back into the casserole.
simmer|pot 2>pot|smallpasta, ~crema di ceci/chickpea cream|{pasta cotta/pasta done}|Scola la pasta nella casseruola e finisci di cuocerla nel sugo, con altra acqua se serve.|Drain the pasta into the casserole and finish cooking it in the sauce, with more water if needed.
garnish|pot>plate|||Servi subito, con qualche ago di rosmarino e pepe.|Serve at once, with a few rosemary needles and pepper.
@minestrone 80
wash|bowl|pumpkin 250 g, courgettes 150 g, cauliflower 300 g, leeks 150 g, potatoes 330 g, tomatoes 350 g||Lava e asciuga tutte le verdure.|Wash and dry all the vegetables.
cut|board|pumpkin, potatoes, cauliflower|cubes|Taglia zucca e patate a cubetti di circa 1 cm e il cavolfiore a cimette.|Cut the pumpkin and potatoes into 1 cm cubes and the cauliflower into florets.
cut|board 2|courgettes, tomatoes|cubes|Taglia a dadini zucchine e pomodori e tienili da parte.|Dice the courgettes and tomatoes and set them aside.
cut|board 3|leeks, onions 80 g, carrots 80 g, celery 60 g|chopped|Affetta sottile il porro. Trita fine cipolla, carote e sedano.|Slice the leek thinly. Chop the onion, carrots and celery finely.
stir|board 3>pot|oliveoil 50 ml|10' low {morbide/soft}|In una pentola grande fai appassire il trito nell'olio, con il coperchio, mescolando spesso.|In a large pot, soften the chopped vegetables in the oil, covered, stirring often.
simmer|board>pot|borlotti 200 g, rosemary 1 sprig, bayleaves, ~acqua/water|25-30'|Lega rosmarino e alloro con lo spago. Uniscili con zucca, patate, cavolfiore e borlotti. Copri d'acqua e cuoci con il coperchio, contando dal bollore.|Tie the rosemary and bay together with string. Add them with the pumpkin, potatoes, cauliflower and beans. Cover with water and cook with the lid on, counting from the boil.
simmer|board 2>pot|freshpeas 200 g, salt, pepper|5-10'|Unisci zucchine, piselli e pomodori. Aggiungi acqua se lo vuoi più liquido, sala e pepa.|Add the courgettes, peas and tomatoes. Add water if you like it thinner, then salt and pepper.
plate|pot>plate|||Togli le erbe legate. Servi con un filo d'olio e pepe.|Take out the tied herbs. Serve with a drizzle of oil and pepper.
@vellutata 50
cut|board|pumpkin 1500 g|cubes|Pulisci la zucca e taglia la polpa a cubetti. Te ne serve circa due terzi del peso.|Clean the pumpkin and cube the flesh. About two thirds of the weight is left.
cut|board 2|leeks 150 g|rings|Affetta i porri a rondelle.|Slice the leeks into rounds.
heat|pot 2|stock 800 ml||Scalda il brodo.|Heat the stock.
stir|board 2>pot|oliveoil|low {ben rosolati/well browned}|In una casseruola fai rosolare i porri nell'olio per qualche minuto. Se serve, aggiungi un mestolo di brodo.|In a casserole, fry the leeks in oil for a few minutes. Add a ladle of stock if needed.
simmer|board>pot|~brodo caldo/hot stock|25-30' {zucca morbidissima/very soft pumpkin}|Unisci la zucca e falla insaporire qualche minuto. Coprila con il brodo caldo e cuoci, mescolando spesso.|Add the pumpkin and stir for a few minutes. Cover it with hot stock and cook, stirring often.
season|pot|salt, pepper, nutmeg||Regola di sale, pepe e un pizzico di noce moscata.|Season with salt, pepper and a pinch of nutmeg.
blend|pot|cream 100 ml|{liscia e vellutata/smooth and velvety}|Unisci quasi tutta la panna e frulla con il minipimer.|Add almost all the cream and blend with a hand blender.
cut|board|hazelnuts 80 g|chopped|Trita grossolanamente le nocciole.|Chop the hazelnuts roughly.
toast|board>pan|rosemary 2 sprig|{qualche minuto/a few minutes}|Tostale in padella con il rosmarino e un filo d'olio.|Toast them in a pan with the rosemary and a drizzle of oil.
garnish|pot>plate|~nocciole tostate/toasted hazelnuts, ~panna/cream||Servi con la panna tenuta da parte, le nocciole e qualche ago di rosmarino.|Serve with the cream you kept, the hazelnuts and a few rosemary needles.
@parmigiana 140
cut|board|onions 1 pc|cubes|Taglia la cipolla a cubetti.|Dice the onion.
stir|board>pan|oliveoil|2' low|Soffriggi la cipolla in un po' d'olio, mescolando spesso.|Fry the onion in a little oil, stirring often.
simmer|pan|passata 1000 g, salt, basil 0.5 bunch|45-50' low|Unisci passata, sale e metà del basilico. Sciacqua la bottiglia con poca acqua e versa anche quella. Cuoci il sugo a fuoco basso.|Add the passata, salt and half the basil. Rinse the bottle with a little water and add that too. Simmer over low heat.
cut|board|mozzarella 500 g|cubes|Taglia la mozzarella a cubetti.|Cut the mozzarella into cubes.
cut|board 2|aubergines 1700 g|slices|Lava e spunta le melanzane. Tagliale per il lungo a fette di 4-5 mm e asciugale con carta da cucina.|Wash and trim the aubergines. Slice them lengthways, 4-5 mm thick, and pat them dry.
deepfry|board 2>pot|fryoil|170° {appena dorate/just golden}|Friggile poche alla volta e scolale su carta da cucina.|Fry a few at a time and drain them on kitchen paper.
layer|dish|~sugo/sauce, ~melanzane fritte/fried aubergines, mozzarella, parmesan 150 g, basil 0.5 bunch||In una pirofila (20×30 cm) stendi un po' di sugo. Fai strati di melanzane, sugo, mozzarella, Parmigiano e basilico, fino a finire le melanzane.|Spread a little sauce in a dish (20×30 cm). Layer aubergines, sauce, mozzarella, Parmesan and basil until the aubergines are used up.
sprinkle|dish|~mozzarella e Parmigiano rimasti/the rest of the cheese||Finisci con il resto della mozzarella e del Parmigiano.|Finish with the rest of the mozzarella and Parmesan.
bake|dish||30' 200°|Cuoci in forno statico già caldo.|Bake in a hot oven without fan.
rest|dish||15-20'|Lasciala riposare prima di servirla.|Let it rest before serving.
@saltimbocca 20
pound|board|veal 560 g||Batti le fettine fino a circa mezzo centimetro.|Pound the slices to about half a centimetre.
layer|board|rawham 80 g, sage 8 leaf||Metti su ogni fettina una fetta di prosciutto e una foglia di salvia. Fermale con uno stecchino.|Top each slice with a slice of ham and a sage leaf. Hold them with a toothpick.
coat|board|flour 100 g||Infarina solo il lato senza prosciutto e scuoti la farina in eccesso.|Flour only the side without ham and shake off the excess.
melt|pan|butter 100 g, oliveoil 50 ml||Sciogli il burro in una padella grande, poi aggiungi l'olio.|Melt the butter in a large pan, then add the oil.
fry|board>pan|veal|3' med {dorate sotto/golden underneath}|Cuoci le fettine poche alla volta, con il prosciutto in alto, senza toccarle.|Cook a few slices at a time, ham side up, without moving them.
flip|pan||1' med|Girale e cuocile sull'altro lato.|Turn them and cook the other side.
deglaze|pan|whitewine 60 ml|{evaporato/evaporated}|Sfuma con il vino, lascialo evaporare e spegni.|Pour in the wine, let it evaporate and turn off the heat.
plate|pan>plate|pepper, salt||Togli gli stecchini. Servi con il fondo di cottura e una macinata di pepe. Assaggia prima di salare: il prosciutto è già salato.|Remove the toothpicks. Serve with the pan juices and some pepper. Taste before you add salt: the ham is already salty.
@scaloppine 20
pound|board|veal 430 g||Metti le fettine tra due fogli di carta forno e battile con decisione, senza romperle.|Put the slices between two sheets of baking paper and pound them firmly, without tearing them.
coat|board>plate|flour||Infarinale e scuoti la farina in eccesso.|Flour them and shake off the excess.
melt|pan|butter 40 g|low|Sciogli il burro in una padella larga a fuoco basso.|Melt the butter in a wide pan over low heat.
brown|plate>pan||2' med {dorate/golden}|Alza un po' la fiamma e rosola le fettine da un lato.|Turn the heat up a little and brown the slices on one side.
flip|pan|salt, pepper|2' med {dorate/golden}|Girale, rosola l'altro lato, poi sala e pepa.|Turn them, brown the other side, then add salt and pepper.
squeeze|bowl|lemons 1 pc||Spremi il limone.|Squeeze the lemon.
deglaze|bowl>pan||2' low {sugo addensato/thickened sauce}|Abbassa la fiamma e versa il succo di limone.|Lower the heat and pour in the lemon juice.
plate|pan>plate|||Servi subito.|Serve at once.
@cotoletta 45
pound|board|vealcutlet 1000 g||Taglia la carne in una costoletta a testa. Battile appena, per pareggiarle senza assottigliarle.|Cut the meat into one cutlet each. Pound them lightly, to even them out without thinning them.
crack|bowl|eggs 4 pc||Sbatti leggermente le uova.|Beat the eggs lightly.
coat|board>plate|vealcutlet, breadcrumbs 300 g, ~uova sbattute/beaten eggs||Passa le costolette nel pangrattato, poi nell'uovo e ancora nel pangrattato, premendo bene. Ripeti uovo e pangrattato una seconda volta.|Coat the cutlets in breadcrumbs, then egg, then breadcrumbs again, pressing well. Repeat egg and breadcrumbs once more.
cut|board 2|potatoes 500 g|slices|Lava bene le patate e tagliale a fette di 2-3 mm. Mettile in una ciotola d'acqua.|Scrub the potatoes and slice them 2-3 mm thick. Put them in a bowl of water.
boil|board 2>pot|~acqua/water, salt|1.5'|Sbollenta le patate in acqua salata. Scolale, raffreddale sotto l'acqua fredda e asciugale.|Blanch the potatoes in salted water. Drain, cool under cold water and dry them.
brown|pot>pan|potatoes, butter 100 g, garlic 1 clove, rosemary 1 sprig|hi {dorate/golden}|Salta le patate in un quarto del burro (meglio chiarificato), con l'aglio schiacciato e il rosmarino.|Fry the potatoes in a quarter of the butter (clarified is best), with the crushed garlic and rosemary.
fry|plate>pan 2|butter 300 g|4' med {dorate/golden}|Sciogli il resto del burro in una padella grande, senza farlo fumare. Metti le costolette.|Melt the rest of the butter in a large pan, without letting it smoke. Add the cutlets.
flip|pan 2||4' med {dorate fuori, rosa dentro/golden outside, pink inside}|Girale e versa il burro caldo sull'osso con un cucchiaio.|Turn them and spoon the hot butter over the bone.|Il tempo dipende dallo spessore. / The time depends on the thickness.
season|pan|salt, pepper||Sala e pepa le patate. Asciugale con carta da cucina e togli l'aglio.|Season the potatoes. Pat them dry with kitchen paper and remove the garlic.
plate|pan 2>plate|~patate/potatoes||Asciuga le costolette, salale e servile calde con le patate.|Pat the cutlets dry, salt them and serve hot with the potatoes.
@cacciatora 70
cut|board|carrots 1 pc, onions 1 pc, celery 1 stick|chopped|Trita fine carota, cipolla e sedano.|Chop the carrot, onion and celery finely.
cut|board 2|chicken 1200 g|pieces|Taglia il pollo in 8 pezzi, se non lo è già.|Cut the chicken into 8 pieces, if it isn't already.
brown|board 2>pan|oliveoil, salt, pepper|6' med {una crosticina/a crust}|Scalda l'olio in una padella larga. Rosola il pollo dal lato della pelle senza muoverlo, poi sala e pepa.|Heat the oil in a wide pan. Brown the chicken skin side down without moving it, then add salt and pepper.
flip|pan||med {dorato/golden}|Gira i pezzi, sala e rosola anche l'altro lato.|Turn the pieces, salt them and brown the other side too.
deglaze|pan|redwine 100 ml|{l'alcol è evaporato/the alcohol is gone}|Sfuma con il vino rosso.|Pour in the red wine.
move|pan>dish|chicken||Togli il pollo e coprilo con la pellicola.|Take out the chicken and cover it with cling film.
stir|board>pan|garlic 1 clove, rosemary 1 sprig|10' low|Nella stessa padella fai stufare il trito con l'aglio e il rosmarino.|In the same pan, soften the chopped vegetables with the garlic and rosemary.
simmer|dish>pan|chicken, peeledtom 400 g|30' low|Rimetti il pollo e aggiungi i pelati. Copri e cuoci a fuoco basso.|Return the chicken and add the tomatoes. Cover and cook over low heat.|Controlla che il pollo sia cotto fino all'osso: la pagina non dice come. / Check that the chicken is cooked to the bone: the page doesn't say how.
cut|board|parsley 1 bunch|chopped|Intanto trita il prezzemolo.|Meanwhile chop the parsley.
garnish|board>pan|parsley|off|Spegni, togli aglio e rosmarino e unisci il prezzemolo. Servi caldo.|Turn off the heat, remove the garlic and rosemary and stir in the parsley. Serve hot.
@polloforno 65
preheat|oven||230°|Scalda il forno statico.|Heat the oven, without fan.
season|dish|chickenthighs 870 g, oliveoil, salt, pepper||Condisci le cosce con olio, sale e pepe.|Rub the chicken with oil, salt and pepper.
peel|board|potatoes 850 g||Sbuccia le patate.|Peel the potatoes.
cut|board|~patate/potatoes|wedges|Taglia ogni patata in 8 spicchi.|Cut each potato into 8 wedges.
season|board>tray|||Mettili su una teglia con carta forno e condiscili con olio, sale e pepe.|Put them on a tray lined with baking paper and season with oil, salt and pepper.
sprinkle|dish>tray|thyme 3 sprig, rosemary 3 sprig, paprika 2 tsp||Aggiungi il pollo, il timo, il rosmarino e la paprika.|Add the chicken, thyme, rosemary and paprika.
bake|tray||20' 230°|Cuoci in forno statico.|Bake without fan.
bake|tray||20' 230°|Gira le cosce, mescola le patate e continua la cottura.|Turn the chicken, stir the potatoes and carry on.
bake|tray||5' 230°|Mescola di nuovo le patate e finisci in modalità ventilata.|Stir the potatoes again and finish with the fan on.|Taglia vicino all'osso: il succo deve essere chiaro. La pagina non lo dice. / Cut near the bone: the juices should run clear. The page doesn't mention it.
plate|tray>plate|||Servi subito.|Serve at once.
@salsicciapatate 60
cut|board|potatoes 500 g|wedges|Lava le patate e tagliale a spicchi.|Wash the potatoes and cut them into wedges.
cut|board 2|sage 4 leaf, rosemary 2 sprig, garlic 1 clove|chopped|Trita fine salvia, rosmarino e aglio.|Chop the sage, rosemary and garlic finely.
mix|board 2>bowl|oliveoil 30 ml, ~acqua/water, salt, pepper||Mescola olio, altrettanta acqua, il trito, sale e pepe.|Mix the oil, the same amount of water, the herbs, salt and pepper.
toss|board>bowl|potatoes||Condisci le patate con questa miscela.|Toss the potatoes in this mixture.
bake|bowl>tray||20' 200°|Versale su una teglia con carta forno e cuocile in forno statico.|Spread them on a tray lined with baking paper and bake without fan.
bake|tray|sausages 500 g|20' 200°|Bucherella le salsicce e aggiungile alle patate. Girale a metà cottura.|Prick the sausages and add them to the potatoes. Turn them halfway.
toast|tray||10'|Accendi il grill per dorare tutto, girando se serve.|Switch on the grill to brown everything, turning if needed.
plate|tray>plate|||Servi subito.|Serve at once.
@cotechinolent 65
soak|bowl|~acqua/water, lentils 300 g|120'|Metti le lenticchie in ammollo in acqua fredda. Poi scolale e sciacquale.|Soak the lentils in cold water. Then drain and rinse them.
simmer|pot|~acqua/water, cotechino 300 g|20'|Metti il cotechino precotto in acqua fredda, ancora nella sua busta, e scaldalo. Conta il tempo dal bollore e segui la confezione.|Put the precooked cotechino in cold water, still in its pouch, and heat it. Count from the boil and follow the pack.
cut|board|carrots 1 pc, celery 1 stick, onions 1 pc|chopped|Trita fine carota, sedano e cipolla.|Chop the carrot, celery and onion finely.
stir|board>pan|oliveoil 35 ml|2'|Soffriggi il trito nell'olio.|Fry the chopped vegetables in the oil.
simmer|bowl>pan|lentils, salt, pepper, rosemary 2 sprig, bayleaves, stock 500 ml|20' {della consistenza che preferisci/as soft as you like}|Unisci lenticchie, sale, pepe, rosmarino e alloro legati insieme. Copri con il brodo caldo e aggiungine altro se serve.|Add the lentils, salt, pepper, and the rosemary and bay tied together. Cover with warm stock and add more if needed.
cut|pot>board|cotechino|slices|Scola il cotechino, togli la pelle e taglialo a fette. Attento, scotta.|Drain the cotechino, remove the skin and slice it. Careful, it's hot.
plate|pan>plate|cotechino||Togli le erbe. Servi le fette calde sulle lenticchie.|Take out the herbs. Serve the hot slices on the lentils.
@polpette 55
cut|board|parsley 1 bunch|chopped|Trita fine un cucchiaio di prezzemolo.|Finely chop a spoonful of parsley.
soak|bowl 2|~acqua/water, bread 30 g||Taglia la mollica di pane a pezzetti e bagnala con poca acqua.|Cut the crumb of the bread into pieces and soak it in a little water.
add|bowl|mincebeef 220 g, sausages 165 g||Togli il budello alla salsiccia e falla a pezzi. Mettila in una ciotola con il macinato.|Take the sausage out of its skin and break it up. Put it in a bowl with the mince.
season|board>bowl|parsley, oregano, nutmeg, salt, pepper||Profuma con prezzemolo, origano e noce moscata. Regola di sale e pepe.|Season with parsley, oregano, nutmeg, salt and pepper.
squeeze|bowl 2|||Strizza bene la mollica.|Squeeze the bread well.
crack|bowl 2>bowl|bread, parmesan 25 g, eggs 1 pc||Unisci la mollica strizzata, il Parmigiano grattugiato e l'uovo sbattuto.|Add the squeezed bread, the grated Parmesan and the beaten egg.
knead|bowl||{uniforme/even}|Impasta con le mani per qualche minuto.|Knead by hand for a few minutes.
shape|bowl>board|||Con le mani bagnate forma delle palline da circa 20 g l'una.|With wet hands, shape balls of about 20 g each.
heat|pan|oliveoil 40 ml|med|Scalda l'olio in una padella.|Heat the oil in a pan.
brown|board>pan||hi {dorate da tutti i lati/golden all over}|Metti le polpette nell'olio caldo, una per una. Muovi la padella e non le polpette, così restano intere.|Lay the meatballs in the hot oil, one by one. Move the pan and not the meatballs, so they stay whole.
pour|pan|passata 350 g, ~acqua/water||Versa la passata. Sciacqua la bottiglia con poca acqua e aggiungi anche quella.|Pour in the passata. Rinse the bottle with a little water and add that too.
simmer|pan|salt|20' low|Regola di sale e pepe e cuoci a fuoco medio-basso.|Season and cook over medium-low heat.|La ricetta non dice se mettere il coperchio. / The recipe doesn't say whether to put the lid on.
garnish|pan>plate|basil 1 bunch||Servi con foglie di basilico fresco.|Serve with fresh basil leaves.
@pizza 80
mix|bowl|flour 500 g, yeast 2 g, ~acqua/water 250 ml||Il giorno prima mescola la farina con il lievito, unisci l'acqua e lavora poco, finché non resta farina asciutta sul fondo.|The day before, mix the flour with the yeast, add the water and work it briefly, until no dry flour is left.
chill|bowl||1440-2880'|Copri con la pellicola, bucala con una forchetta e lascia maturare in frigo da 24 a 48 ore.|Cover with cling film, prick it with a fork and leave it in the fridge for 24 to 48 hours.
soak|bowl|~acqua/water 450 ml||Taglia il prefermento a pezzi, rimettilo nella ciotola e coprilo con l'acqua, per sciogliere la crosta.|Cut the starter into pieces, put it back in the bowl and cover it with the water, to loosen the crust.|La ricetta non dice quanta acqua usare qui e quanta tenere per dopo. / The recipe doesn't say how much of the water goes in now and how much later.
mix|bowl|flour 500 g, yeast 3 g, salt, oliveoil 30 ml||Aggiungi il resto della farina e del lievito. Quando l'acqua è assorbita unisci il sale, poi l'olio.|Add the rest of the flour and yeast. When the water is absorbed, add the salt, then the oil.
knead|bowl>board||{liscio e omogeneo/smooth and even}|Lavora l'impasto con energia sul piano leggermente infarinato.|Knead the dough vigorously on a lightly floured surface.
rest|board>bowl||15'|Copri con un panno umido e lascia riposare a temperatura ambiente.|Cover with a damp cloth and let it rest at room temperature.
shape|bowl>tray|||Dividi l'impasto in un pezzo per pizza e arrotola ognuno sul piano, per chiuderlo bene.|Divide the dough into one piece per pizza and roll each one on the surface, to close it well.
rise|tray||180'|Copri le palline, ben distanziate, e falle lievitare per circa 3 ore.|Cover the balls, well apart, and let them rise for about 3 hours.
crush|bowl 2|peeledtom 1000 g, basil 0.5 bunch||Schiaccia i pelati con le mani. Condisci con olio, sale e metà del basilico spezzato.|Crush the tomatoes by hand. Season with oil, salt and half the basil, torn.
cut|board 2|mozzarella 600 g|strips|Taglia la mozzarella a metà, poi a listarelle.|Halve the mozzarella, then cut it into strips.
preheat|oven||250°|Scalda il forno al massimo con la pietra refrattaria nella parte alta.|Heat the oven to its maximum with the pizza stone in the upper part.|La ricetta non dice per quanto scaldarlo. / The recipe doesn't say for how long.
stretch|tray>board||{circa 28 cm/about 28 cm}|Infarina una pallina e premi dal centro verso il bordo, da una parte e dall'altra. Poi allargala tirandola con delicatezza.|Flour a ball and press from the centre to the edge, on both sides. Then stretch it gently.
spread|board|~pomodoro condito/seasoned tomato||Distribuisci il pomodoro dal centro verso fuori, lasciando libero il bordo.|Spread the tomato from the centre outwards, leaving the edge free.
sprinkle|board|parmesan 70 g, mozzarella||Aggiungi Parmigiano, mozzarella e un filo d'olio, dividendoli tra le pizze.|Add Parmesan, mozzarella and a drizzle of oil, divided between the pizzas.
bake|board>tray||5-7' 250°|Cuoci sulla pietra già calda, una pizza alla volta.|Bake on the hot stone, one pizza at a time.
garnish|tray>plate|basil 0.5 bunch||Aggiungi due foglie di basilico e servi subito. Ripeti con le altre.|Add two basil leaves and serve at once. Repeat with the others.
@caprese 5
cut|board|tomatoes 3 pc|slices|Lava e asciuga i pomodori. Tagliali a fette di 3-4 mm.|Wash and dry the tomatoes. Cut them into slices of 3-4 mm.
cut|board 2|mozzarella 300 g|slices|Affetta la mozzarella, grande come i pomodori, e fai scolare il siero.|Slice the mozzarella to the size of the tomatoes and let the whey drain off.
layer|board>plate|tomatoes, mozzarella||Alterna sul piatto fette di pomodoro e di mozzarella.|Alternate tomato and mozzarella slices on the plate.
season|plate|salt, oliveoil, oregano||Sala solo il pomodoro. Condisci con olio e origano.|Salt only the tomato. Dress with oil and oregano.
garnish|plate|basil 1 bunch||Aggiungi il basilico fresco e servi subito.|Add fresh basil and serve at once.
@bruschette 15
cut|board|tomatoes 500 g|cubes|Lava i pomodori, dividili a metà e tagliali a cubetti.|Wash the tomatoes, halve them and dice them.
mix|board>bowl|basil 8 leaf, oregano, salt, pepper, oliveoil||Condiscili con basilico, origano, sale, pepe e olio.|Season them with basil, oregano, salt, pepper and oil.
rest|bowl||30'|Se hai tempo, lasciali insaporire. Puoi anche saltare questo passo.|If you have time, let the flavours blend. You can also skip this step.
grill|grill|bread 8 slice|{tostato da entrambi i lati/toasted on both sides}|Tosta le fette di pane su una griglia calda.|Toast the slices of bread on a hot grill pan.
sprinkle|grill>plate|~pomodori conditi/seasoned tomatoes||Metti i pomodori sul pane con un filo d'olio.|Spoon the tomatoes onto the bread with a drizzle of oil.
rest|plate||2'|Aspetta un paio di minuti e servi.|Wait a couple of minutes and serve.
@frittata 30
cut|board|courgettes 380 g|rings|Spunta le zucchine e tagliale a rondelle di circa 3 mm.|Trim the courgettes and cut them into rounds of about 3 mm.
brown|board>pan|oliveoil, salt|10' hi {ben dorate/well browned}|Scalda un filo d'olio in una padella antiaderente da 22 cm. Cuoci le zucchine con il sale, mescolando il meno possibile.|Heat a drizzle of oil in a 22 cm non-stick pan. Cook the courgettes with salt, stirring as little as possible.
whisk|bowl|eggs 6 pc, parmesan 50 g, pepper||Intanto sbatti le uova con il Parmigiano, sale e pepe.|Meanwhile whisk the eggs with the Parmesan, salt and pepper.
cover|bowl>pan||10' low {rappresa in superficie/set on top}|Abbassa la fiamma, distribuisci bene le zucchine e versa le uova. Copri e cuoci piano.|Lower the heat, spread the courgettes evenly and pour in the eggs. Cover and cook gently.
flip|pan||2-3' low|Fai scivolare la frittata su un piatto, girala in padella e cuoci l'altro lato senza coperchio.|Slide the frittata onto a plate, turn it back into the pan and cook the other side uncovered.
plate|pan>plate|||Servila calda, tiepida o a temperatura ambiente.|Serve it hot, warm or at room temperature.
@tiramisu 160
cool|dish 2|coffee|{freddo/cold}|Prepara circa 200 g di caffè con la moka e lascialo raffreddare in una ciotola bassa e larga.|Make about 200 g of coffee in a moka pot and let it cool in a wide, shallow bowl.
separate|bowl|~tuorli/egg yolks=eggs 8 pc||Separa i tuorli dagli albumi. Negli albumi non deve restare nemmeno una traccia di tuorlo.|Separate the yolks from the whites. There must be no trace of yolk in the whites.
whip|bowl|sugar 100 g|{chiari e spumosi/pale and fluffy}|Monta i tuorli con metà dello zucchero.|Whip the yolks with half the sugar.
whip|bowl|mascarpone 1000 g|{crema densa e compatta/a thick, firm cream}|Con le fruste in movimento aggiungi il mascarpone poco alla volta. Metti la crema da parte.|With the beaters running, add the mascarpone a little at a time. Set the cream aside.
whip|bowl 2|~albumi/egg whites, sugar 100 g|{neve molto ferma/very stiff peaks}|Lava e asciuga bene le fruste, poi monta gli albumi con il resto dello zucchero.|Wash and dry the beaters well, then whip the whites with the rest of the sugar.
fold|bowl 2>bowl|||Ammorbidisci la crema con una cucchiaiata di albumi. Poi unisci il resto con la spatola, dal basso verso l'alto.|Loosen the cream with a spoonful of egg white. Then fold in the rest with a spatula, from the bottom up.
spread|dish|~crema al mascarpone/mascarpone cream||Distribuisci uno strato generoso di crema in una pirofila (35×25 cm).|Spread a generous layer of cream in a dish (35×25 cm).
dip|dish 2|ladyfingers 175 g||Inzuppa metà dei savoiardi nel caffè freddo, solo un momento per lato.|Dip half the ladyfingers in the cold coffee, just a moment on each side.
layer|dish|~savoiardi inzuppati/soaked ladyfingers||Disponili sulla crema in un solo strato, tutti nello stesso verso.|Lay them on the cream in a single layer, all in the same direction.
spread|dish|~crema al mascarpone/mascarpone cream||Coprili con circa metà della crema rimasta.|Cover them with about half of the remaining cream.
layer|dish|ladyfingers 175 g||Fai un secondo strato con gli altri savoiardi, inzuppati anche loro.|Make a second layer with the other ladyfingers, dipped too.
spread|dish|~crema al mascarpone/mascarpone cream||Aggiungi il resto della crema e livella la superficie.|Add the rest of the cream and smooth the top.
sprinkle|dish|cocoa||Spolvera con abbondante cacao amaro.|Dust with plenty of cocoa.
chill|dish||120'|Lascia rassodare in frigo per circa 2 ore.|Let it set in the fridge for about 2 hours.
@pannacotta 335
soak|bowl|~acqua fredda/cold water, gelatine 8 g|10-15'|Metti i fogli di gelatina in acqua fredda.|Put the gelatine leaves in cold water.
cut|board|vanilla|halves|Apri il baccello di vaniglia per il lungo e raschia i semi con la punta del coltello.|Split the vanilla pod lengthways and scrape out the seeds with the tip of a knife.
heat|board>pot|vanilla, cream 500 ml, sugar 80 g|low {quasi a bollore/almost simmering}|Scalda la panna con lo zucchero, i semi e il baccello. Spegni prima che bolla e togli il baccello.|Heat the cream with the sugar, the seeds and the pod. Turn it off before it boils and take out the pod.
mix|bowl>pot|gelatine|off {sciolta, senza grumi/dissolved, without lumps}|Strizza la gelatina e mescolala nella panna calda.|Squeeze the gelatine and stir it into the hot cream.
pour|pot>jar|||Versa in stampini da circa 150 ml, uno a testa.|Pour into moulds of about 150 ml, one each.
chill|jar||300'|Falla rassodare in frigo per almeno 5 ore.|Let it set in the fridge for at least 5 hours.
plate|jar>plate|||Immergi un attimo gli stampini in acqua bollente e capovolgili sul piatto.|Dip the moulds briefly in boiling water and turn them out onto a plate.
@tortamele 85
mix|bowl|ricotta 300 g, brownsugar 175 g, limes 0.5 pc||Setaccia la ricotta e mescolala con lo zucchero di canna e la scorza grattugiata del lime. Tieni il lime. Ricotta, uova e latte devono essere a temperatura ambiente.|Sieve the ricotta and mix it with the brown sugar and the grated lime zest. Keep the lime. Ricotta, eggs and milk should be at room temperature.
whip|bowl 2|eggs 4 pc, sugar 175 g, salt|{un po' gonfie/slightly puffed}|Monta le uova con lo zucchero e un pizzico di sale per qualche minuto.|Whip the eggs with the sugar and a pinch of salt for a few minutes.
whip|bowl>bowl 2|||Aggiungi la ricotta un cucchiaio alla volta.|Add the ricotta one spoonful at a time.
whip|bowl 2|flour 400 g, bakingpowder 16 g||Setaccia farina e lievito e uniscili un cucchiaio alla volta, con le fruste in movimento.|Sift the flour with the baking powder and add it one spoonful at a time, with the beaters running.
pour|bowl 2|milk 100 ml||L'impasto è sodo: ammorbidiscilo con il latte, versato a filo.|The batter is stiff: loosen it with the milk, poured in a thin stream.
peel|board|apples 400 g||Sbuccia le mele e togli il torsolo.|Peel and core the apples.
cut|board|limes 0.5 pc|pieces|Taglia le mele a pezzetti di 1-2 cm e bagnale con il succo del lime, così non scuriscono.|Cut the apples into 1-2 cm pieces and toss them in the lime juice, so they don't turn brown.
fold|board>bowl 2|||Incorporale all'impasto.|Fold them into the batter.
pour|bowl 2>tin|||Imburra una tortiera da 28 cm e foderala con carta forno. Versa l'impasto e livellalo.|Butter a 28 cm tin and line it with baking paper. Pour in the batter and level it.|La quantità di burro per la tortiera non è indicata. / The amount of butter for the tin isn't given.
bake|tin||60' 180°|Cuoci in forno statico già caldo. Se scurisce troppo, copri con alluminio dopo 40 minuti.|Bake in a hot oven without fan. If it browns too fast, cover it with foil after 40 minutes.|La pagina non dice come capire se è cotta: prova con uno stecchino. / The page doesn't say how to tell when it's done: try a toothpick.
cool|tin>tray|||Lasciala intiepidire nello stampo, poi sformala e falla raffreddare su una gratella.|Let it cool a little in the tin, then turn it out and cool it on a rack.
@moulesfrites 0|La pagina non dà i tempi di cottura delle patatine e delle cozze: guarda colore e gusci.|The page gives no times for the fries and mussels: go by colour and shells.
wash|colander|mussels 4000 g||Sciacqua le cozze in acqua fredda e scolale. Butta quelle aperte che non si richiudono.|Rinse the mussels in cold water and drain them. Throw away open ones that don't close.
cut|board|potatoes 1000 g|strips|Sbuccia le patate e tagliale a bastoncini.|Peel the potatoes and cut them into fries.
deepfry|board>pot|fryoil|140° {morbide, senza colore/soft, no colour}|Prima frittura: poco tempo, solo per ammorbidirle.|First fry: only briefly, to soften them.|Il tempo non è indicato. / No time is given.
cool|pot>plate|potatoes|{fredde/cold}|Falle raffreddare del tutto, in frigo o in freezer.|Let them cool completely, in the fridge or freezer.
mix|bowl|mayo 4 tbsp, mustard 3 tsp, vinegar 3 tsp, chives 1 bunch, pepper, salt||Per la salsa mescola maionese, senape, aceto, erba cipollina tritata, pepe e un pizzico di sale.|For the sauce, mix mayonnaise, mustard, vinegar, chopped chives, pepper and a pinch of salt.
cut|board|onions 3 pc, celery 4 stick|rings|Affetta le cipolle ad anelli sottili e taglia il sedano a pezzetti.|Slice the onions into thin rings and cut the celery into small pieces.
steam|colander>pot 2|mussels, whitewine 400 ml, thyme 1 bunch, bayleaves, onions, celery|hi {tutte aperte/all open}|Metti le cozze in una pentola grande con poca acqua, a fuoco vivo. Pepa, aggiungi vino, timo, alloro e verdure e copri subito. Scuoti ogni tanto. Butta quelle rimaste chiuse.|Put the mussels in a large pot with a little water, over high heat. Add pepper, wine, thyme, bay and vegetables and cover at once. Shake now and then. Throw away any that stay shut.
deepfry|plate>pot|potatoes|180° {dorate e croccanti/golden and crisp}|Seconda frittura. Scola le patatine e salale.|Second fry. Drain the fries and salt them.
cut|board|parsley 1 bunch|chopped|Trita il prezzemolo.|Chop the parsley.
plate|pot 2>plate|parsley, ~patatine/fries, ~salsa/sauce||Cospargi le cozze di prezzemolo e servile calde con patatine e salsa.|Sprinkle the mussels with parsley and serve hot with the fries and the sauce.
@stoofvlees 0
cut|board|onions 2 pc|pieces|Sbuccia le cipolle e tagliale grosse.|Peel the onions and chop them coarsely.
stir|board>pot|butter 0.5 pack|med {morbide, senza colore/soft, not browned}|In una pentola grande sciogli una noce di burro e fai appassire le cipolle.|In a large pot, melt a knob of butter and soften the onions.
brown|pan|butter 0.5 pack, stewbeef 1000 g, pepper, salt|med {dorata/golden}|In una padella sciogli un'altra noce di burro. Rosola la carne a pezzi uguali, con pepe e poco sale.|In a pan, melt another knob of butter. Brown the meat, in even pieces, with pepper and a little salt.
move|pan>pot|stewbeef||Sposta la carne nella pentola con le cipolle.|Move the meat to the pot with the onions.
deglaze|pan|brownbeer 2 bottle|{bolle/boiling}|Versa la birra scura nella padella e stacca il fondo con un cucchiaio di legno.|Pour the brown beer into the pan and scrape up the bits with a wooden spoon.
pour|pan>pot|||Quando bolle, versala nella pentola.|When it boils, pour it into the pot.
add|pot|bayleaves, thyme 2 sprig, cloves, applesyrup 2 tbsp||Aggiungi alloro e timo legati insieme, un chiodo di garofano e lo sciroppo di mele.|Add the bay and thyme tied together, a clove and the apple syrup.
spread|board|bread 1 slice, mustard 2 tbsp||Spalma bene la senape sul pane.|Spread the mustard thickly on the bread.
simmer|board>pot||90-180' low {carne tenera/tender meat}|Appoggia il pane nella pentola, con la senape in giù. Cuoci piano senza coperchio, mescolando ogni tanto. Quando il sugo è denso al punto giusto, copri.|Lay the bread in the pot, mustard side down. Simmer gently, uncovered, stirring now and then. Once the sauce is as thick as you like, cover it.
cut|board 2|potatoes 1000 g|strips|Sbuccia le patate e tagliale a bastoncini di 1,3 cm. Non sciacquarle.|Peel the potatoes and cut them into fries 1.3 cm thick. Don't rinse them.
deepfry|board 2>pot 2|fryoil|140° {morbide, senza colore/soft, no colour}|Prima frittura.|First fry.|Il tempo non è indicato. / No time is given.
cool|pot 2>plate|potatoes|{fredde/cold}|Falle raffreddare su carta da cucina.|Let them cool on kitchen paper.
deepfry|plate>pot 2|potatoes|180° {dorate e croccanti/golden and crisp}|Seconda frittura. Scolale e salale.|Second fry. Drain and salt them.
season|pot|vinegar||Finisci lo stufato con un goccio di aceto e assaggia di sale e pepe.|Finish the stew with a splash of vinegar and taste for salt and pepper.
plate|pot>plate|~patatine/fries, mayo||Servi con le patatine e la maionese.|Serve with the fries and mayonnaise.
@boulets 120|La pagina non dice come dividere aglio e cipolle tra salsa e polpette, e nomina 2 uova ma ne usa 1.|The page doesn't say how to split the garlic and onions between sauce and meatballs, and it lists 2 eggs but uses 1.
cut|board|onions 2 pc|chopped|Trita metà delle cipolle, per la salsa.|Chop half the onions, for the sauce.
stir|board>pot|butter|low {morbide/soft}|Falle appassire nel burro.|Soften them in butter.
add|pot|garlic 1 clove, bayleaves, thyme 1 sprig, applesyrup 3 tbsp, raisins 2 tbsp, vinegar 50 ml||Aggiungi uno spicchio d'aglio, alloro, timo, sciroppo di mele, uvetta e aceto.|Add a clove of garlic, bay, thyme, apple syrup, raisins and vinegar.
reduce|pot|chickenstock 100 ml, pepper|{ridotta della metà/reduced by half}|Versa il brodo, pepa e fai restringere.|Pour in the stock, add pepper and reduce.
mix|pot|cornstarch||Sciogli un po' di maizena in poca acqua e legaci la salsa. Unisci una noce di burro.|Dissolve a little cornflour in a splash of water and thicken the sauce with it. Stir in a knob of butter.|La quantità di maizena non è indicata: poca alla volta. / The amount of cornflour isn't given: add a little at a time.
mix|bowl|mince 800 g, onions 2 pc, garlic 1 clove, parsley 2 tbsp, breadcrumbs 100 g||Per le polpette mescola la carne con il resto di cipolle e aglio tritati, il prezzemolo e il pangrattato.|For the meatballs, mix the meat with the rest of the onions and garlic, chopped, the parsley and the breadcrumbs.
knead|bowl|milk 100 ml, eggs 2 pc, salt, pepper||Unisci latte e uova, sale e pepe, e impasta. Comincia con un uovo solo: basta se l'impasto tiene.|Add the milk, eggs, salt and pepper and knead. Start with one egg: that's enough if the mixture holds together.
shape|bowl>board|||Forma le polpette e passale nella farina, se ne hai.|Shape the meatballs and roll them in flour, if you have some.|La grandezza non è indicata. La farina c'è solo nel procedimento. / The size isn't given. The flour is only mentioned in the method.
deepfry|board>pan||180° {ben colorite/well coloured}|Friggile finché sono ben colorite.|Fry them until they are well coloured.
simmer|pan>pot||60' low|Finisci la cottura nella salsa, a fuoco dolce.|Finish cooking them in the sauce, over gentle heat.
plate|pot>plate|||Servi le polpette con la salsa sopra. In Belgio si mangiano con le patatine.|Serve the meatballs with the sauce on top. In Belgium they come with fries.
@volauvent 0|È una ricetta lunga, con tre preparazioni. Per molti passi la pagina non dà un tempo.|This is a long recipe, with three parts. For many steps the page gives no time.
cut|board|celery 4 stick, carrots 2 pc, leeks 2 pc, onions 3 pc, garlic 4 clove|pieces|Lava e taglia grosse le verdure per il brodo.|Wash the vegetables for the broth and chop them coarsely.
simmer|board>pot|~acqua/water, thyme 4 sprig, bayleaves, rosemary 2 sprig, parsley 1 bunch, cloves, salt|{un breve bollore/a short simmer}|Mettile in una pentola grande d'acqua bollente con erbe, chiodi di garofano, sale e pepe in grani.|Put them in a large pot of boiling water with the herbs, cloves, salt and peppercorns.
simmer|pot|chicken 1 pc|60' low|Immergi il pollo intero e cuocilo piano. Togli la schiuma e il grasso.|Lower in the whole chicken and cook it gently. Skim off foam and fat.
cool|pot>plate|chicken||Togli il pollo e fallo raffreddare. Filtra il brodo e tienilo.|Take out the chicken and let it cool. Strain the broth and keep it.
shape|board 2|puffpastry 2 pc||Per ogni persona taglia 6 dischi di sfoglia. In 4 fai un buco al centro. Incollali uno sull'altro con un tuorlo sbattuto con acqua: base, 4 anelli, coperchio. Spennella anche sopra.|For each person, cut 6 rounds of pastry. Cut a hole in 4 of them. Stick them together with egg yolk beaten with water: base, 4 rings, lid. Brush the top too.
bake|board 2>tray|puffpastry|20' 180° {gonfi e dorati/risen and golden}|Cuoci i vol-au-vent in forno già caldo.|Bake the cases in a hot oven.
shape|board|mince 300 g, eggs 1 pc, breadcrumbs 1 tbsp, pepper||Impasta la carne con un uovo, pangrattato, sale e pepe. Forma palline di circa 1 cm.|Mix the meat with an egg, breadcrumbs, salt and pepper. Roll balls of about 1 cm.
simmer|board>pot 2|~brodo filtrato/strained broth|med {qualche minuto/a few minutes}|Cuoci le polpettine in un po' di brodo.|Poach the meatballs in some of the broth.
brown|pan|butter, mushrooms 250 g, garlic 1 clove|{ben coloriti/well coloured}|Taglia i funghi in quattro e rosolali in una noce di burro con l'aglio schiacciato. Sala e pepa.|Quarter the mushrooms and fry them in a knob of butter with the crushed garlic. Season.
cut|plate>board 2|chicken|pieces|Stacca tutta la carne del pollo e tagliala a pezzi.|Pick all the meat off the chicken and cut it into pieces.
melt|pot 3|butter 60 g, flour 80 g|{profumo di biscotto/it smells of biscuits}|Sciogli il burro, aggiungi la farina e mescola finché è asciutta, senza colorirla.|Melt the butter, add the flour and stir until dry, without browning it.
whisk|pot 3|chickenstock 1000 ml|{denso ma fluido/thick but pourable}|Versa il brodo poco alla volta, sempre con la frusta. Puoi usare il tuo o quello comprato.|Add the broth a little at a time, whisking all the while. Use your own or the bought one.
mix|pot 3|cream 100 ml, lemons 0.5 pc, nutmeg||Unisci la panna, il succo di mezzo limone e la noce moscata. La ricetta mette anche un goccio di madera o sherry.|Add the cream, the juice of half a lemon and nutmeg. The recipe also adds a splash of madeira or sherry.
mix|board 2>pot 3|~funghi/mushrooms, ~polpettine/meatballs||Aggiungi pollo, funghi e polpettine. Assaggia di sale e pepe.|Add the chicken, mushrooms and meatballs. Taste for salt and pepper.
whisk|pot 4|~tuorli/egg yolks=eggs 3 pc, whitewine|low {densa e spumosa/thick and foamy}|Per l'olandese sbatti i tuorli con due mezzi gusci di vino e uno d'acqua. Poi scalda piano, senza smettere di sbattere e senza far bollire.|For the hollandaise, whisk the yolks with two half-shells of wine and one of water. Then heat gently, whisking all the time, without boiling.
whisk|pot 4|butter 250 g, lemons 0.5 pc, salt|off|Togli dal fuoco e unisci il burro freddo a cubetti, poco alla volta. Finisci con il succo di mezzo limone e un pizzico di sale.|Take it off the heat and whisk in the cold butter, cubed, a little at a time. Finish with the juice of half a lemon and a pinch of salt.
plate|tray>plate|~ripieno/filling, ~salsa olandese/hollandaise||Taglia il coperchio ai vol-au-vent, riempili bene, versa un po' di olandese e rimetti il coperchio.|Cut the lid off the cases, fill them generously, spoon over some hollandaise and put the lid back.
@chicons 0
cut|board|chicory 8 pc|pieces|Togli la base dura all'indivia, scavando un piccolo cono, così le foglie restano unite.|Trim the hard base of the chicory with a small cone-shaped cut, so the leaves hold together.
brown|board>pot|butter, salt, pepper, nutmeg, sugar|med|Sciogli una noce di burro in una pentola larga. Rosola un momento l'indivia con sale, pepe, noce moscata e un pizzico di zucchero.|Melt a knob of butter in a wide pot. Brown the chicory briefly with salt, pepper, nutmeg and a pinch of sugar.
simmer|pot|~acqua/water|{tenera, prova con un coltello/tender, test with a knife}|Aggiungi acqua fino a metà. Copri con un disco di carta e cuoci.|Add water to half the height. Cover with a disc of paper and braise.|Il tempo non è indicato: dipende dalla grandezza. / No time is given: it depends on the size.
squeeze|pot>colander|chicory||Scola bene l'indivia e strizzala. Tieni il liquido di cottura.|Drain the chicory well and squeeze it dry. Keep the cooking liquid.
stuff|colander>dish|chicory, ham 8 slice||Avvolgi ogni cespo in una fetta di prosciutto e mettilo in una pirofila grande.|Wrap each one in a slice of ham and lay it in a large ovenproof dish.
melt|pot 2|butter 40 g, flour 40 g|med {profumo di biscotto/it smells of biscuits}|Sciogli il burro, unisci la farina e mescola senza colorirla.|Melt the butter, add the flour and stir without browning it.
whisk|pot 2|milk 700 ml, ~liquido di cottura/cooking liquid|{liscia/smooth}|Versa il liquido di cottura e il latte, sempre con la frusta, e fai sobbollire un attimo.|Whisk in the cooking liquid and the milk and let it simmer briefly.
mix|pot 2|emmental 200 g, lemons 0.5 pc|off {formaggio sciolto/melted cheese}|A fuoco spento unisci l'emmental grattugiato, ma tienine un po' da parte. Regola con sale, pepe, noce moscata e limone.|Off the heat, stir in the grated emmental, but keep a little aside. Season with salt, pepper, nutmeg and lemon.
pour|pot 2>dish|~emmental rimasto/the rest of the emmental||Versa la salsa sull'indivia e cospargi con il formaggio rimasto.|Pour the sauce over the chicory and sprinkle with the remaining cheese.
toast|dish||10-15' {crosta dorata, bordi che bollono/golden crust, bubbling edges}|Metti sotto il grill caldo del forno.|Put it under a hot oven grill.
boil|pot 3|~acqua/water, potatoes 1000 g|{morbide/tender}|Intanto sbuccia le patate e lessale in acqua salata.|Meanwhile peel the potatoes and boil them in salted water.
mash|pot 3>bowl|potatoes, eggs 1 pc||Schiacciale con una noce di burro, l'uovo e un goccio di latte. Regola di sale e noce moscata.|Mash them with a knob of butter, the egg and a splash of milk. Season with salt and nutmeg.
plate|dish>plate|~purè/mash||Servi con il purè.|Serve with the mash.
@waterzooi 0|La pagina non dà i tempi per le verdure e le patate. Elenca meno panna di quella della lista: assaggia e regola.|The page gives no times for the vegetables and potatoes. It uses less cream than the list: taste and adjust.
cut|board|leeks 2 pc, celery 4 stick, carrots 2 pc|pieces|Lava le verdure. Tieni da parte il bianco dei porri e il cuore del sedano. Taglia grosso il verde e due carote.|Wash the vegetables. Set the white of the leeks and the middle of the celery aside. Coarsely chop the green parts and two carrots.
cut|board 2|chicken 1 pc|pieces|Taglia il pollo in pezzi grandi. Tieni anche la carcassa.|Cut the chicken into large pieces. Keep the carcass too.
simmer|board 2>pot|~acqua/water, ~verdure tagliate/chopped vegetables, onions 2 pc, garlic 4 clove, thyme 1 sprig, rosemary 1 sprig, bayleaves, cloves, salt|30'|Copri d'acqua bollente il pollo, la carcassa e le verdure, con cipolle, aglio, erbe e chiodi di garofano. Porta a bollore e cuoci con il coperchio.|Cover the chicken, carcass and vegetables with boiling water, with the onions, garlic, herbs and cloves. Bring to the boil and cook covered.
cut|board|carrots 4 pc|strips|Taglia a striscioline sottili le altre carote, il bianco dei porri e il sedano. Sciacquale in acqua fredda.|Cut the other carrots, the white of the leeks and the celery into thin strips. Rinse them in cold water.
boil|pot 2|~acqua/water, potatoes 800 g|{morbide/tender}|Sbuccia le patate e lessale in acqua salata.|Peel the potatoes and boil them in salted water.
move|pot>plate|chicken||Togli il pollo e filtra il brodo.|Take out the chicken and strain the broth.
simmer|board>pot 3|~brodo filtrato/strained broth, cream 200 ml|{verdure tenere/tender vegetables}|Metti le striscioline in un'altra pentola con il brodo e metà della panna.|Put the strips in another pot with the broth and half the cream.
simmer|plate>pot 3|chicken, ~patate/potatoes, pepper|{bolle/boiling}|Aggiungi le patate e il pollo. Regola di sale e pepe e riporta a bollore.|Add the potatoes and the chicken. Season and bring back to the boil.
whisk|bowl|~tuorli/egg yolks=eggs 2 pc, cream 200 ml||Sbatti i tuorli con il resto della panna.|Whisk the yolks with the rest of the cream.
mix|bowl>pot 3||low {legata, senza bollire/bound, not boiling}|Togli dal bollore e unisci i tuorli mescolando. Da qui non deve più bollire.|Take it off the boil and stir in the yolks. From here on it mustn't boil.
garnish|pot 3>plate|parsley 1 bunch, chives 1 bunch||Servi verdure, patata e pollo con il brodo, prezzemolo ed erba cipollina tritati.|Serve the vegetables, potato and chicken with the broth, chopped parsley and chives.
@stoemp 0
cut|board|potatoes 4 pc, onions 1 pc, carrots 10 pc|pieces|Sbuccia tutto. Taglia le patate a pezzi grossi, le carote a pezzetti e trita la cipolla.|Peel everything. Cut the potatoes into large chunks, the carrots into small pieces and chop the onion.
stir|board>pot|onions, butter|{morbida/soft}|Sciogli una noce di burro in una pentola grande e fai appassire la cipolla.|Melt a knob of butter in a large pot and soften the onion.
stir|board>pot|carrots|low {qualche minuto/a few minutes}|Aggiungi le carote e mescola.|Add the carrots and stir.
simmer|board>pot|potatoes, salt, pepper, thyme 3 sprig, bayleaves, ~acqua/water|30' low|Unisci le patate, sale, pepe e il timo legato con l'alloro. Aggiungi acqua fino a metà, porta a bollore e cuoci con il coperchio socchiuso.|Add the potatoes, salt, pepper and the thyme tied with the bay. Add water to half the height, bring to the boil and simmer with the lid ajar.
fry|pan|sausages 600 g|low {dorate e cotte/browned and cooked}|Intanto cuoci le salsicce nel burro a fuoco basso, girandole a metà.|Meanwhile fry the sausages in butter over low heat, turning them halfway.|Il tempo non è indicato: dentro non devono essere rosa. / No time is given: they mustn't be pink inside.
mash|pot|nutmeg||Togli le erbe e schiaccia tutto con l'acqua rimasta. Unisci una noce di burro e la noce moscata.|Take out the herbs and mash everything with the remaining water. Stir in a knob of butter and nutmeg.
plate|pot>plate|~salsicce/sausages, ketchup||Servi lo stoemp con le salsicce e un cucchiaio di ketchup.|Serve the stoemp with the sausages and a spoonful of ketchup.
@tomatecrevette 0
cut|board|potatoes 1000 g|strips|Taglia le patate a bastoncini.|Cut the potatoes into fries.
deepfry|board>pot|fryoil|140° {morbide, senza colore/soft, no colour}|Prima frittura.|First fry.|Il tempo non è indicato. / No time is given.
cool|pot>plate|potatoes|{fredde/cold}|Falle raffreddare.|Let them cool.
peel|bowl|shrimp 800 g||Sguscia i gamberetti grigi.|Peel the grey shrimps.
boil|pot 2|~acqua/water, eggs 4 pc|8'|Lessa le uova, raffreddale sotto l'acqua e sbucciale.|Boil the eggs, cool them under water and peel them.
wash|colander|lettuce 1 pc||Lava la lattuga e scolala.|Wash the lettuce and drain it.
mix|bowl 2|mayo 2 tbsp, ketchup 1 tbsp||Mescola maionese e ketchup. La ricetta aggiunge qualche goccia di Tabasco e un goccio di whisky.|Mix the mayonnaise and ketchup. The recipe adds a few drops of Tabasco and a splash of whisky.
mix|bowl 2>bowl|salt, pepper||Unisci un po' di salsa ai gamberetti, con sale e pepe.|Add some of the sauce to the shrimps, with salt and pepper.
peel|board|tomatoes 4 pc||Pela i pomodori e taglia la base, così stanno dritti. Togli il cappello e svuotali.|Peel the tomatoes and trim the base, so they stand up. Cut off the top and scoop them out.
season|board|oliveoil||Ungi i pomodori con poco olio e condisci l'interno con sale e pepe.|Rub the tomatoes with a little oil and season the inside with salt and pepper.
stuff|bowl>board|parsley 1 bunch||Riempili con i gamberetti, cospargi di prezzemolo tritato e rimetti il cappello.|Fill them with the shrimps, sprinkle with chopped parsley and put the tops back.
deepfry|plate>pot|potatoes|180° {croccanti/crisp}|Seconda frittura.|Second fry.
plate|board>plate|lettuce, ~uova sode/boiled eggs, ~patatine/fries||Servi il pomodoro sulla lattuga, con mezzo uovo sodo e le patatine.|Serve the tomato on the lettuce, with half a boiled egg and the fries.
@gaufres 245
heat|pot|milk 250 ml, sugar 25 g|low {tiepido/lukewarm}|Scalda il latte con metà dello zucchero, mescolando. Intanto porta il burro a temperatura ambiente.|Warm the milk with half the sugar, stirring. Meanwhile bring the butter to room temperature.
rest|pot|yeast 7 g|15' {schiumoso/foamy}|Togli dal fuoco, sciogli il lievito e lascia riposare.|Take it off the heat, stir in the yeast and let it stand.
mix|bowl|flour 500 g, sugar 25 g, salt||Setaccia la farina nella ciotola dell'impastatrice. Aggiungi il resto dello zucchero e il sale e fai un buco al centro.|Sift the flour into the bowl of a mixer. Add the rest of the sugar and the salt and make a well.
mix|pot>bowl|eggs 2 pc, vanilla|5'|Sbatti le uova con la vaniglia. Versale con il latte nella farina e impasta con il gancio.|Beat the eggs with the vanilla. Pour them into the flour with the milk and mix with the dough hook.
knead|bowl|butter 250 g|10'|Con la macchina in moto aggiungi il burro morbido a cubetti, poco alla volta. Poi continua a impastare.|With the machine running, add the soft butter in cubes, a little at a time. Then keep kneading.
rise|bowl||120'|Copri con un panno umido e fai lievitare in un posto caldo, senza correnti.|Cover with a damp cloth and let it rise in a warm place without draughts.
mix|bowl|pearlsugar 250 g||Incorpora lo zucchero in granella a bassa velocità.|Mix in the pearl sugar at low speed.
shape|bowl>tray|||Forma 12 palline e mettile su carta forno.|Shape 12 balls and put them on baking paper.
rest|tray||10'|Copri con un panno umido e lascia riposare.|Cover with a damp cloth and let them rest.
grill|tray>grill||5-7' {marrone chiaro e caramellate/light brown and caramelised}|Scalda la piastra per waffle a fuoco medio-alto. Metti una pallina al centro, chiudi e cuoci. Ripeti con le altre.|Heat the waffle iron to medium-high. Put a ball in the middle, close it and bake. Repeat with the others.
plate|grill>plate|||Servile calde. Lo zucchero scotta: aspetta un minuto.|Serve warm. The sugar is very hot: wait a minute.
@stamppot 30
peel|board|potatoes 1000 g||Sbuccia le patate e tagliale a pezzi uguali.|Peel the potatoes and cut them into even pieces.
boil|board>pot|~acqua/water, kale 500 g|20' {patate cotte/potatoes done}|Cuoci le patate insieme al cavolo riccio in una pentola grande.|Cook the potatoes together with the kale in a large pot.
simmer|pot 2|~acqua/water, smokedsausage 1 pc|{caldo, vedi confezione/hot, see the pack}|Scalda il rookworst come dice la confezione.|Heat the smoked sausage as the pack says.
brown|pan|bacon 150 g|10' med {dorata e croccante/golden and crisp}|Rosola la pancetta in una padella senza grassi, poi scolala su carta da cucina.|Fry the bacon in a dry pan, then drain it on kitchen paper.
cut|board 2|onions 2 pc|slices|Taglia le cipolle a mezzi anelli.|Slice the onions into half rings.
brown|board 2>pan 2|butter 25 g|10' med {appena caramellate/starting to caramelise}|Rosola le cipolle in metà del burro.|Fry the onions in half the butter.
simmer|pan 2|beefstock 200 ml|1'|Versa il brodo, porta a bollore e fai sobbollire un minuto.|Pour in the stock, bring to the boil and simmer for a minute.
mash|pot>bowl|potatoes, kale, milk 125 ml, butter 25 g|{liscio/smooth}|Scola patate e cavolo. Schiacciali con il latte caldo e il resto del burro. Regola di pepe e sale.|Drain the potatoes and kale. Mash them with the warm milk and the rest of the butter. Season with pepper and salt.
plate|bowl>plate|~rookworst/smoked sausage, ~pancetta croccante/crisp bacon, ~cipolle/onions||Servi con la salsiccia, la pancetta e il sugo di cipolle.|Serve with the sausage, the bacon and the onion gravy.
@hutspot 30
cut|board|potatoes 1000 g, carrots 600 g, onions 400 g|pieces|Sbuccia tutto. Taglia le patate a pezzi uguali, le carote a fette di 1 cm e le cipolle a mezzi anelli.|Peel everything. Cut the potatoes into even pieces, the carrots into 1 cm slices and the onions into half rings.
stir|board>pot|onions, butter 37.5 g|2' med|In una pentola grande sciogli metà del burro e soffriggi le cipolle.|In a large pot, melt half the butter and fry the onions.
stir|board>pot|carrots|2' med|Aggiungi le carote.|Add the carrots.
boil|board>pot|potatoes, ~acqua/water|20' {tutto morbido/everything tender}|Aggiungi le patate e abbondante acqua. Porta a bollore e cuoci, poi scola.|Add the potatoes and plenty of water. Bring to the boil and cook, then drain.
simmer|pot 2|~acqua/water, smokedsausage 375 g|{calda, vedi confezione/hot, see the pack}|Scalda il rookworst come dice la confezione.|Heat the smoked sausage as the pack says.
heat|pot 3|milk 100 ml|low {caldo, senza bollire/warm, not boiling}|Scalda il latte.|Warm the milk.
mash|pot>bowl|potatoes, carrots, onions||Schiaccia patate, carote e cipolle.|Mash the potatoes, carrots and onions.
mix|pot 3>bowl|butter 37.5 g, nutmeg, pepper, salt||Unisci il latte caldo, il resto del burro e la noce moscata. Regola di pepe e sale.|Stir in the warm milk, the rest of the butter and the nutmeg. Season with pepper and salt.
plate|bowl>plate|~rookworst/smoked sausage||Servi con la salsiccia. Ci sta bene la senape in grani.|Serve with the sausage. Coarse mustard goes well with it.
@erwtensoep 120
cut|board|celeriac 500 g, carrots 200 g, potatoes 300 g, onions 2 pc, leeks 1 pc|cubes|Sbuccia sedano rapa, carota e patate e tagliali a cubetti di 1 cm. Trita le cipolle e taglia il porro a mezzi anelli.|Peel the celeriac, carrot and potatoes and cut them into 1 cm cubes. Chop the onions and slice the leek into half rings.
brown|pot|butter 40 g, porkbelly 250 g, porkchops 2 pc|med {dorata da entrambi i lati/browned on both sides}|In una pentola da zuppa sciogli due terzi del burro e rosola la pancetta e le braciole.|In a soup pot, melt two thirds of the butter and brown the pork belly and the chops.
boil|pot|beefstock 680 ml, ~acqua/water||Versa il brodo e circa il doppio di acqua. Porta a bollore.|Add the stock and about twice as much water. Bring to the boil.
simmer|board>pot|splitpeas 500 g, bayleaves, pepper|90' low|Aggiungi le verdure, i piselli spezzati, l'alloro e il pepe in grani. Cuoci piano, mescolando ogni tanto.|Add the vegetables, split peas, bay leaves and peppercorns. Simmer gently, stirring now and then.
cut|pot>board|porkbelly, porkchops|cubes|Togli la carne, stacca l'osso e tagliala a cubetti. Togli l'alloro.|Take out the meat, remove the bone and cut it into cubes. Take out the bay leaves.
brown|board>pan|butter 20 g, porkbelly|5' med {croccanti/crisp}|Rosola i cubetti di pancetta nel resto del burro. Poi rimetti tutta la carne nella pentola.|Fry the pork belly cubes in the rest of the butter. Then put all the meat back into the pot.
simmer|pan>pot|smokedsausage 1 pc, ~braciole a cubetti/diced chops|5' low|Affetta il rookworst e uniscilo alla zuppa. Riporta a bollore, poi cuoci piano.|Slice the smoked sausage and add it to the soup. Bring back to the boil, then simmer gently.
cut|board 2|celery 20 g|chopped|Trita fine il sedano.|Chop the celery finely.
garnish|pot>plate|celery, ryebread 8 slice, bacon 8 slice||Servi in fondine con il sedano sopra, e pane di segale con la pancetta.|Serve in deep bowls with the celery on top, and rye bread with the bacon.
@pannenkoeken 70
mix|bowl|flour 300 g, salt||Setaccia la farina con il sale in una ciotola grande.|Sift the flour with the salt into a large bowl.
whisk|bowl|eggs 2 pc, milk 250 ml|{liscia/smooth}|Aggiungi le uova e metà del latte. Sbatti con la frusta.|Add the eggs and half the milk. Whisk.
whisk|bowl|milk 250 ml|{liscia/smooth}|Unisci il resto del latte.|Whisk in the rest of the milk.
rest|bowl||30'|Copri con la pellicola e lascia riposare a temperatura ambiente.|Cover with cling film and leave at room temperature.
melt|pan|butter 30 g||Sciogli un po' di burro in una padella da 24 cm: un ottavo per ogni pancake.|Melt a little butter in a 24 cm pan: an eighth for each pancake.
fry|bowl>pan||2' med {asciutto sopra, dorato sotto/dry on top, golden underneath}|Versa un mestolo di pastella e gira la padella, così copre tutto il fondo.|Pour in a ladle of batter and tilt the pan so it covers the bottom.
flip|pan||1' med|Girala e cuoci l'altro lato.|Turn it and cook the other side.
plate|pan>plate|||Tienila al caldo sotto un piatto e continua con il resto.|Keep it warm under a plate and carry on with the rest.
@poffertjes 45
whisk|bowl|eggs 2 pc, milk 500 ml||Sbatti le uova con il latte.|Whisk the eggs with the milk.
whisk|bowl|flour 250 g, bakingpowder 1 tsp, salt|{liscia/smooth}|Unisci farina, lievito e sale e mescola fino a una pastella liscia.|Add the flour, baking powder and salt and mix to a smooth batter.
rest|bowl||30'|Copri e lascia riposare. Poi mescola di nuovo e versa la pastella in una brocca con il becco.|Cover and let it rest. Then stir again and pour the batter into a jug with a spout.
melt|pot|butter 50 g|low|Sciogli metà del burro.|Melt half the butter.
heat|pan||4' med|Scalda la padella per poffertjes.|Heat the poffertjes pan.
brush|pot>pan|||Spennella bene le cavità con il burro fuso.|Brush the hollows generously with the melted butter.
fry|bowl>pan||2-3' med {marrone chiaro sotto/light brown underneath}|Riempi le cavità fino al bordo. La pastella deve fare subito le bolle, altrimenti la padella non è abbastanza calda.|Fill the hollows to the rim. The batter should bubble at once, otherwise the pan isn't hot enough.
flip|pan||1' med {marrone chiaro/light brown}|Girali e cuoci l'altro lato. Continua con il resto della pastella.|Turn them and cook the other side. Carry on with the rest of the batter.
garnish|pan>plate|butter 50 g, icingsugar 100 g||Servi con il resto del burro e lo zucchero a velo.|Serve with the rest of the butter and the icing sugar.
@chili 135
cut|board|garlic 3 clove, onions 3 pc, chilli 1 pc|chopped|Trita aglio e cipolle. Togli un po' di semi al peperoncino e taglialo a pezzetti.|Chop the garlic and onions. Remove some of the seeds from the chilli and cut it up.
cut|board 2|peppers 250 g|cubes|Taglia il peperone a cubetti.|Dice the pepper.
brown|pot|oliveoil 15 ml, mincebeef 800 g, salt|10' med {ben rosolata/well browned}|In una casseruola scalda metà dell'olio e rosola la carne con il sale. Sfuma con un mestolo di brodo.|In a casserole, heat half the oil and brown the mince with the salt. Add a ladle of stock.
move|pot>bowl|mincebeef||Togli la carne e tienila da parte.|Take out the meat and set it aside.
stir|board>pot|oliveoil 15 ml||Nella stessa pentola versa il resto dell'olio e soffriggi cipolle, aglio e peperoncino.|In the same pot, add the rest of the oil and fry the onions, garlic and chilli.
stir|board 2>pot|pepper, brownsugar 1 tsp, cumin 1 tsp|10' med|Aggiungi peperone, sale, pepe, zucchero, cumino e, se ce l'hai, un cucchiaino di coriandolo in polvere. Sfuma con un mestolo di brodo.|Add the pepper, salt, black pepper, sugar, cumin and, if you have it, a teaspoon of ground coriander. Add a ladle of stock.
simmer|bowl>pot|mincebeef, passata 500 g, beefstock 360 ml|60' med|Rimetti la carne e aggiungi la passata e il resto del brodo. Mescola ogni tanto e aggiungi liquido se asciuga.|Return the meat and add the passata and the rest of the stock. Stir now and then and add liquid if it dries out.
simmer|pot|blackbeans 1170 g|40' low|Unisci i fagioli con un po' del loro liquido e cuoci a fuoco medio-basso.|Add the beans with some of their liquid and cook over medium-low heat.
rest|pot||10'|Spegni e lascia riposare.|Turn off the heat and let it rest.
garnish|pot>plate|coriander 1 bunch||Servi caldo con il coriandolo fresco.|Serve hot with fresh coriander.
@curry 70
cut|board|chickenthighs 1200 g|cubes|Disossa le cosce e taglia la carne a pezzi di 3 cm.|Bone the thighs and cut the meat into 3 cm pieces.
cut|board 2|onions 1 pc, garlic 2 clove, chilli 2 pc, ginger 20 g|chopped|Trita la cipolla. Togli il germe all'aglio e quasi tutti i semi ai peperoncini. Sbuccia lo zenzero e taglialo a dadini.|Chop the onion. Remove the germ from the garlic and most of the seeds from the chillies. Peel the ginger and dice it.
stir|board 2>pan|oliveoil|10'|Soffriggi tutto in un filo d'olio, mescolando spesso.|Fry everything in a drizzle of oil, stirring often.
mix|bowl|turmeric 2 tsp, paprika 2 tsp, cinnamon 1 tsp, pepper, salt||Mescola le spezie. La ricetta aggiunge anche un cucchiaino di coriandolo in polvere e uno di pepe di Cayenna.|Mix the spices. The recipe also adds a teaspoon each of ground coriander and cayenne.
stir|bowl>pan||2'|Aggiungile in padella e tostale, mescolando.|Add them to the pan and toast them, stirring.
brown|board>pan|chickenthighs|{rosolato da tutti i lati/browned all over}|Unisci il pollo e rosolalo bene.|Add the chicken and brown it well.
simmer|pan|~acqua/water|35' med|Copri d'acqua e cuoci a fuoco medio.|Cover with water and cook over medium heat.
drain|colander|greekyogurt 100 g||Intanto fai scolare lo yogurt, a temperatura ambiente.|Meanwhile let the yogurt drain, at room temperature.
mix|colander>pan||off|Spegni il fuoco e unisci lo yogurt.|Turn off the heat and stir in the yogurt.
garnish|pan>plate|coriander 1 bunch||Aggiungi il coriandolo tritato. Servi con riso basmati.|Add the chopped coriander. Serve with basmati rice.
@burger 25
mix|bowl|mincebeef 300 g, mincepork 100 g, pepper|{uniforme/even}|Impasta le due carni con il pepe.|Knead the two meats with pepper.
chill|bowl||{mentre prepari il resto/while you prepare the rest}|Copri con la pellicola e metti in frigo.|Cover with cling film and put in the fridge.
spread|plate|burgerbuns 2 pc, mayo||Taglia i panini a metà e spalma la maionese sulla base.|Halve the buns and spread mayonnaise on the bottoms.
cut|board|gherkins 1 jar|slices|Affetta sottili alcuni cetriolini.|Slice a few gherkins thinly.
layer|plate|lettuce 1 pc||Metti una foglia di lattuga su ogni base.|Put a lettuce leaf on each bottom half.
shape|bowl>board 2|||Forma palline da circa 100 g, due per panino.|Shape balls of about 100 g, two per bun.
heat|pan||hi {caldissima/very hot}|Scalda una padella di ghisa o acciaio, non antiaderente.|Heat a cast-iron or steel pan, not a non-stick one.
fry|board 2>pan||1' hi|Metti una pallina nella padella e schiacciala subito, forte, con una pressa.|Put a ball in the pan and press it flat at once, hard, with a burger press.
flip|pan||1.5' hi|Girala una volta sola con la spatola.|Turn it just once with a spatula.
layer|pan>plate|cheddar 4 slice||Metti subito il cheddar sulla carne, così si scioglie. Due hamburger per panino.|Lay the cheddar on the meat straight away, so it melts. Two patties per bun.
garnish|board>plate|gherkins, ketchup||Aggiungi i cetriolini, spalma il ketchup sulla parte alta e chiudi. Servi subito.|Add the gherkins, spread ketchup on the top half and close. Serve at once.
@tacos 30
preheat|oven||180°|Scalda il forno per i gusci.|Heat the oven for the shells.
cut|board|onions 2 pc|chopped|Trita fine le cipolle.|Chop the onions finely.
brown|board>pan|onions, mincebeef 500 g, spices 2 tbsp, garlic 1 clove, salt|12' hi|Rosola la carne senza grassi con tre quarti della cipolla, le spezie, l'aglio e un po' di sale. Mescola spesso.|Brown the mince without fat with three quarters of the onion, the spices, garlic and a little salt. Stir often.
simmer|pan|tompaste 4 tbsp, ~acqua calda/hot water|5' med|Unisci il concentrato e un bicchiere scarso di acqua calda.|Add the tomato paste and just under a glass of hot water.
cut|board 2|cherrytom 380 g, coriander 15 g, chilli 1 pc|cubes|Togli i semi ai pomodorini e tagliali a dadini di mezzo centimetro. Trita coriandolo e peperoncino.|Remove the seeds from the tomatoes and dice them, half a centimetre. Chop the coriander and chilli.
mix|board 2>bowl|limes 2 pc, sugar 1 tsp||Per la salsa mescolali con il resto della cipolla, il succo dei lime, lo zucchero e un pizzico di sale.|For the salsa, mix them with the rest of the onion, the lime juice, sugar and a pinch of salt.
bake|tray|tacoshells 12 pc|5' 180°|Scalda i gusci come dice la confezione.|Heat the shells as the pack says.
stuff|tray>plate|~carne/mince, iceberg 100 g, gratedcheese 75 g, ~salsa di pomodoro/tomato salsa||Riempi ogni taco: carne, lattuga a striscioline, formaggio e salsa. Servi subito.|Fill each taco: mince, shredded lettuce, cheese and salsa. Serve at once.
@shepherd 150
cut|board|onions 2 pc, carrots 1 pc, celery 2 stick|chopped|Trita fine le cipolle. Taglia carota e sedano a dadini.|Chop the onions finely. Dice the carrot and celery.
stir|board>pan|butter 40 g, oliveoil 3 tbsp|med {morbide, qualche minuto/soft, a few minutes}|Sciogli un terzo del burro con l'olio e fai appassire le verdure.|Melt a third of the butter with the oil and soften the vegetables.
brown|pan|mincelamb 600 g|{ben rosolata/well browned}|Aggiungi la carne e sgranala con un cucchiaio di legno.|Add the mince and break it up with a wooden spoon.
simmer|pan|bayleaves, thyme 1 sprig, tompaste 4 tbsp, worcester 2 tbsp, beefstock 800 ml|45' low {denso come un ragù/thick like a ragù}|Unisci alloro, timo, concentrato, salsa Worcestershire e brodo. Porta a bollore, poi cuoci piano.|Add the bay, thyme, tomato paste, Worcestershire sauce and stock. Bring to the boil, then simmer gently.
simmer|pan|frozenpeas 300 g, salt, pepper|{piselli teneri/tender peas}|Aggiungi i piselli, sala e pepa.|Add the peas, salt and pepper.
boil|pot|~acqua/water, potatoes 1000 g|30' {morbide/tender}|Intanto lessa le patate con la buccia in acqua salata. Sbucciale ancora calde.|Meanwhile boil the potatoes in their skins in salted water. Peel them while warm.
mash|pot>bowl|potatoes, milk 200 ml, butter 80 g||Passale allo schiacciapatate e unisci il latte caldo e il resto del burro.|Press them through a ricer and add the warm milk and the rest of the butter.
mix|bowl|~tuorli/egg yolks=eggs 2 pc, nutmeg||Unisci i tuorli, sale, pepe e noce moscata.|Stir in the yolks, salt, pepper and nutmeg.
layer|pan>dish|||Togli l'alloro. Distribuisci la carne in una pirofila e livellala.|Take out the bay leaves. Spread the meat in an ovenproof dish and level it.
spread|bowl>dish|||Copri la carne con il purè a ciuffi, con una sacca da pasticcere o un cucchiaio.|Cover the meat with the mash in peaks, with a piping bag or a spoon.
bake|dish||30' 200° {patate dorate/golden potatoes}|Cuoci in forno. Negli ultimi 10 minuti accendi il grill.|Bake it. For the last 10 minutes, switch on the grill.
rest|dish||10'|Lascia riposare prima di servire.|Let it rest before serving.
@quiche 170
mix|bowl|flour 250 g, butter 125 g, eggs 1 pc, salt|{sabbioso/crumbly}|Nel mixer lavora farina, burro freddo a pezzi, un uovo e il sale, a scatti.|In a food processor, pulse the flour, cold butter in pieces, one egg and the salt.
knead|bowl>board|||Compatta in fretta l'impasto sul piano.|Bring the dough together quickly on the worktop.
chill|board>dish||60'|Avvolgilo nella pellicola e mettilo in frigo per almeno un'ora.|Wrap it in cling film and put it in the fridge for at least an hour.
cut|board 2|pancetta 200 g|pieces|Togli la cotenna alla pancetta e tagliala a pezzetti di 1 cm.|Remove the rind from the pancetta and cut it into 1 cm pieces.
boil|board 2>pot|~acqua/water|50s|Sbollentala, scolala e falla raffreddare.|Blanch it, drain it and let it cool.
grate|plate|gruyere 150 g||Grattugia il formaggio a fori larghi.|Grate the cheese coarsely.
roll|dish>board||{3-4 mm}|Stendi l'impasto sul piano leggermente infarinato.|Roll out the dough on a lightly floured surface.
layer|board>tin|||Fodera una tortiera da 28 cm imburrata, taglia i bordi e bucherella il fondo.|Line a buttered 28 cm dish, trim the edges and prick the base.
sprinkle|pot>tin|pancetta, gruyere||Metti sul fondo tre quarti del formaggio e la pancetta.|Put three quarters of the cheese and the pancetta on the base.
whisk|bowl 2|cream 450 ml, eggs 4 pc, pepper, nutmeg||Sbatti la panna con tre uova intere e un tuorlo, sale, pepe e noce moscata.|Whisk the cream with three whole eggs and one yolk, salt, pepper and nutmeg.
pour|bowl 2>tin|~formaggio rimasto/the rest of the cheese||Versa sulla base e cospargi con il formaggio rimasto.|Pour it over the base and sprinkle with the remaining cheese.
bake|tin||50-60' 180°|Cuoci in forno statico già caldo.|Bake in a hot oven without fan.
cool|tin|||Lasciala intiepidire prima di servirla.|Let it cool a little before serving.
@couscous 45
cut|board|courgettes 150 g, carrots 150 g, peppers 150 g|cubes|Togli la parte bianca alle zucchine. Taglia a dadini zucchine, carote e peperoni.|Remove the white core from the courgettes. Dice the courgettes, carrots and peppers.
cut|board 2|onions 100 g, chilli 0.5 pc|chopped|Trita la cipolla e affetta il peperoncino, senza semi se vuoi.|Chop the onion and slice the chilli, without the seeds if you like.
cut|board 3|aubergines 150 g|slices|Affetta sottile la melanzana, a triangolini.|Slice the aubergine thinly, into small triangles.
brown|board 3>pan|oliveoil 0.5 tbsp, salt|5' hi {dorata/golden}|Rosola la melanzana in un filo d'olio e sala a metà cottura.|Fry the aubergine in a drizzle of oil and salt it halfway.
move|pan>plate|aubergines||Toglila e tienila da parte.|Take it out and set it aside.
stir|board 2>pan|garlic 1 clove, ~carote e peperoni/carrots and peppers|6' hi {ancora croccanti/still crisp}|Nella stessa padella, con altro olio, salta aglio, cipolla e peperoncino con carote e peperoni.|In the same pan, with a little more oil, fry the garlic, onion and chilli with the carrots and peppers.
stir|board>pan|courgettes|3-4' hi|Aggiungi le zucchine, poi togli l'aglio.|Add the courgettes, then take out the garlic.
stir|plate>pan|aubergines, freshpeas 50 g|2'|Unisci i piselli e la melanzana e regola di sale.|Add the peas and the aubergine and season with salt.
mix|pan|basil 1 bunch, almonds 20 g|off|Spegni, unisci basilico e mandorle e lascia intiepidire.|Turn off the heat, add the basil and almonds and let it cool a little.
mix|bowl|couscous 200 g, oliveoil 0.5 tbsp, turmeric 1 tbsp||Condisci il couscous con sale, olio e curcuma.|Season the couscous with salt, oil and turmeric.
rest|bowl|stock 400 ml|5' {liquido assorbito/liquid absorbed}|Versa il brodo bollente, mescola e copri con la pellicola.|Pour in the boiling stock, stir and cover with cling film.
toss|bowl>pan|||Sgrana il couscous con una forchetta e uniscilo alle verdure.|Fluff the couscous with a fork and add it to the vegetables.
plate|pan>plate|||Servi con foglie di basilico e un filo d'olio.|Serve with basil leaves and a drizzle of oil.
@ratatouille 65
cut|board|aubergines 280 g|cubes|Lava le verdure. Taglia la melanzana a cubetti di 1,5 cm.|Wash the vegetables. Cut the aubergine into 1.5 cm cubes.
brown|board>pan|oliveoil, salt|8-10' med {dorate/golden}|Scalda parecchio olio in una padella antiaderente e rosola la melanzana con il sale.|Heat a generous amount of oil in a non-stick pan and brown the aubergine with salt.
move|pan>bowl|aubergines||Mettila da parte in una ciotola.|Set it aside in a bowl.
cut|board|courgettes 200 g|cubes|Taglia le zucchine a cubetti uguali.|Cut the courgettes into cubes of the same size.
stir|board>pan|~olio/oil|5-6' med|Aggiungi olio nella stessa padella e cuoci le zucchine con un pizzico di sale.|Add oil to the same pan and cook the courgettes with a pinch of salt.
move|pan>bowl|courgettes||Metti anche loro nella ciotola.|Put them in the bowl too.
cut|board 2|peppers 300 g, tomatoes 250 g|cubes|Togli semi e filamenti ai peperoni. Tagliali a cubetti insieme ai pomodori.|Remove the seeds and membranes from the peppers. Dice them, and the tomatoes too.
cut|board|onions 120 g, garlic 1 clove|chopped|Trita fine cipolla e aglio.|Chop the onion and garlic finely.
stir|board>pan|~olio/oil|2-3' med|Soffriggili nella padella con un po' d'olio.|Fry them in the pan with a little oil.
stir|board 2>pan||10' med|Aggiungi peperoni e pomodori, e sala.|Add the peppers and tomatoes, and salt.
simmer|bowl>pan||20' {tutto tenero/everything tender}|Rimetti melanzane e zucchine e finisci la cottura.|Return the aubergine and courgettes and finish cooking.
garnish|pan>plate|thyme 1 sprig, basil 1 bunch, parsley 1 bunch||Unisci timo, basilico e un po' di prezzemolo, poi servi.|Stir in the thyme, basil and a little parsley, then serve.|Il prezzemolo è tra gli ingredienti, ma il procedimento non lo nomina. / The parsley is in the ingredients, but the method doesn't mention it.
@caesar 30
preheat|oven||200°|Scalda il forno (180 °C se è ventilato).|Heat the oven (180 °C with a fan).
season|tray|ciabatta 1 pc, oliveoil 2 tbsp||Strappa la ciabatta a pezzi grossi, mettili su una teglia e massaggiali con l'olio.|Tear the ciabatta into big pieces, spread them on a tray and rub in the oil.
bake|tray||8-10' 200°|Cuoci i crostini, girandoli qualche volta.|Bake the croutons, turning them a few times.
season|board|chickenbreast 2 pc, oliveoil 1 tbsp||Ungi il petto di pollo con il resto dell'olio, sala e pepa.|Rub the chicken with the rest of the oil and season.
heat|pan||1' med {calda, non fumante/hot, not smoking}|Scalda una padella.|Heat a pan.
fry|board>pan|chickenbreast|4' med|Cuoci il pollo senza muoverlo.|Lay in the chicken and don't move it.
flip|pan||4' med {niente rosa dentro, succo chiaro/no pink inside, clear juices}|Giralo e cuoci l'altro lato. Controlla con la punta di un coltello nel punto più spesso.|Turn it and cook the other side. Check with the tip of a knife in the thickest part.
crush|bowl|garlic 1 clove, anchovies 2 pc||Schiaccia l'aglio e pesta le acciughe con una forchetta sul bordo della ciotola.|Crush the garlic and mash the anchovies with a fork against the side of the bowl.
mix|bowl|mayo 5 tbsp, vinegar 1 tbsp, parmesan|{come lo yogurt/like yogurt}|Unisci maionese, aceto e una manciata di Parmigiano grattugiato. Se è troppo densa, aggiungi qualche cucchiaino d'acqua.|Add the mayonnaise, vinegar and a handful of grated Parmesan. If it's too thick, stir in a few teaspoons of water.
cut|board 2|romaine 1 pc|pieces|Spezza la lattuga a pezzi grandi.|Tear the lettuce into large pieces.
toss|board 2>bowl 2|~metà del pollo/half the chicken, ~metà dei crostini/half the croutons, ~salsa/dressing||Unisci alla lattuga metà del pollo a strisce, metà dei crostini e quasi tutta la salsa.|Toss the lettuce with half the chicken, in strips, half the croutons and most of the dressing.
garnish|bowl 2>plate|~il resto/the rest||Finisci con il resto del pollo, dei crostini e della salsa, e scaglie di Parmigiano. Servi subito.|Top with the rest of the chicken, croutons and dressing, and shavings of Parmesan. Serve at once.
@greca 20
cut|board|blackolives 8 pc|pieces|Taglia ogni oliva in 3 pezzi.|Cut each olive into 3 pieces.
marinate|board>bowl|vinegar, oliveoil|120-180'|Condisci le olive con olio, aceto e un pizzico di sale e massaggiale. Lasciale a temperatura ambiente, così diventano più delicate.|Dress the olives with oil, vinegar and a pinch of salt and rub them in. Leave them at room temperature, so they turn milder.
cut|board 2|feta 200 g|cubes|Taglia la feta a cubetti.|Cut the feta into cubes.
cut|board 3|cucumber 2 pc|slices|Dividi i cetrioli per il lungo senza sbucciarli, togli i semi e affettali sottili.|Halve the cucumbers lengthways without peeling them, scoop out the seeds and slice them thinly.
cut|board 3|tomatoes 250 g, cherrytom 4 pc|slices|Affetta i pomodori e taglia i ciliegini in quattro.|Slice the tomatoes and quarter the cherry tomatoes.
cut|board 3|onions 1 pc, springonion 1 pc|pieces|Taglia la cipolla a pezzetti e affetta sottile la parte bianca del cipollotto.|Cut the onion into small pieces and thinly slice the white part of the spring onion.
layer|board 3>plate|||Sul piatto metti i ciliegini in cerchio e i cetrioli al centro. Poi cipolle, pomodori e ancora cipolle.|Arrange the cherry tomatoes in a ring on the plate, with the cucumber in the middle. Then onions, tomatoes and more onions.
garnish|board 2>plate|~olive marinate/marinated olives, feta||Aggiungi la feta e le olive.|Add the feta and the olives.
sprinkle|plate|pepper, oregano||Finisci con un filo d'olio, pepe e origano. Servi subito.|Finish with a drizzle of oil, pepper and oregano. Serve at once.
@guacamole 20
cut|board|onions 0.5 pc|chopped|Trita fine la cipolla.|Chop the onion finely.
cut|board 2|avocado 2 pc|halves|Dividi gli avocado a metà e togli il nocciolo.|Halve the avocados and remove the stones.
squeeze|board 2>bowl|limes 1 pc, salt||Metti la polpa in un mortaio o in una ciotola. Aggiungi il succo del lime e il sale.|Scoop the flesh into a mortar or bowl. Add the lime juice and salt.
mash|bowl||2' {cremosa/creamy}|Schiaccia con delicatezza.|Mash gently.
cut|board 3|tomatoes 100 g|cubes|Togli i semi ai pomodori e tagliali a cubetti di mezzo centimetro.|Remove the seeds from the tomatoes and cut them into half-centimetre cubes.
mix|board>bowl|~pomodori/tomatoes||Unisci la cipolla e i pomodori. Tieni qualche cubetto per decorare.|Stir in the onion and tomatoes. Keep a few cubes for the top.
garnish|bowl|coriander 1 bunch||Trita il coriandolo, uniscilo e decora con i cubetti di pomodoro.|Chop the coriander, stir it in and top with the tomato cubes.
@pancakes 30
melt|pot|butter 25 g|low|Sciogli il burro e fallo intiepidire.|Melt the butter and let it cool to lukewarm.
separate|bowl|~tuorli/egg yolks=eggs 2 pc||Separa i tuorli dagli albumi, in due ciotole.|Separate the yolks and whites into two bowls.
whisk|pot>bowl|milk 200 ml||Sbatti i tuorli con il burro tiepido e il latte.|Whisk the yolks with the lukewarm butter and the milk.
whisk|bowl|flour 125 g, bakingpowder 6 g, salt|{liscio/smooth}|Setaccia dentro farina e lievito, aggiungi un pizzico di sale e mescola.|Sift in the flour and baking powder, add a pinch of salt and mix.
whip|bowl 2|~albumi/egg whites, sugar 15 g|{a neve ferma/stiff peaks}|Monta gli albumi, aggiungendo lo zucchero poco alla volta.|Whip the egg whites, adding the sugar a little at a time.
fold|bowl 2>bowl|||Incorporali alla pastella con delicatezza, dal basso verso l'alto.|Fold them gently into the batter, from the bottom up.
heat|pan||med|Scalda una padella antiaderente e ungila appena di burro, con carta da cucina.|Heat a non-stick pan and grease it lightly with butter, using kitchen paper.
fry|bowl>pan||2' med {bollicine in superficie/bubbles on top}|Versa un mestolo di pastella al centro.|Pour a ladle of batter into the middle.
flip|pan||med {dorato/golden}|Giralo con la spatola e cuoci un attimo l'altro lato. Continua con il resto.|Turn it with a spatula and cook the other side briefly. Carry on with the rest.
garnish|pan>plate|maplesyrup, blackberries, raspberries||Impilali solo al momento di servire. Aggiungi tanto sciroppo d'acero e i frutti di bosco.|Stack them only when you serve. Add plenty of maple syrup and the berries.
@bananabread 80
squeeze|bowl|lemons 0.5 pc||Spremi mezzo limone.|Squeeze half a lemon.
mash|bowl|bananas 4 pc|{una purea/a purée}|Taglia le banane a rondelle, bagnale con il limone e schiacciale con una forchetta.|Slice the bananas, toss them in the lemon juice and mash them with a fork.
whip|bowl 2|butter 120 g, sugar 120 g|{cremoso/creamy}|Lavora il burro morbido a pezzi con lo zucchero, con le fruste a velocità media.|Beat the soft butter, in pieces, with the sugar at medium speed.
whip|bowl 2|eggs 2 pc||Aggiungi le uova una alla volta.|Add the eggs one at a time.
whip|bowl 2|bakingpowder 6 g, salt||Unisci il lievito e un pizzico di sale.|Add the baking powder and a pinch of salt.
fold|bowl>bowl 2|||Incorpora la purea di banane con la spatola.|Fold in the banana purée with a spatula.
whisk|bowl 2|cinnamon, flour 200 g|{liscio, senza grumi/smooth, no lumps}|Unisci la cannella e la farina setacciata. Mescola con una frusta a mano, senza esagerare.|Add the cinnamon and the sifted flour. Mix with a hand whisk, without overdoing it.
pour|bowl 2>tin|||Imburra e infarina uno stampo da plumcake (22,5×8,5 cm). Versa l'impasto e livellalo.|Butter and flour a loaf tin (22.5×8.5 cm). Pour in the batter and level it.
cut|tin||slices|Passa un coltello nel burro fuso e incidi la superficie per il lungo, così si apre al centro.|Dip a knife in melted butter and score the top lengthways, so it splits in the middle.
bake|tin||60' 180° {lo stecchino esce asciutto/a toothpick comes out dry}|Cuoci in forno statico già caldo.|Bake in a hot oven without fan.
cool|tin|||Lascialo raffreddare nello stampo, poi sformalo e taglialo a fette.|Let it cool in the tin, then turn it out and slice it.
@brownies 60
melt|bowl|darkchoc 260 g|{liscio/smooth}|Trita il cioccolato e scioglilo a bagnomaria o al microonde.|Chop the chocolate and melt it over hot water or in the microwave.
melt|pot|butter 150 g|low|Sciogli il burro.|Melt the butter.
mix|pot>bowl||{tiepido/lukewarm}|Uniscilo al cioccolato mescolando con forza, poi fallo intiepidire.|Stir it into the chocolate vigorously, then let it cool to lukewarm.
toast|pan|hazelnuts 170 g|{profumate/fragrant}|Tosta le nocciole in padella e mettile da parte.|Toast the hazelnuts in a pan and set them aside.
whip|bowl 2|eggs 2 pc, sugar 160 g, salt|{chiare e spumose/pale and frothy}|Monta le uova a temperatura ambiente con lo zucchero e un pizzico di sale.|Whip the eggs, at room temperature, with the sugar and a pinch of salt.
whip|bowl>bowl 2||2'|Unisci il cioccolato tiepido, con le fruste in movimento.|Add the lukewarm chocolate with the beaters running.
whisk|bowl 2|flour 90 g, cocoa 20 g|{lucido e uniforme/glossy and even}|Setaccia dentro farina e cacao e mescola.|Sift in the flour and cocoa and mix.
fold|pan>bowl 2|hazelnuts||Incorpora le nocciole con la spatola.|Fold in the hazelnuts with a spatula.
pour|bowl 2>tin|||Fodera uno stampo da 21×28 cm con carta forno, versa l'impasto e livellalo.|Line a 21×28 cm tin with baking paper, pour in the batter and level it.
bake|tin||25' 180° {una crosticina sopra/a crust on top}|Cuoci in forno statico già caldo.|Bake in a hot oven without fan.
cool|tin||{freddo/cold}|Lascialo raffreddare del tutto nello stampo.|Let it cool completely in the tin.
cut|tin>board||cubes|Taglialo a quadrotti.|Cut it into squares.
`;
  const P = window.LS_PRODUCTS, D = new Map(window.LS_DISHES.map(d => [d.id, d])), G = new Map(); let cur = null;
  TEXT.trim().split("\n").forEach(l => { if (l[0] === "@"){ const [h, it, en] = l.slice(1).split("|"), [id, min] = h.split(" "); G.set(id, cur = { min: +min, why: { it, en }, steps: [] }); } else cur.steps.push(l.split("|")); });
  const two = (s, l) => { const p = String(s || "").split("/"); return (l === "it" ? p[0] : p[1] || p[0]).trim(); };
  /* half a bunch is "some", half an onion is ½ */
  function amount(n, u, f, l){
    if (!n) return ""; n *= f; if (["bunch", "pack", "jar"].includes(u) && n < 1) return l === "it" ? "un po'" : "some";
    if (["g", "ml"].includes(u)) n = n < 20 || f === 1 ? Math.round(n * (n < 10 ? 2 : 1)) / (n < 10 ? 2 : 1) : Math.round(n / 5) * 5; else n = Math.max(.5, Math.round(n * 2) / 2);
    const h = n % 1 === .5 && !["g", "ml"].includes(u), t = window.LS_local.show({ n: h ? Math.floor(n) || 1 : n, u }, l); return h ? t.replace(/^\d+/, x => (n < 1 ? "" : x) + "½") : t;
  }
  function adds(s, f, l){
    return !s ? [] : s.split(", ").map(a => {
      let name = "", q = a; if (a[0] === "~"){ const i = a.indexOf("="); if (i < 0){ const m = /^~(.+?)(?: (\d[\d.]*) (\w+))?$/.exec(a); return { name: two(m[1], l), amount: amount(+m[2], m[3], f, l) }; } name = two(a.slice(1, i), l); q = a.slice(i + 1); }
      const [key, n, u] = q.split(" "); return Object.assign({ item: "p-" + key, key, n: +n || 0, u, amount: amount(+n, u, f, l) }, name ? { name } : {});
    });
  }
  function raw(id, lang, f){
    const g = G.get(id), d = D.get(id), l = lang === "it" ? "it" : "en"; if (!g || !d) return null; if (d.makes) f = 1; f = f || 1;
    return { status: g.why.it ? "partial" : "ok", why: g.why[l] || "", lang: l, serves: d.makes ? "" : String(Math.round(d.n * f)), minutes: g.min || "", steps: g.steps.map(([verb, where, add, facts, it, en, un]) => {
      const o = { do: verb, text: l === "it" ? it : en, add: adds(add, f, l) }, w = where.split(">"); o.in = w.pop(); if (w.length) o.from = w[0];
      const u = /\{(.*)\}/.exec(facts); if (u) o.until = two(u[1], l); facts.replace(/\{.*\}/, "").trim().split(" ").filter(Boolean).forEach(x => { if (/'$/.test(x)) o.min = x.slice(0, -1); else if (/^\d+s$/.test(x)) o.min = x; else if (/°$/.test(x)) o.temp = parseInt(x); else if ({ low: 1, med: 1, hi: 1, off: 1 }[x]) o.heat = { med: "medium", hi: "high" }[x] || x; else o.cut = x; });
      if (un) o.unsure = un.split(" / ")[l === "it" ? 0 : 1]; return o; }) };
  }
  const items = (id, lang, f) => { const d = D.get(id), l = lang === "it" ? "it" : "en", o = l === "it" ? "en" : "it"; return d.add.split(", ").map(a => { const [key, n, u] = a.split(" "); return { id: "p-" + key, key, name: P[key][l], tr: { [o]: P[key][o] }, aisle: P[key].aisle, home: !!P[key].home, fx: "", qty: amount(+n, u, d.makes ? 1 : f || 1, l) }; }); };
  return { raw, items, has: id => G.has(id), ids: () => [...G.keys()], adds };
})();
