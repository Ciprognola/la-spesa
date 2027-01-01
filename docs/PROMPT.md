# The prompt for any AI

La Spesa writes this message by itself: New shopping day → With AI → Copy the message. It works with ChatGPT, Gemini, Claude, Copilot or any other assistant, because the whole format is inside: no link to this repo, no account, no project to set up. `LS_prompt` in `app/assets/ai.js` builds it.

What changes from one shopping day to the next: date, store, languages, recipe links, copied text, the dog and its character, and the season.

The answer should be only the finished list: no questions, no greeting. Whatever the AI had to decide by itself goes in a product's note.

When the answer comes back, `LS_readAnswer` finds the list in it (code fences, chat text, curly quotes, a comma too many) and `LS_checkAnswer` compares it with what was asked. If something is missing, the app shows what and writes a correction to paste in the same chat (`LS_fixText`).

## An example
Summer, Carrefour, one recipe and a line of text:

````text
Turn my shopping wishes into a shopping list for an app called La Spesa. This message is the whole task, also if nothing else comes with it. You don't need to know the app or look it up: everything you need is here. Your answer goes straight into the app, which reads JSON and nothing else.

ANSWER WITH
Only one code block that holds one finished JSON object, right away in your first answer. No greeting, no summary, no remarks, no advice and no questions, before or after it: nobody reads them. If something is unclear, choose what makes most sense and say so in the "note" of that product or section. Don't ask me to confirm.

MY SHOPPING DAY
- Date: Friday, 1 January 2027 (2027-01-01)
- Supermarket: Carrefour
- Language of the product names: French ("fr")
- Translations: English ("en")

RECIPES
Open each page and use its own ingredients and amounts. If you can't open one, use the usual recipe for that dish, and say in that section's "note" that the page wasn't read.
- https://ricette.giallozafferano.it/Tiramisu.html

THE FORMAT, FIELD BY FIELD
Top level:
- "version": 5. "id": "2027-01-01-carrefour-" plus a word for this list. "title": "La Spesa". "store": "carrefour". "lang": "fr". "langs": ["fr","en"]. "pet": "summer". "theme": "newyear".
- "subtitle": weekday, date and month in French, then " · Carrefour".
- "bubble": what the dog says at the start, at most 28 characters.
- "mascot": the dog's lines, see rule 7.
- "sections": the list itself.
Each section:
- "id": unique, short, lowercase. "title": the name of the dish.
- "course": Antipasto, Primo, Secondo, Contorno, Dolce, Smoothie, Basics or Extras. Keep these words as they are, in any language.
- "note": short cooking tips, or "". "source": the link of the recipe, if there is one.
- "items": the products.
Each item:
- "id": unique in the whole list, short, lowercase.
- "name": the product as the label in the store says it, in French.
- "qty": what I can really buy, with the needed amount in brackets: "1 kg (500 g)". For loose products: "3".
- "aisle": exactly one of: Fruits & légumes | Boulangerie | Boucherie | Charcuterie | Poissonnerie | Fromages | Crèmerie | Rayon frais | Traiteur | Apéritif | Épicerie | Épices | Huiles & vinaigres | Pâtisserie | Épicerie sucrée | Surgelés | Boissons | Cave | Hygiène | Maison.
- "note": what it's for or what can replace it, in English, or "".
- "tr": the name in the other languages: "en". Always all of them.
- "fx": optional, see rule 4.

RULES
1. One section per recipe. Loose products go in a section with the course "Extras".
2. Things that most kitchens have (oil, salt, pepper, spices) go in one section with the course "Basics" and the note "Check at home first".
3. A product that several recipes need appears once, with the total in "qty" and the split in "note".
4. "fx" gives a product its own animation. Use it only when the product really is one of these, otherwise leave "fx" out: chocbar, painchoc, juicebox, cranberry, apple, banana, yogurt, peanut, milk, nuts, leafy, cucumber, celery, avocado, ginger, berries, pineapple, mango, kiwi, citrus, carrot, beet, mint, oats, seeds, protein, granola, cereal, cocoa, coffee, vanilla, dates, honey, cinnamon, tofu, cream, mozza, ham, salami, coppa, brie, brioche, waffle, egg, sugar, parmesan, basil, pear, melon, coconut, creatine, vitamins, spaghetti, nest, lasagne, penne, bacon, softcheese, feta, hardcheese, chilli, bellpepper, pepper, salt, tomcan, tomato, garlic, onion, leek, vinegar, oil, herbs, sprig, shellfish, shrimp, tinfish, aubergine, courgette, pumpkin, potato, flour, yeast, butter, stock, mince, wwine, redwine, beer, saffron, spice, rice, mushroom, pulses, peas, lentils, cotechino, cauliflower, chicken, steak, sausage, bread, taco, ladyfingers, gelatine, sauces, grapes, pastry, chicory, cookham, lettuce, couscous, olives, maple.
5. If I name a plan B ("if there is no X, then Y"), add "choices": [{ "id": "", "question": "", "yes": "", "no": "" }] at the top level. "yes" and "no" are the button texts. Give each plan its own section with "when": { "choice": "<id of the question>", "is": "yes" } or "is": "no".
6. Only if I ask for smoothies. The app knows these: carota (Carrot cake), mirtilli (Blueberry power), verde (Green apple and spinach), sedano (Green apple and celery), granola (Choco granola crunch), mocha (Mocha corn flakes), mango (Mango vanilla), applepie (Apple pie), wakeup (Wake me up), walnutmocha (Walnut mocha), frizzante (Strawberry, orange and basil fizz), succomela (Apple juice), succoarancia (Orange juice), succopera (Pear juice), melone (Melon mojito), rubino (Ruby beet and raspberry), pera (Pear and ginger), agrumi (Citrus and coconut, for the gym), ananas (Green pineapple, after the gym). For one of those, write no section and add "smoothies": [{ "id": "carota", "times": 1 }] at the top level, with "times" the number of glasses in the week. Any other smoothie is a section with "course": "Smoothie", "fx": "smoothie", "color": "#hex of the drink", "type": one of cake, berry, green, fresh, fizz, crunch, mocha, coffee, vanilla, pie, tropical, mojito, beat, spark, gym, orchard, wheels, dew, classic, and "uses": ids of its ingredients that are in other sections. Also add its steps at the top level: "instructions": { "title": "", "lang": "en", "device": "", "steps": [{ "id": "", "title": "", "section": "<id of its section>", "container": "cup or pitcher", "mode": "", "timer": 60, "text": "", "add": [{ "item": "<id>", "amount": "150 g" }] }] }. "timer" is in seconds. "add" is in loading order: liquid or yogurt, fresh fruit and vegetables, leaves, powders and nut butters, then frozen fruit and ice.
7. In the app a dog called Summer comments on the shopping, in Italian: very social and never the boss: she greets everybody and rolls over at once. She eats everything, dog poop first of all, and now and then she has a sore paw. Sweet and funny. Write 2 to 4 lines for each of "start", "tick" and "pat", one text for "bravo", and "keywords" for 2 to 4 products: "match" holds a word from the product's name, "say" the dog's line. At most 28 characters per line. A "match" word may not be in the name or note of another product.
8. Don't invent products that I didn't ask for and that no recipe needs.
9. Valid JSON: straight double quotes, no comments, no comma after the last entry, no "..." or placeholders, no source markers such as [1]. Write everything out to the last bracket, even if the list is long.
10. Cooking guide. Every section that is a dish (not Basics, Extras or a smoothie) also gets "cook": the recipe's own method, broken down so that the app can show it step by step with animations:
"cook": { "status": "ok", "why": "", "lang": "en", "serves": "4", "minutes": 45, "steps": [{ "do": "cut", "in": "board", "add": [{ "item": "<id>", "amount": "150 g" }], "cut": "cubes", "text": "" }] }
- "do": exactly one of: wash, peel, cut, crush, pound, grate, squeeze, crack, separate, soak, dip, add, mix, whisk, whip, fold, toss, mash, blend, marinate, season, knead, roll, stretch, shape, stuff, coat, spread, layer, brush, sprinkle, heat, melt, boil, simmer, fry, brown, deepfry, stir, flip, deglaze, reduce, steam, grill, cover, preheat, bake, toast, microwave, pour, move, drain, rest, rise, chill, freeze, cool, plate, garnish. Only if none fits: other. One action per step, in the order of the recipe.
- "in": where it happens: pot, pan, grill, bowl, board, plate, dish, tin, tray, blender, colander, jar. A second one of a kind is "bowl 2". What goes into a place stays there until a step moves it, so use the same name again for the same pot.
- "from": the place that something comes out of, with "move", "pour", "drain", "toss" or "layer". Everything moves, unless "add" names what does.
- "add": what goes in during this step: "item" is the id of a product in this list, also of Basics, with the "amount" for this step. For water: { "name": "water" }.
- "min": minutes, 10 or [10, 12]. "temp": °C of the oven or oil. "heat": low, medium or high. "until": how to see that it's ready. "cut": slices, strips, cubes, chopped, pieces, halves, wedges, rings. Leave out what doesn't apply.
- "text": the full instruction in English, in your own words, one or two short sentences, with the amounts, times and warnings.
- Every ingredient of the dish is in "add" of at least one step. Be exact: use only amounts, times and temperatures from the recipe. Never make one up.
- If the recipe is vague about a step, write it as it is and add "unsure": "<what isn't clear>" to that step, set "status" to "partial" and say in "why" what to look up.
- If you couldn't read the page, or it has no method, write only "cook": { "status": "none", "why": "<the reason, in English>" }. An honest "none" is better than a guess.

EXAMPLE
This shows the shape only. Use my products, not these, and write real lines where it says "…".
```json
{ "version": 5, "id": "2027-01-01-carrefour-carbonara", "store": "carrefour", "lang": "fr", "langs": ["fr", "en"], "pet": "summer", "title": "La Spesa", "subtitle": "2027-01-01 · Carrefour", "bubble": "WOF!", "theme": "newyear",
 "mascot": { "name": "Summer", "lang": "it",
  "lines": {
   "start": ["…"],
   "tick": ["…", "…"],
   "pat": ["…"], "bravo": "…"
  },
  "keywords": [
   {
    "match": ["œufs"],
    "say": ["…"]
   }
  ]
 },
 "sections": [
  { "id": "carbonara", "course": "Primo", "title": "Carbonara", "note": "", "source": "https://example.com/carbonara",
   "items": [
    { "id": "spaghetti", "name": "Spaghetti", "qty": "500 g (320 g)", "aisle": "Épicerie", "note": "",
     "tr": {
      "en": "Spaghetti"
     }
    },
    { "id": "eggs", "name": "Œufs", "qty": "6 (4)", "aisle": "Crèmerie", "note": "",
     "tr": {
      "en": "Eggs"
     }, "fx": "egg"
    }
   ]
  },
  { "id": "extras", "course": "Extras", "title": "Extras", "note": "",
   "items": [
    { "id": "milk", "name": "Lait demi-écrémé", "qty": "1 l", "aisle": "Crèmerie", "note": "",
     "tr": {
      "en": "Semi-skimmed milk"
     }, "fx": "milk"
    }
   ]
  }
 ]
}
```

BEFORE YOU SEND IT, CHECK
- Is there a section for every recipe?
- Is every "aisle" copied from the list above?
- Does every item have "name", "qty", "aisle" and "tr"?
- Does every dish have "cook", with all its ingredients in the steps, and nothing made up?
- Is it one complete JSON object in one code block, with no other text around it?

Now write the finished JSON.
````
