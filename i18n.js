/* La Spesa: languages.
   UI   – interface strings (menu, sheets, toasts).
   AISLES – store aisles with a language-independent key, in store-walk order. Lists may use the key or any of the names.
   DOG  – the mascot's default lines per language. A list can override any of them with "mascot.lines".
   To add a language: add a column to UI, a name to each aisle, and a DOG block. Keys missing in a language fall back to English. */
window.LS_LANGS = { en: "English", it: "Italiano", fr: "Français", nl: "Nederlands" };

window.LS_UI = {
  en: {
    legal: "La Spesa is a free hobby project, not connected to any supermarket, brand or recipe site. Their names belong to them. Every dish links to the recipe it follows.",
    upT: "Updates", upV: "Version {x}", upReady: "Version {x} is ready", upTo: "Update to {x}", upSee: "See", upGo: "Update now", upLater: "Not now", upLook: "Looking for a newer version…", upNone: "You have the newest version.", upOff: "I can't look for updates now. Try again when you are online.", upPc: "Downloading… {x}%", upAsk: "Android asks you to confirm. The first time it also asks to allow installs from La Spesa.", upErr: "The update didn't work. You can download it from the web page instead.", upWeb: "Open the web page", upKeep: "Your list and your dog stay as they are.",
    byRecipe: "Recipes", byAisle: "Aisles", add: "Add", editing: "Editing the list", done: "Done",
    empty: "The list is empty. Tap <b>Add</b> to put something on it, or import a list from the menu.",
    openRecipe: "Open recipe", allIn: "All {n} in the cart. Tap to show.", ofTotal: "{d} of {t}",
    addItem: "Add item", changeItem: "Change item", labelName: "Name on the label", qty: "Quantity", note: "Translation or note",
    aisle: "Aisle", section: "Section", remove: "Remove", cancel: "Cancel", save: "Save", addToList: "Add to list",
    errName: "Write a name first.", extrasNew: "Extras (new section)", newSection: "New section", changeSection: "Change section",
    title: "Title", course: "Course", none: "None", sectionNote: "Note", link: "Recipe link", deleteSection: "Delete section",
    create: "Create", errTitle: "Give the section a title.", addRow: "+ Add item", newSec: "+ New section",
    phName: "e.g. Semi-skimmed milk", phQty: "e.g. 1 l", phNote: "e.g. for the cream", phAisle: "e.g. Dairy & eggs", phTitle: "e.g. Tiramisù", phNote2: "e.g. 4 people · 180 °C, 30 min",
    menuEdit: "Edit the list", menuEditSub: "Change, remove or add items and sections",
    
    menuShare: "Share as text", menuShareSub: "For WhatsApp", 
    sounds: "Sounds", theme: "Theme",
    themeAuto: "Follow phone", themeLight: "Light", themeDark: "Dark",
    lang: "Language", langAuto: "Follow phone", 
    
    close: "Close",
    importTitle: "Import a list", importLabel: "Paste the list from your AI", importBtn: "Import",
    pasteBtn: "Paste from clipboard", fileBtn: "Open a file",
    importTip: "Long lists: tap Paste from clipboard, open the .json file, or share the list from your AI to La Spesa.",
    clipEmpty: "The clipboard is empty. Copy the list in your AI first.",
    errCut: "The list arrived cut off: {n} characters, and it stops in the middle. Use Paste from clipboard or Open a file instead.",
    errNoBlock: "No {…} block found. Paste the whole answer of your AI.", errNotObj: "That isn't a JSON object.",
    errNoSections: "No \"sections\" list found.", errEmpty: "That list has no sections.",
    imported: "Imported {n} items", undo: "Undo", removed: "Removed {x}", added: "Added {x}", deleted: "Deleted {x}",
    copiedText: "List copied as text", copyFail: "Couldn't copy on this device.",
    products: "products", inStore: "in the store", recipes: "recipes", checkout: "Off to the checkout!", other: "Other",
    steps: "Instructions", step: "Step", missing: "Still to buy ({n})", allBought: "Everything is bought", bought: "Bought", notBought: "Not bought yet",
    stepsDone: "{d} of {t} steps done", timerDone: "Ready!", timerToast: "Timer: {x} is ready!",
    yes: "Yes", no: "No", change: "Change", outfit: "{x}'s hat", outfitSub: "Win one on the scratch card", treat: "Catch the biscuit", treats: "biscuits", scratch: "SCRATCH HERE!", wonHat: "{x} is wearing it!", wonTreats: "biscuits for {x}", hat_party: "Party hat", hat_santa: "Santa hat", hat_crown: "Crown", hat_chef: "Chef's hat", hat_bow: "Pink bow",
    
    mDog: "Dog", newDay: "New shopping day", newDaySub: "Pick the store, add recipes, get a list", dayDone: "Shopping done! Ready for the next one?", dayStart: "Ready to shop?", store: "Supermarket", jOther: "Other", jOtherName: "Name of the supermarket", jPetTitle: "Who's coming along?", jUsagi: "Curly, greedy, loyal", jLocked: "Coming soon", jStoreTitle: "Where are you shopping?", jLangTitle: "Which languages?", jLabels: "Labels at {x}", jLangTip: "The first one is for the labels. The others appear underneath.", jLabel: "Labels", jTrans: "Translation", jTextTitle: "Write or paste your list", jTextTip: "A WhatsApp message is fine as it is.", jTextPh: "e.g. milk, 6 eggs, something for Sunday…", jPaste: "Paste", jLinkTitle: "Recipe links", jLinkTip: "Add as many as you like.", jClaudeTitle: "Ask your AI for the list", jCopyTitle: "Copy the message for your AI", jCopyTip: "It explains everything, so any AI can do it.", jCopy: "Copy the message", jCopied: "Message copied", jShare: "Share", jOpenTitle: "Open your AI and paste it", jOpenTip: "Wait for the answer, then copy it whole.", jAnswerTitle: "Paste the answer here", jNext: "Next", jBack: "Back", jCreate: "Create my list", jErrStore: "Write the name of the supermarket.", jErrLang: "Choose at least one language.", jErrLink: "That doesn't look like a link.", jErrEmpty: "Add some text or at least one link.", jErrAnswer: "Paste the answer first.", jClip: "The clipboard is empty.", jpTitle: "Getting the shop ready…", jpItems: "Products on the list: {n}", jpStore: "{x} set up", jpSmoothie: "Smoothies in the blender: {n}", jpChoice: "Questions for the store: {n}", jpSteps: "Cooking steps: {n}", jpGames: "Biscuits, sniff hunt and scratch card ready", jpNoGames: "Mini games are off", 
    also: "Also:", updated: "List updated ({n} items). Your ticks are still there."
  },
  it: {
    legal: "La Spesa è un progetto gratuito fatto per passione, non legato a supermercati, marchi o siti di ricette. I nomi appartengono a loro. Ogni piatto ha il link alla ricetta che segue.",
    upT: "Aggiornamenti", upV: "Versione {x}", upReady: "È pronta la versione {x}", upTo: "Aggiorna alla {x}", upSee: "Vedi", upGo: "Aggiorna ora", upLater: "Non ora", upLook: "Cerco una versione più nuova…", upNone: "Hai già la versione più nuova.", upOff: "Ora non riesco a cercare aggiornamenti. Riprova quando sei online.", upPc: "Scarico… {x}%", upAsk: "Android ti chiede conferma. La prima volta chiede anche di permettere le installazioni da La Spesa.", upErr: "L'aggiornamento non è riuscito. Puoi scaricarlo dalla pagina web.", upWeb: "Apri la pagina web", upKeep: "La tua lista e il tuo cane restano come sono.",
    byRecipe: "Ricette", byAisle: "Reparti", add: "Aggiungi", editing: "Modifica della lista", done: "Fatto",
    empty: "La lista è vuota. Tocca <b>Aggiungi</b> o importa una lista dal menu.",
    openRecipe: "Apri ricetta", allIn: "Tutti e {n} nel carrello. Tocca per vedere.", ofTotal: "{d} di {t}",
    addItem: "Aggiungi prodotto", changeItem: "Modifica prodotto", labelName: "Nome sull'etichetta", qty: "Quantità", note: "Traduzione o nota",
    aisle: "Reparto", section: "Sezione", remove: "Rimuovi", cancel: "Annulla", save: "Salva", addToList: "Aggiungi alla lista",
    errName: "Scrivi prima un nome.", extrasNew: "Extra (nuova sezione)", newSection: "Nuova sezione", changeSection: "Modifica sezione",
    title: "Titolo", course: "Portata", none: "Nessuna", sectionNote: "Nota", link: "Link alla ricetta", deleteSection: "Elimina sezione",
    create: "Crea", errTitle: "Dai un titolo alla sezione.", addRow: "+ Aggiungi prodotto", newSec: "+ Nuova sezione",
    phName: "es. Latte parzialmente scremato", phQty: "es. 1 l", phNote: "es. per la crema", phAisle: "es. Latticini e uova", phTitle: "es. Tiramisù", phNote2: "es. 4 persone · 180 °C, 30 min",
    menuEdit: "Modifica la lista", menuEditSub: "Cambia, togli o aggiungi prodotti e sezioni",
    
    menuShare: "Condividi come testo", menuShareSub: "Per WhatsApp", 
    sounds: "Suoni", theme: "Tema",
    themeAuto: "Come il telefono", themeLight: "Chiaro", themeDark: "Scuro",
    lang: "Lingua", langAuto: "Come il telefono", 
    
    close: "Chiudi",
    importTitle: "Importa una lista", importLabel: "Incolla la lista della tua AI", importBtn: "Importa",
    pasteBtn: "Incolla dagli appunti", fileBtn: "Apri un file",
    importTip: "Liste lunghe: tocca Incolla dagli appunti, apri il file .json, oppure condividi la lista dalla tua AI a La Spesa.",
    clipEmpty: "Gli appunti sono vuoti. Copia prima la lista nella tua AI.",
    errCut: "La lista è arrivata tagliata: {n} caratteri, e si interrompe a metà. Usa Incolla dagli appunti o Apri un file.",
    errNoBlock: "Nessun blocco {…} trovato. Incolla tutta la risposta della tua AI.", errNotObj: "Non è un oggetto JSON.",
    errNoSections: "Manca la lista \"sections\".", errEmpty: "Quella lista non ha sezioni.",
    imported: "Importati {n} prodotti", undo: "Annulla", removed: "Tolto {x}", added: "Aggiunto {x}", deleted: "Eliminata {x}",
    copiedText: "Lista copiata come testo", copyFail: "Impossibile copiare su questo dispositivo.",
    products: "prodotti", inStore: "al negozio", recipes: "ricette", checkout: "Alla cassa!", other: "Altro",
    steps: "Istruzioni", step: "Passo", missing: "Da comprare ({n})", allBought: "Hai comprato tutto", bought: "Comprato", notBought: "Non ancora comprato",
    stepsDone: "{d} di {t} passi fatti", timerDone: "Pronto!", timerToast: "Timer: {x} è pronto!",
    yes: "Sì", no: "No", change: "Cambia", outfit: "Cappello di {x}", outfitSub: "Si vince col gratta e vinci", treat: "Prendi il biscottino", treats: "biscottini", scratch: "GRATTA QUI!", wonHat: "{x} lo indossa già!", wonTreats: "biscottini per {x}", hat_party: "Cappellino da festa", hat_santa: "Cappello di Natale", hat_crown: "Corona", hat_chef: "Cappello da chef", hat_bow: "Fiocco rosa",
    
    mDog: "Cane", newDay: "Nuova spesa", newDaySub: "Scegli il negozio, aggiungi le ricette, ricevi la lista", dayDone: "Spesa finita! Pronti per la prossima?", dayStart: "Pronti per la spesa?", store: "Supermercato", jOther: "Altro", jOtherName: "Nome del supermercato", jPetTitle: "Chi viene con te?", jUsagi: "Riccia, golosa, fedele", jLocked: "In arrivo", jStoreTitle: "Dove fai la spesa?", jLangTitle: "In quali lingue?", jLabels: "Etichette da {x}", jLangTip: "La prima è per le etichette. Le altre compaiono sotto.", jLabel: "Etichette", jTrans: "Traduzione", jTextTitle: "Scrivi o incolla la lista", jTextTip: "Un messaggio di WhatsApp va bene così com'è.", jTextPh: "es. latte, 6 uova, qualcosa per domenica…", jPaste: "Incolla", jLinkTitle: "Link delle ricette", jLinkTip: "Aggiungine quanti ne vuoi.", jClaudeTitle: "Chiedi la lista alla tua AI", jCopyTitle: "Copia il messaggio per la tua AI", jCopyTip: "Spiega tutto, quindi va bene per ogni AI.", jCopy: "Copia il messaggio", jCopied: "Messaggio copiato", jShare: "Condividi", jOpenTitle: "Apri la tua AI e incollalo", jOpenTip: "Aspetta la risposta e copiala tutta.", jAnswerTitle: "Incolla qui la risposta", jNext: "Avanti", jBack: "Indietro", jCreate: "Crea la lista", jErrStore: "Scrivi il nome del supermercato.", jErrLang: "Scegli almeno una lingua.", jErrLink: "Non sembra un link.", jErrEmpty: "Aggiungi del testo o almeno un link.", jErrAnswer: "Prima incolla la risposta.", jClip: "Gli appunti sono vuoti.", jpTitle: "Preparo il negozio…", jpItems: "Prodotti nella lista: {n}", jpStore: "{x} è pronto", jpSmoothie: "Smoothie nel frullatore: {n}", jpChoice: "Domande in negozio: {n}", jpSteps: "Passi di cucina: {n}", jpGames: "Biscottini, fiuto e gratta e vinci pronti", jpNoGames: "Mini giochi spenti", 
    also: "Anche:", updated: "Lista aggiornata ({n} prodotti). Le spunte restano."
  },
  fr: {
    legal: "La Spesa est un projet gratuit, fait par passion, sans lien avec les supermarchés, marques ou sites de recettes. Leurs noms leur appartiennent. Chaque plat a un lien vers la recette qu'il suit.",
    upT: "Mises à jour", upV: "Version {x}", upReady: "La version {x} est prête", upTo: "Passer à la {x}", upSee: "Voir", upGo: "Mettre à jour", upLater: "Pas maintenant", upLook: "Je cherche une version plus récente…", upNone: "Vous avez la version la plus récente.", upOff: "Impossible de chercher des mises à jour. Réessayez quand vous êtes en ligne.", upPc: "Téléchargement… {x}%", upAsk: "Android vous demande de confirmer. La première fois, il demande aussi d'autoriser les installations depuis La Spesa.", upErr: "La mise à jour n'a pas fonctionné. Vous pouvez la télécharger depuis la page web.", upWeb: "Ouvrir la page web", upKeep: "Votre liste et votre chien restent comme ils sont.",
    byRecipe: "Recettes", byAisle: "Rayons", add: "Ajouter", editing: "Modification de la liste", done: "OK",
    empty: "La liste est vide. Touchez <b>Ajouter</b> ou importez une liste depuis le menu.",
    openRecipe: "Ouvrir la recette", allIn: "Les {n} sont dans le caddie. Touchez pour voir.", ofTotal: "{d} sur {t}",
    addItem: "Ajouter un produit", changeItem: "Modifier le produit", labelName: "Nom sur l'étiquette", qty: "Quantité", note: "Traduction ou note",
    aisle: "Rayon", section: "Section", remove: "Retirer", cancel: "Annuler", save: "Enregistrer", addToList: "Ajouter à la liste",
    errName: "Écrivez d'abord un nom.", extrasNew: "Extras (nouvelle section)", newSection: "Nouvelle section", changeSection: "Modifier la section",
    title: "Titre", course: "Plat", none: "Aucun", sectionNote: "Note", link: "Lien de la recette", deleteSection: "Supprimer la section",
    create: "Créer", errTitle: "Donnez un titre à la section.", addRow: "+ Ajouter un produit", newSec: "+ Nouvelle section",
    phName: "ex. Lait demi-écrémé", phQty: "ex. 1 l", phNote: "ex. pour la crème", phAisle: "ex. Crèmerie", phTitle: "ex. Tiramisù", phNote2: "ex. 4 personnes · 180 °C, 30 min",
    menuEdit: "Modifier la liste", menuEditSub: "Changer, retirer ou ajouter produits et sections",
    
    menuShare: "Partager en texte", menuShareSub: "Pour WhatsApp", 
    sounds: "Sons", theme: "Thème",
    themeAuto: "Comme le téléphone", themeLight: "Clair", themeDark: "Sombre",
    lang: "Langue", langAuto: "Comme le téléphone", 
    
    close: "Fermer",
    importTitle: "Importer une liste", importLabel: "Collez la liste de votre IA", importBtn: "Importer",
    pasteBtn: "Coller le presse-papiers", fileBtn: "Ouvrir un fichier",
    importTip: "Longues listes : touchez Coller le presse-papiers, ouvrez le fichier .json, ou partagez la liste de votre IA vers La Spesa.",
    clipEmpty: "Le presse-papiers est vide. Copiez d'abord la liste dans votre IA.",
    errCut: "La liste est arrivée coupée : {n} caractères, elle s'arrête au milieu. Utilisez Coller le presse-papiers ou Ouvrir un fichier.",
    errNoBlock: "Aucun bloc {…} trouvé. Collez toute la réponse de votre IA.", errNotObj: "Ce n'est pas un objet JSON.",
    errNoSections: "Liste \"sections\" introuvable.", errEmpty: "Cette liste n'a pas de sections.",
    imported: "{n} produits importés", undo: "Annuler", removed: "Retiré : {x}", added: "Ajouté : {x}", deleted: "Supprimé : {x}",
    copiedText: "Liste copiée en texte", copyFail: "Copie impossible sur cet appareil.",
    products: "produits", inStore: "au magasin", recipes: "recettes", checkout: "Direction la caisse !", other: "Autre",
    steps: "Instructions", step: "Étape", missing: "À acheter ({n})", allBought: "Tout est acheté", bought: "Acheté", notBought: "Pas encore acheté",
    stepsDone: "{d} étapes sur {t} faites", timerDone: "Prêt !", timerToast: "Minuteur : {x} est prêt !",
    yes: "Oui", no: "Non", change: "Changer", outfit: "Chapeau d'{x}", outfitSub: "À gagner sur la carte à gratter", treat: "Attrape le biscuit", treats: "biscuits", scratch: "GRATTEZ ICI !", wonHat: "{x} le porte déjà !", wonTreats: "biscuits pour {x}", hat_party: "Chapeau de fête", hat_santa: "Bonnet de Noël", hat_crown: "Couronne", hat_chef: "Toque de chef", hat_bow: "Nœud rose",
    
    mDog: "Chien", newDay: "Nouvelles courses", newDaySub: "Choisissez le magasin, ajoutez les recettes, recevez la liste", dayDone: "Courses finies ! Prêt pour les prochaines ?", dayStart: "Prêt pour les courses ?", store: "Supermarché", jOther: "Autre", jOtherName: "Nom du supermarché", jPetTitle: "Qui vient avec vous ?", jUsagi: "Bouclée, gourmande, fidèle", jLocked: "Bientôt", jStoreTitle: "Où faites-vous les courses ?", jLangTitle: "Quelles langues ?", jLabels: "Étiquettes chez {x}", jLangTip: "La première sert aux étiquettes. Les autres s'affichent en dessous.", jLabel: "Étiquettes", jTrans: "Traduction", jTextTitle: "Écrivez ou collez votre liste", jTextTip: "Un message WhatsApp convient tel quel.", jTextPh: "ex. lait, 6 œufs, quelque chose pour dimanche…", jPaste: "Coller", jLinkTitle: "Liens des recettes", jLinkTip: "Ajoutez-en autant que vous voulez.", jClaudeTitle: "Demandez la liste à votre IA", jCopyTitle: "Copiez le message pour votre IA", jCopyTip: "Il explique tout : n'importe quelle IA peut le faire.", jCopy: "Copier le message", jCopied: "Message copié", jShare: "Partager", jOpenTitle: "Ouvrez votre IA et collez-le", jOpenTip: "Attendez la réponse et copiez-la en entier.", jAnswerTitle: "Collez ici la réponse", jNext: "Suivant", jBack: "Retour", jCreate: "Créer la liste", jErrStore: "Écrivez le nom du supermarché.", jErrLang: "Choisissez au moins une langue.", jErrLink: "Cela ne ressemble pas à un lien.", jErrEmpty: "Ajoutez du texte ou au moins un lien.", jErrAnswer: "Collez d'abord la réponse.", jClip: "Le presse-papiers est vide.", jpTitle: "Je prépare le magasin…", jpItems: "Produits dans la liste : {n}", jpStore: "{x} est prêt", jpSmoothie: "Smoothies dans le blender : {n}", jpChoice: "Questions en magasin : {n}", jpSteps: "Étapes de cuisine : {n}", jpGames: "Biscuits, flair et carte à gratter prêts", jpNoGames: "Mini-jeux désactivés", 
    also: "Aussi :", updated: "Liste mise à jour ({n} produits). Les coches restent."
  },
  nl: {
    legal: "La Spesa is een gratis hobbyproject en heeft geen band met supermarkten, merken of receptensites. Hun namen zijn van hen. Bij elk gerecht staat een link naar het recept.",
    upT: "Updates", upV: "Versie {x}", upReady: "Versie {x} staat klaar", upTo: "Bijwerken naar {x}", upSee: "Bekijk", upGo: "Nu bijwerken", upLater: "Niet nu", upLook: "Ik zoek een nieuwere versie…", upNone: "Je hebt de nieuwste versie.", upOff: "Ik kan nu niet naar updates zoeken. Probeer het opnieuw als je online bent.", upPc: "Downloaden… {x}%", upAsk: "Android vraagt je om te bevestigen. De eerste keer vraagt het ook om installaties vanuit La Spesa toe te staan.", upErr: "De update is niet gelukt. Je kunt hem ook downloaden van de webpagina.", upWeb: "Open de webpagina", upKeep: "Je lijst en je hond blijven zoals ze zijn.",
    byRecipe: "Recepten", byAisle: "Schappen", add: "Toevoegen", editing: "Lijst bewerken", done: "Klaar",
    empty: "De lijst is leeg. Tik op <b>Toevoegen</b> of importeer een lijst via het menu.",
    openRecipe: "Recept openen", allIn: "Alle {n} in de kar. Tik om te tonen.", ofTotal: "{d} van {t}",
    addItem: "Product toevoegen", changeItem: "Product wijzigen", labelName: "Naam op het etiket", qty: "Hoeveelheid", note: "Vertaling of notitie",
    aisle: "Afdeling", section: "Sectie", remove: "Verwijderen", cancel: "Annuleren", save: "Opslaan", addToList: "Op de lijst zetten",
    errName: "Schrijf eerst een naam.", extrasNew: "Extra's (nieuwe sectie)", newSection: "Nieuwe sectie", changeSection: "Sectie wijzigen",
    title: "Titel", course: "Gang", none: "Geen", sectionNote: "Notitie", link: "Link naar recept", deleteSection: "Sectie verwijderen",
    create: "Maken", errTitle: "Geef de sectie een titel.", addRow: "+ Product toevoegen", newSec: "+ Nieuwe sectie",
    phName: "bv. Halfvolle melk", phQty: "bv. 1 l", phNote: "bv. voor de room", phAisle: "bv. Zuivel & eieren", phTitle: "bv. Tiramisù", phNote2: "bv. 4 personen · 180 °C, 30 min",
    menuEdit: "Lijst bewerken", menuEditSub: "Producten en secties wijzigen, verwijderen of toevoegen",
    
    menuShare: "Delen als tekst", menuShareSub: "Voor WhatsApp", 
    sounds: "Geluid", theme: "Thema",
    themeAuto: "Zoals de telefoon", themeLight: "Licht", themeDark: "Donker",
    lang: "Taal", langAuto: "Zoals de telefoon", 
    
    close: "Sluiten",
    importTitle: "Lijst importeren", importLabel: "Plak de lijst van je AI", importBtn: "Importeren",
    pasteBtn: "Plakken van klembord", fileBtn: "Bestand openen",
    importTip: "Lange lijsten: tik op Plakken van klembord, open het .json-bestand, of deel de lijst vanuit je AI met La Spesa.",
    clipEmpty: "Het klembord is leeg. Kopieer eerst de lijst in je AI.",
    errCut: "De lijst kwam afgekapt binnen: {n} tekens, en ze stopt halverwege. Gebruik Plakken van klembord of Bestand openen.",
    errNoBlock: "Geen {…}-blok gevonden. Plak het hele antwoord van je AI.", errNotObj: "Dat is geen JSON-object.",
    errNoSections: "Geen \"sections\"-lijst gevonden.", errEmpty: "Die lijst heeft geen secties.",
    imported: "{n} producten geïmporteerd", undo: "Ongedaan maken", removed: "Verwijderd: {x}", added: "Toegevoegd: {x}", deleted: "Verwijderd: {x}",
    copiedText: "Lijst gekopieerd als tekst", copyFail: "Kopiëren lukt niet op dit toestel.",
    products: "producten", inStore: "in de winkel", recipes: "recepten", checkout: "Op naar de kassa!", other: "Overig",
    steps: "Instructies", step: "Stap", missing: "Nog te kopen ({n})", allBought: "Alles is gekocht", bought: "Gekocht", notBought: "Nog niet gekocht",
    stepsDone: "{d} van {t} stappen klaar", timerDone: "Klaar!", timerToast: "Timer: {x} is klaar!",
    yes: "Ja", no: "Nee", change: "Wijzigen", outfit: "Hoed van {x}", outfitSub: "Te winnen op de kraskaart", treat: "Vang het koekje", treats: "koekjes", scratch: "KRAS HIER!", wonHat: "{x} draagt hem al!", wonTreats: "koekjes voor {x}", hat_party: "Feesthoed", hat_santa: "Kerstmuts", hat_crown: "Kroon", hat_chef: "Koksmuts", hat_bow: "Roze strik",
    
    mDog: "Hond", newDay: "Nieuwe boodschappen", newDaySub: "Kies de winkel, voeg recepten toe, krijg een lijst", dayDone: "Boodschappen klaar! Zin in de volgende?", dayStart: "Klaar voor de boodschappen?", store: "Supermarkt", jOther: "Andere", jOtherName: "Naam van de supermarkt", jPetTitle: "Wie gaat er mee?", jUsagi: "Krullen, gulzig, trouw", jLocked: "Binnenkort", jStoreTitle: "Waar doe je boodschappen?", jLangTitle: "Welke talen?", jLabels: "Etiketten bij {x}", jLangTip: "De eerste is voor de etiketten. De andere staan eronder.", jLabel: "Etiketten", jTrans: "Vertaling", jTextTitle: "Schrijf of plak je lijst", jTextTip: "Een WhatsApp-bericht is prima zoals het is.", jTextPh: "bv. melk, 6 eieren, iets voor zondag…", jPaste: "Plakken", jLinkTitle: "Links naar recepten", jLinkTip: "Voeg er zoveel toe als je wilt.", jClaudeTitle: "Vraag de lijst aan je AI", jCopyTitle: "Kopieer het bericht voor je AI", jCopyTip: "Alles staat erin, dus elke AI kan het.", jCopy: "Bericht kopiëren", jCopied: "Bericht gekopieerd", jShare: "Delen", jOpenTitle: "Open je AI en plak hem", jOpenTip: "Wacht op het antwoord en kopieer het helemaal.", jAnswerTitle: "Plak hier het antwoord", jNext: "Volgende", jBack: "Terug", jCreate: "Lijst maken", jErrStore: "Schrijf de naam van de supermarkt.", jErrLang: "Kies minstens één taal.", jErrLink: "Dat lijkt geen link.", jErrEmpty: "Voeg tekst of minstens één link toe.", jErrAnswer: "Plak eerst het antwoord.", jClip: "Het klembord is leeg.", jpTitle: "De winkel wordt klaargemaakt…", jpItems: "Producten op de lijst: {n}", jpStore: "{x} staat klaar", jpSmoothie: "Smoothies in de blender: {n}", jpChoice: "Vragen voor in de winkel: {n}", jpSteps: "Kookstappen: {n}", jpGames: "Koekjes, speurneus en kraskaart klaar", jpNoGames: "Minispelletjes staan uit", 
    also: "Ook:", updated: "Lijst bijgewerkt ({n} producten). Je vinkjes blijven."
  }
};

/* key: [English, Italiano, Français, Nederlands, ...extra aliases] in store-walk order */
window.LS_AISLES = [
  ["produce",   "Fruit & veg",        "Frutta e verdura",  "Fruits & légumes",   "Groenten & fruit", "Groenten en fruit", "Fruit & vegetables"],
  ["bakery",    "Bakery",             "Panetteria",        "Boulangerie",        "Brood & banket", "Brood"],
  ["butcher",   "Butcher",            "Macelleria",        "Boucherie",          "Slagerij", "Vlees"],
  ["deli",      "Deli meats",         "Salumi",            "Charcuterie",        "Charcuterie", "Vleeswaren"],
  ["fish",      "Fish",               "Pescheria",         "Poissonnerie",       "Vis"],
  ["cheese",    "Cheese",             "Formaggi",          "Fromages",           "Kaas"],
  ["dairy",     "Dairy & eggs",       "Latticini e uova",  "Crèmerie",           "Zuivel & eieren", "Zuivel", "Dairy"],
  ["fresh",     "Chilled",            "Banco frigo",       "Rayon frais",        "Koelvak", "Verse producten"],
  ["ready",     "Ready meals",        "Gastronomia",       "Traiteur",           "Traiteur"],
  ["aperitif",  "Snacks & aperitivo", "Aperitivo",         "Apéritif",           "Aperitief"],
  ["grocery",   "Pantry",             "Dispensa",          "Épicerie",           "Droge voeding", "Kruidenierswaren"],
  ["spices",    "Herbs & spices",     "Spezie",            "Épices",             "Kruiden & specerijen", "Kruiden"],
  ["oils",      "Oil & vinegar",      "Olio e aceto",      "Huiles & vinaigres", "Olie & azijn"],
  ["baking",    "Baking",             "Per dolci",         "Pâtisserie",         "Bakproducten", "Bakken"],
  ["sweet",     "Sweet & breakfast",  "Dolci e colazione", "Épicerie sucrée",    "Zoet & ontbijt"],
  ["frozen",    "Frozen",             "Surgelati",         "Surgelés",           "Diepvries"],
  ["drinks",    "Drinks",             "Bevande",           "Boissons",           "Dranken"],
  ["wine",      "Wine & beer",        "Vini",              "Cave",               "Wijn & bier"],
  ["hygiene",   "Personal care",      "Igiene",            "Hygiène",            "Verzorging"],
  ["household", "Household",          "Casa",              "Maison",             "Huishouden"]
];

/* Mascot lines. {x} is replaced with the section's course. Strings or arrays (one is picked at random). */
window.LS_DOG = {
  it: {
    start: ["Andiamo!"], tick: ["Avanti!","Uno in meno!","Dai che ci siamo!","WOF!","Bravi!","Il carrello pesa!","Annuso qualcosa…","Che fame!","Quasi quasi…"],
    undo: ["Ops!","Torna indietro?","Mmh?"], pat: ["WOF! WOF!","Coccole?","Sono un bravo cane!","Andiamo alla cassa?"],
    add: ["Ancora?!"], import: ["Nuova spesa!"], m25: "Un quarto fatto!", m50: "Metà strada!", m75: "Quasi finito!",
    section: "{x} fatto!", stamp: "FATTO!", bravo: "BRAVO!",
    meat: ["Carne?! Per me?","Quello è mio!","Gnam gnam!"], cheese: ["Formaggio!!","Un pezzettino?","Profumo di formaggio!"],
    choc: ["Il cioccolato no, eh!","Per me niente?"], olive: ["Le olive!","Olive ascolane!"], bread: ["Pane! Le briciole?"], sweet: ["Zucchero? Per me?"],
    step: ["Fatto! Prossimo?","Bzzz! Avanti!","Che profumino!"], cooked: "Buon appetito!", timer: ["DING! Pronto!","WOF! Il forno!"],
    ask: ["Prima rispondi!", "E la domanda?"], yes: ["Evviva! Trovato!"], no: ["Piano B! Gnam!"], treat: ["Gnam! Biscottino!", "Preso al volo!", "Ancora! Ancora!"], missed: ["Uffa, mancato!", "Il mio biscotto…"], sniff: ["Sniff… {x}!", "Sento odore di… {x}"], found: ["Che fiuto!", "Lo sapevo! WOF!"], hat: ["Come sto?", "Che eleganza!"],
    blend: ["BZZZZZ!", "Frulla frulla!", "Che rumore! WOF!"], slurp: ["Slurp! Un sorso?", "Che baffi verdi!", "Pronto! Slurp!"]
  },
  en: {
    start: ["Let's go!"], tick: ["Onwards!","One down!","We're getting there!","WOOF!","Good humans!","The cart is heavy!","I smell something…","So hungry!"],
    undo: ["Oops!","Going back?","Hmm?"], pat: ["WOOF! WOOF!","Cuddles?","I'm a good dog!","Checkout time?"],
    add: ["More?!"], import: ["New shopping!"], m25: "A quarter done!", m50: "Halfway!", m75: "Almost there!",
    section: "{x} done!", stamp: "DONE!", bravo: "BRAVO!",
    meat: ["Meat?! For me?","That one's mine!","Yum yum!"], cheese: ["Cheese!!","Just a little bit?"],
    choc: ["No chocolate for dogs!","Nothing for me?"], olive: ["Olives!"], bread: ["Bread! Crumbs for me?"], sweet: ["Sugar? For me?"],
    step: ["Done! Next?","Bzzz! Onwards!","Smells good!"], cooked: "Enjoy your meal!", timer: ["DING! Ready!","WOOF! The oven!"],
    ask: ["Answer first!", "What about the question?"], yes: ["Hooray! Found it!"], no: ["Plan B! Yum!"], treat: ["Yum! Biscuit!", "Great catch!", "More! More!"], missed: ["Aww, missed!", "My biscuit…"], sniff: ["Sniff… {x}!", "I smell… {x}"], found: ["What a nose!", "I knew it! WOOF!"], hat: ["How do I look?", "So elegant!"],
    blend: ["BZZZZZ!", "Blend it!"], slurp: ["Slurp! One sip?", "Ready! Slurp!"]
  },
  fr: {
    start: ["On y va !"], tick: ["En avant !","Un de moins !","On y est presque !","OUAF !","Bravo !","Le caddie est lourd !","Je sens quelque chose…","J'ai faim !"],
    undo: ["Oups !","On revient ?","Hein ?"], pat: ["OUAF ! OUAF !","Un câlin ?","Je suis un bon chien !","On va à la caisse ?"],
    add: ["Encore ?!"], import: ["Nouvelles courses !"], m25: "Un quart fait !", m50: "À mi-chemin !", m75: "Presque fini !",
    section: "{x} : fini !", stamp: "FINI !", bravo: "BRAVO !",
    meat: ["De la viande ?! Pour moi ?","Ça, c'est à moi !","Miam miam !"], cheese: ["Du fromage !!","Un petit bout ?"],
    choc: ["Pas de chocolat pour moi !","Rien pour moi ?"], olive: ["Des olives !"], bread: ["Du pain ! Les miettes ?"], sweet: ["Du sucre ? Pour moi ?"],
    step: ["Fini ! La suite ?","Bzzz ! En avant !","Ça sent bon !"], cooked: "Bon appétit !", timer: ["DING ! Prêt !","OUAF ! Le four !"],
    ask: ["Réponds d'abord !", "Et la question ?"], yes: ["Youpi ! Trouvé !"], no: ["Plan B ! Miam !"], treat: ["Miam ! Un biscuit !", "Attrapé !", "Encore ! Encore !"], missed: ["Oh, raté !", "Mon biscuit…"], sniff: ["Snif… {x} !", "Je sens… {x}"], found: ["Quel flair !", "Je le savais ! OUAF !"], hat: ["Ça me va ?", "Quelle élégance !"],
    blend: ["BZZZZZ !", "Ça mixe !"], slurp: ["Slurp ! Une gorgée ?", "Prêt ! Slurp !"]
  },
  nl: {
    start: ["Daar gaan we!"], tick: ["Vooruit!","Eentje minder!","We zijn er bijna!","WOEF!","Goed zo!","De kar is zwaar!","Ik ruik iets…","Wat een honger!"],
    undo: ["Oeps!","Terug?","Hè?"], pat: ["WOEF! WOEF!","Knuffel?","Ik ben een brave hond!","Naar de kassa?"],
    add: ["Nog meer?!"], import: ["Nieuwe boodschappen!"], m25: "Een kwart klaar!", m50: "Halfweg!", m75: "Bijna klaar!",
    section: "{x} klaar!", stamp: "KLAAR!", bravo: "BRAVO!",
    meat: ["Vlees?! Voor mij?","Dat is van mij!","Njam njam!"], cheese: ["Kaas!!","Een stukje?"],
    choc: ["Geen chocolade voor honden!","Niks voor mij?"], olive: ["Olijven!"], bread: ["Brood! Kruimels?"], sweet: ["Suiker? Voor mij?"],
    step: ["Klaar! Volgende?","Bzzz! Vooruit!","Dat ruikt lekker!"], cooked: "Smakelijk!", timer: ["DING! Klaar!","WOEF! De oven!"],
    ask: ["Eerst antwoorden!", "En de vraag?"], yes: ["Hoera! Gevonden!"], no: ["Plan B! Njam!"], treat: ["Njam! Een koekje!", "Goed gevangen!", "Meer! Meer!"], missed: ["Oei, gemist!", "Mijn koekje…"], sniff: ["Snuf… {x}!", "Ik ruik… {x}"], found: ["Wat een neus!", "Ik wist het! WOEF!"], hat: ["Staat het me?", "Zo elegant!"],
    blend: ["BZZZZZ!", "Mixen maar!"], slurp: ["Slurp! Een slokje?", "Klaar! Slurp!"]
  }
};

/* Built-in item keywords (any language) that trigger the matching line group. */
window.LS_KEYWORDS = [
  ["meat",   /hach[ée]|veau|jambon|salami|coppa|mortadel|b(œ|oe)uf|porc|poulet|gehakt|kalf|\bham\b|rund|varken|\bkip\b|vlees|carne|manzo|maiale|pollo|prosciutto|beef|pork|chicken|mince/i],
  ["cheese", /fromage|pecorino|gorgonzola|parmigiano|parmesan|mozzarella|feta|comt[ée]|\bkaas|formaggi|cheese|ricotta|mascarpone/i],
  ["choc",   /chocola|cioccolat|cacao|cocoa/i],
  ["olive",  /olive|olijf|oliv/i, /huile|olie|olio|\boil\b/i],
  ["bread",  /\bpain\b|baguette|\bbrood|\bpane\b|bread/i],
  ["sweet",  /sucre|suiker|zucchero|sugar/i]
];
