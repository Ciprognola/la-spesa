# List format (v4, v5 with instructions or choices)

La Spesa takes a JSON list that is shared to it or opened with it, or pasted where you write a new list (**New shopping day**; since 3.9.5, before that ⋯ → Import a list). The importer looks for the first `{` and the last `}`, so chat text and code fences around the JSON are fine.

Ways to get a list in (3.2.0):
- **Paste from clipboard** button: the app reads the whole clipboard itself. Use this for long lists: some phone keyboards cut long pastes short (seen at about 3,000 characters).
- **Open a file** button: pick a `.json` file your AI sent you.
- **Share** the list text or `.json` file from any app to La Spesa, or **open** a `.json` file with La Spesa. It imports right away, with Undo.
- Paste into the box by hand. If the text arrives cut off, the app says so instead of showing a JSON error.

```json
{
  "version": 4,
  "id": "2026-11-26-supermarkt-torta-della-nonna",
  "lang": "nl",
  "title": "La Spesa",
  "subtitle": "Donderdag 26 november · Supermarkt",
  "bubble": "WOF! Una fetta per me?",
  "aisles": ["Groenten & fruit", "Zuivel & eieren", "Bakproducten"],
  "mascot": {
    "name": "Usagi",
    "lang": "it",
    "lines": { "start": ["Si fa la torta!"], "tick": ["La nonna approva!"], "pat": ["WOF! Torta!"] },
    "keywords": [ { "match": ["boter", "burro"], "say": ["Burro! Slurp!"] } ]
  },
  "sections": [
    {
      "id": "torta", "course": "Dolce", "title": "Torta della nonna",
      "note": "Ø 24 cm · forno statico 180 °C, 40 min",
      "source": "https://ricette.giallozafferano.it/Torta-della-nonna.html",
      "items": [
        { "id": "boter", "name": "Roomboter, ongezouten", "qty": "250 g", "aisle": "Zuivel & eieren",
          "note": "Soften it first", "tr": { "en": "Unsalted butter", "it": "Burro", "fr": "Beurre doux" } }
      ]
    }
  ]
}
```

## Top level

| Field | Meaning |
|---|---|
| `lang` | Language of the **store labels** (`name`). It also picks the language of aisle headers. `en`, `it`, `fr` and `nl` are built in. Lists without `lang` that use the old `fr` field are treated as `fr`. |
| `subtitle` | Date and store, in the store's language. |
| `bubble` | The dog's first line, and the line on the Bravo screen. Keep it short (≤ 28 characters). |
| `aisles` | *Optional.* Your own store-walk order for **By aisle**. Use names or keys. Aisles you leave out go after it in the default order. |
| `mascot` | *Optional.* The dog's custom punchlines (below). |

## Items

| Field | Meaning |
|---|---|
| `name` | What's printed on the label in the store (in `lang`). Also accepted: `fr`, `item`, `label`. |
| `qty` | Free text: `250 g`, `1 doos (25 g nodig)`. |
| `aisle` | An aisle key or a name in any language (see below). Unknown names still group, and go last. |
| `note` | Context: what it's for, swaps, "check at home". |
| `tr` | Translations of `name`, keyed by language. The grey line shows the one that matches the app language. |

Plain strings work as items too: `"items": ["Milk", "Bread"]`.

## Aisles

Keys in default store-walk order. Each has an English, Italian, French and Dutch name (see `app/assets/i18n.js`):

`produce` Fruit & veg · `bakery` · `butcher` · `deli` · `fish` · `cheese` · `dairy` Dairy & eggs · `fresh` Chilled · `ready` Ready meals · `aperitif` · `grocery` Pantry · `spices` · `oils` Oil & vinegar · `baking` · `sweet` Sweet & breakfast · `frozen` · `drinks` · `wine` · `hygiene` · `household`

## Mascot punchlines

`mascot.lines` overrides any of the dog's default lines. Each value is a string or a list, and one is picked at random.

| Key | When |
|---|---|
| `start` | List opened or imported |
| `tick` | Random line after a tick |
| `undo` | An item is unticked |
| `pat` | You tap the dog |
| `add` | An item is added in the store |
| `m25` `m50` `m75` | 25 / 50 / 75 % done |
| `section` | A section is complete. `{x}` becomes the course or aisle |
| `stamp` | The stamp on finished sections (`FATTO!`) |
| `bravo` | The big word on the finale |
| `meat` `cheese` `choc` `olive` `bread` `sweet` | Built-in item themes |

`mascot.keywords` adds your own triggers: when a ticked item's name, note or translation contains a `match` word, the dog says one of the `say` lines. These are checked before the built-in themes.

`mascot.lang` sets the language of the default lines (Usagi speaks Italian).

## Instructions (v5, app 3.3.0)

A list can carry cooking steps, for example for a blender meal. Since 3.7.0 the third tab is the **Smoothie** page: it shows the steps whose `section` is a smoothie, plus the library. Other steps are kept in the list, the export and the shared text, but not shown.

```json
"instructions": {
  "title": "Istruzioni",
  "lang": "it",
  "device": "Ninja Detect Duo Power Blender Pro",
  "note": "Pitcher: liquids first. 700 ml cup: liquids first too, then blades on and flip it.",
  "steps": [
    { "id": "hummus", "title": "Hummus", "section": "hummus", "container": "Caraffa",
      "mode": "BlendSense", "timer": 0, "text": "Scrape down and blend 20 s more.",
      "add": [
        { "item": "citron", "amount": "succo di ½ limone" },
        { "item": "tahin", "amount": "3 cucchiai" },
        { "name": "Acqua fredda", "amount": "2 cucchiai" }
      ] }
  ]
}
```

| Field | Meaning |
|---|---|
| `lang` | Language of the step texts. Ingredient lines show the item's `tr` in this language, with the store label underneath. |
| `device`, `note` | Shown in the card at the top, with a bar that lists what is still not bought (tap it to go back to the list). |
| `steps[].section` | A section id: gives the step its course colour and label. |
| `steps[].container`, `mode` | Chips: which jar or cup, which program or button. |
| `steps[].timer` | Seconds (or a string like `"30 min"`). Shows a countdown chip. Tap to start or stop. The dog rings when it ends. |
| `steps[].add` | **Load order.** Each line is numbered. `item` is the id of a list item, so the line shows ✓ when you ticked it in the shop, or a dashed red circle when you didn't. Use `name` for things that aren't on the list (water, ice). |
| `steps[].text` | The instruction itself. |

Tap a step's number to mark it done. When every step is done the dog says `cooked` ("Buon appetito!"). New dog line keys: `step`, `cooked`, `timer`. "Copy as JSON" exports `version: 5` with the instructions, and "Share as text" adds the steps.

A section may carry `"people": 4`: for how many its amounts are. The app writes it on a dish that it added itself, and its cooking guide uses the same number. `"dish"` on such a section is for the app itself (which lines the dish brought): leave it out of a list you write.

## Choices (v5, app 3.4.0)

A yes/no question for things you only find out in the store ("Is there cotechino?"). The app shows it as a card at the top. Sections and items with a matching `when` appear once it's answered. The other branch stays hidden and doesn't count in the progress, the Bravo or the shared text.

```json
"choices": [ { "id": "cotechino", "question": "C'è il cotechino?", "yes": "Sì, trovato!", "no": "No, salsiccia" } ],
"sections": [
  { "id": "lenticchie", "title": "Lenticchie", "items": [] },
  { "id": "cotechino", "title": "Cotechino", "when": { "choice": "cotechino", "is": "yes" }, "items": [] },
  { "id": "salsiccia", "title": "Salsiccia in umido", "when": { "choice": "cotechino", "is": "no" }, "items": [] }
]
```

- `yes` / `no` are the button labels (optional). `when` works on sections and on single items. A `when` that names an unknown choice is ignored, so the section shows.
- Until every question is answered the bone can't be reached. **Change** on the answered card asks again. Ticks in the hidden branch are kept.
- Keep what both branches share in a section without `when`. Keyword lines match notes too, so don't use a word that also appears in the other branch's notes.
- App 3.3.0 and older drop these fields and show both branches.
- `"theme": "newyear"` (optional) adds fireworks and a coin rain to the Bravo screen.
- New dog line keys: `ask`, `yes`, `no`, `treat`, `missed`, `sniff` (`{x}` is the aisle), `found`, `hat`.

## Smoothies, effects and updates (v5, app 3.5.0)

| Field | Meaning |
|---|---|
| `sections[].fx` | `"smoothie"`: a blender jar in the header fills as ingredients are ticked, then blends and pours. `"course": "Smoothie"` does the same. |
| `sections[].color` | `#hex`, the colour of the finished drink. |
| `sections[].uses` | Ids of items listed in other sections that also go into this smoothie. |
| `items[].fx` | Effect key from `effects.js`, or `"none"`. Without it the app matches the name and translations. |
| `items[].optional` | `true`: never holds a smoothie back. It still counts in the list. |
| `rev` | Version of the list (1, 2, 3…). Importing a list with the same `id` keeps ticks, answers and products added by hand. |

Which field triggers what: see `JSON-GUIDE.md`.

## Smoothie library (v5, app 3.7.0)

| Field | Meaning |
|---|---|
| `smoothies` | Smoothies from the app's library: `["verde"]` or `[{ "id": "verde", "times": 4, "vessel": "pitcher" }]`. The app adds their sections and works out the amounts. |
| `sections[].type` | The show: `cake`, `berry`, `green`, `fresh`, `fizz`, `crunch`, `mocha`, `coffee`, `vanilla`, `pie`, `tropical`, `mojito`, `beat`, `spark`, `gym`, `classic`. |
| `steps[].add[].glass` | `true`: goes on the finished glass, after blending. |

## Supermarket, languages and pet (v5, app 3.6.0)

| Field | Meaning |
|---|---|
| `store` | `intermarche`, `carrefour`, `ah`, `jumbo`, `lidl`, `coop`, `conad` or `other`: how Usagi's walk looks. Without it the app looks for the name in the subtitle. |
| `langs` | Languages chosen for the list. The first is the label language (`lang`), the others are shown under each product from `tr`. |
| `pet` | Who shops along. Only `usagi` for now. The app uses the pet picked in the journey. |

## Cooking guide (v5, app 3.9.6, for everybody since 3.9.9)

`sections[].cook` is the method of a recipe, broken down so that the app can play it. Older apps ignore it.

```json
"cook": { "status": "partial", "why": "The recipe doesn't say how long to fry", "lang": "it", "serves": "4", "minutes": 25, "steps": [
  { "do": "cut", "in": "board", "add": [{ "item": "cipolla", "amount": "1" }], "cut": "cubes", "text": "Taglia la cipolla a cubetti." },
  { "do": "fry", "from": "board", "in": "pan", "add": [{ "item": "olio", "amount": "2 cucchiai" }], "heat": "medium", "until": "morbida", "unsure": "Il tempo non è nella ricetta", "text": "Cuocila nell'olio." }
] }
```

| Field | Meaning |
|---|---|
| `status` | `ok`, `partial` (some steps are unclear) or `none` (no method: no `steps`, and `why` is shown instead). |
| `steps[].do` | One action, see `VERBS` in `cook.js`. Unknown ones become a plain step with the text. |
| `steps[].in`, `from` | A place: `pot`, `pan`, `grill`, `bowl`, `board`, `plate`, `dish`, `tin`, `tray`, `blender`, `colander`, `jar`. A second one is `"bowl 2"`. What goes in stays there until a step takes it out with `from`. |
| `steps[].add` | What goes in: `item` is the id of a product of the list, `name` is for things that aren't on it, such as water. |
| `min`, `temp`, `heat`, `cut`, `until` | Minutes (`10` or `[10, 12]`), °C, `low`/`medium`/`high`/`off`, the way to cut, how to see that it's ready. |
| `steps[].text` | The full instruction, in `cook.lang`. |
| `steps[].unsure` | What the recipe leaves open. Shown as a warning. |

## Older formats

v2/v3 lists still import. `fr` becomes `name`. `en` becomes `note`, or `tr.en` when there's already a note.
