window.DEFAULT_LIST = {
 "version": 5,
 "id": "2026-12-30-intermarche-vasilopita-lenticchie",
 "lang": "fr",
 "title": "La Spesa",
 "subtitle": "Mercredi 30 décembre - Intermarché",
 "bubble": "WOF! Chi trova la moneta?",
 "mascot": {
  "name": "Usagi",
  "lang": "it",
  "lines": {
   "start": [
    "Spesa di Capodanno!",
    "Si cerca il cotechino!"
   ],
   "tick": [
    "Porta fortuna!",
    "Avanti!",
    "WOF!"
   ],
   "pat": [
    "WOF! Buon anno!",
    "Coccole portafortuna?"
   ],
   "m50": "Metà spesa, quasi 2027!",
   "bravo": "BUON ANNO!",
   "yes": [
    "COTECHINO! Evviva!"
   ],
   "no": [
    "Salsiccia! Meglio per me!"
   ]
  },
  "keywords": [
   {
    "match": [
     "lentilles"
    ],
    "say": [
     "Lenticchie! Tanti soldini!"
    ]
   },
   {
    "match": [
     "cotechino précuit"
    ],
    "say": [
     "COTECHINO! Trovato!"
    ]
   },
   {
    "match": [
     "saucisse"
    ],
    "say": [
     "Salsiccia! Una per me?"
    ]
   },
   {
    "match": [
     "beurre"
    ],
    "say": [
     "Burro! Slurp!"
    ]
   }
  ]
 },
 "choices": [
  {
   "id": "cotechino",
   "question": "C'è il cotechino?",
   "yes": "Sì, trovato!",
   "no": "No, salsiccia"
  }
 ],
 "sections": [
  {
   "id": "lenticchie",
   "course": "Secondo",
   "title": "Lenticchie",
   "note": "4 persone - ammollo 2 h - servono con tutte e due le ricette",
   "items": [
    {
     "id": "lentilles",
     "name": "Lentilles vertes sèches",
     "qty": "500 g",
     "aisle": "Épicerie",
     "note": "300 g with cotechino, 250 g with sausage",
     "tr": {
      "en": "Dried lentils",
      "it": "Lenticchie secche",
      "nl": "Droge linzen"
     }
    },
    {
     "id": "carotte",
     "name": "Carotte",
     "qty": "1",
     "aisle": "Fruits & légumes",
     "tr": {
      "en": "Carrot",
      "it": "Carota",
      "nl": "Wortel"
     }
    },
    {
     "id": "celeri",
     "name": "Céleri branche",
     "qty": "1 (1 branche)",
     "aisle": "Fruits & légumes",
     "tr": {
      "en": "Celery",
      "it": "Sedano",
      "nl": "Selder"
     }
    },
    {
     "id": "oignon",
     "name": "Oignon",
     "qty": "1",
     "aisle": "Fruits & légumes",
     "note": "1 with cotechino, half with sausage",
     "tr": {
      "en": "Onion",
      "it": "Cipolla",
      "nl": "Ui"
     }
    }
   ]
  },
  {
   "id": "cotechino",
   "when": {
    "choice": "cotechino",
    "is": "yes"
   },
   "course": "Secondo",
   "title": "Cotechino",
   "note": "Lenticchie in brodo 20 min o più - cotechino circa 20 min dal bollore, vedi confezione",
   "source": "https://ricette.giallozafferano.it/Cotechino-con-lenticchie.html",
   "items": [
    {
     "id": "cotechino-pre",
     "name": "Cotechino précuit",
     "qty": "300 g",
     "aisle": "Charcuterie",
     "note": "Precooked. Look at the deli counter and the Italian shelf",
     "tr": {
      "en": "Precooked cotechino",
      "it": "Cotechino precotto",
      "nl": "Voorgekookte cotechino"
     }
    },
    {
     "id": "bouillon",
     "name": "Bouillon de légumes (cubes)",
     "qty": "1 boîte (500 ml)",
     "aisle": "Épicerie",
     "note": "Check at home first",
     "tr": {
      "en": "Vegetable stock cubes",
      "it": "Dado vegetale",
      "nl": "Groentebouillon (blokjes)"
     }
    },
    {
     "id": "laurier",
     "name": "Feuilles de laurier",
     "qty": "3 feuilles",
     "aisle": "Épices",
     "tr": {
      "en": "Bay leaves",
      "it": "Alloro",
      "nl": "Laurierblaadjes"
     }
    },
    {
     "id": "romarin",
     "name": "Romarin frais",
     "qty": "2 brins",
     "aisle": "Fruits & légumes",
     "tr": {
      "en": "Fresh rosemary",
      "it": "Rosmarino",
      "nl": "Verse rozemarijn"
     }
    }
   ]
  },
  {
   "id": "salsiccia",
   "when": {
    "choice": "cotechino",
    "is": "no"
   },
   "course": "Secondo",
   "title": "Salsiccia in umido",
   "note": "In umido 30-40 min - rosola le salsicce e aggiungile dopo circa 15 min",
   "source": "https://blog.giallozafferano.it/ilchiccodimais/lenticchie-con-salsiccia-umido/",
   "items": [
    {
     "id": "saucisses",
     "name": "Saucisses de porc (type italien)",
     "qty": "4",
     "aisle": "Boucherie",
     "tr": {
      "en": "Pork sausages",
      "it": "Salsicce",
      "nl": "Varkensworsten"
     }
    },
    {
     "id": "passata",
     "name": "Passata ou pulpe de tomates",
     "qty": "1 (250 g)",
     "aisle": "Épicerie",
     "tr": {
      "en": "Tomato passata or pulp",
      "it": "Passata o polpa di pomodoro",
      "nl": "Gezeefde tomaten"
     }
    }
   ]
  },
  {
   "id": "torta",
   "course": "Dolce",
   "title": "Torta con la moneta",
   "note": "Burro, uova a temperatura ambiente - avvisa tutti che c'è la moneta!",
   "items": [
    {
     "id": "beurre",
     "name": "Beurre doux",
     "qty": "2 x 250 g (300 g)",
     "aisle": "Crèmerie",
     "note": "Soften it first",
     "tr": {
      "en": "Unsalted butter",
      "it": "Burro",
      "nl": "Ongezouten boter"
     }
    },
    {
     "id": "oeufs",
     "name": "Oeufs moyens",
     "qty": "boîte de 6 (4)",
     "aisle": "Crèmerie",
     "tr": {
      "en": "Medium eggs",
      "it": "Uova medie",
      "nl": "Eieren (medium)"
     }
    },
    {
     "id": "lait",
     "name": "Lait entier",
     "qty": "1 petite (75 g)",
     "aisle": "Crèmerie",
     "tr": {
      "en": "Whole milk",
      "it": "Latte intero",
      "nl": "Volle melk"
     }
    },
    {
     "id": "sucreglace",
     "name": "Sucre impalpable",
     "qty": "500 g",
     "aisle": "Pâtisserie",
     "note": "250 g in the cake + extra for decoration",
     "tr": {
      "en": "Icing sugar",
      "it": "Zucchero a velo",
      "nl": "Poedersuiker"
     }
    },
    {
     "id": "farine",
     "name": "Farine de blé",
     "qty": "1 kg (400 g)",
     "aisle": "Pâtisserie",
     "tr": {
      "en": "Plain flour",
      "it": "Farina 00",
      "nl": "Tarwebloem"
     }
    },
    {
     "id": "oranges",
     "name": "Oranges non traitées",
     "qty": "2",
     "aisle": "Fruits & légumes",
     "note": "Zest only",
     "tr": {
      "en": "Unwaxed oranges",
      "it": "Arance non trattate",
      "nl": "Onbehandelde sinaasappelen"
     },
     "fx": "citrus"
    },
    {
     "id": "mahleb",
     "name": "Mahleb (mahlab)",
     "qty": "7 g",
     "aisle": "Épices",
     "note": "Unlikely in a supermarket: Greek, Turkish or Middle Eastern shop",
     "tr": {
      "en": "Mahleb",
      "it": "Mahleb",
      "nl": "Mahleb"
     }
    },
    {
     "id": "mastic",
     "name": "Mastic de Chios",
     "qty": "2 g",
     "aisle": "Épices",
     "note": "Edible resin, same shops as the mahleb",
     "tr": {
      "en": "Mastic",
      "it": "Mastice di Chio",
      "nl": "Mastiek"
     }
    }
   ]
  },
  {
   "id": "basics",
   "course": "Basics",
   "title": "Basics",
   "note": "Check at home first",
   "items": [
    {
     "id": "huile",
     "name": "Huile d'olive extra vierge",
     "qty": "3 c. à soupe",
     "aisle": "Huiles & vinaigres",
     "tr": {
      "en": "Olive oil",
      "it": "Olio extravergine",
      "nl": "Olijfolie"
     }
    },
    {
     "id": "sucre",
     "name": "Sucre cristallisé",
     "qty": "1 c. à soupe",
     "aisle": "Pâtisserie",
     "tr": {
      "en": "Granulated sugar",
      "it": "Zucchero semolato",
      "nl": "Kristalsuiker"
     }
    },
    {
     "id": "levure",
     "name": "Levure chimique",
     "qty": "1 c. à soupe",
     "aisle": "Pâtisserie",
     "tr": {
      "en": "Baking powder",
      "it": "Lievito per dolci",
      "nl": "Bakpoeder"
     }
    },
    {
     "id": "vanille",
     "name": "Extrait de vanille",
     "qty": "1,5 c. à café",
     "aisle": "Pâtisserie",
     "tr": {
      "en": "Vanilla extract",
      "it": "Estratto di vaniglia",
      "nl": "Vanille-extract"
     }
    },
    {
     "id": "muscade",
     "name": "Noix de muscade moulue",
     "qty": "0,5 c. à café",
     "aisle": "Épices",
     "tr": {
      "en": "Ground nutmeg",
      "it": "Noce moscata",
      "nl": "Gemalen nootmuskaat"
     }
    },
    {
     "id": "selpoivre",
     "name": "Sel et poivre",
     "qty": "",
     "aisle": "Épices",
     "tr": {
      "en": "Salt and pepper",
      "it": "Sale e pepe",
      "nl": "Zout en peper"
     }
    },
    {
     "id": "alu",
     "name": "Papier aluminium alimentaire",
     "qty": "",
     "aisle": "Maison",
     "note": "To wrap the clean coin",
     "tr": {
      "en": "Food-safe foil",
      "it": "Alluminio per alimenti",
      "nl": "Aluminiumfolie"
     }
    }
   ]
  },
  {
   "id": "extras",
   "course": "Extras",
   "title": "Extras",
   "items": [
    {
     "id": "eauplate",
     "name": "Eau plate",
     "qty": "2 packs de 6",
     "aisle": "Boissons",
     "tr": {
      "en": "Still water",
      "it": "Acqua naturale",
      "nl": "Plat water"
     }
    },
    {
     "id": "eaugaz",
     "name": "Eau pétillante",
     "qty": "2",
     "aisle": "Boissons",
     "tr": {
      "en": "Sparkling water",
      "it": "Acqua frizzante",
      "nl": "Bruiswater"
     }
    },
    {
     "id": "deco",
     "name": "Décorations de Noël pour gâteau",
     "qty": "1",
     "aisle": "Pâtisserie",
     "note": "Optional",
     "tr": {
      "en": "Christmas cake decorations",
      "it": "Decorazioni natalizie",
      "nl": "Kerstdecoratie"
     },
     "optional": true
    }
   ]
  }
 ],
 "theme": "newyear",
 "rev": 3,
 "store": "intermarche"
};
/* From rev 2 to rev 3: the smoothies move to the library and leave the list. A phone that has rev 2 loses only these sections, products and steps;
   qty holds the amounts that rev 2 had raised for them. Everything else on its list, also what was edited, stays. */
window.LS_LIST_UPDATE = {"from": 2, "sections": ["smoothie-carota", "smoothie-mirtilli", "smoothie-verde", "smoothie-sedano"], "items": ["miel", "cannelle", "avoine"], "qty": {"carotte": "1 kg (9)", "celeri": "1 (2 branches)", "lait": "2 x 1 l (1,8 l)"}, "steps": ["s-carota", "s-mirtilli", "s-verde", "s-sedano"], "own": ["noixcerneaux", "bananes", "skyr", "myrtilles", "cacahuete", "pommesvertes", "epinards", "citron"]};
