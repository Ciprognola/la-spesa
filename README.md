# La Spesa 🛒🐕

**A shopping list with a dog in it.** Write what you need or pick a dish, check the list, and shop. Usagi, Summer, or the pair Kiwi & Mango walk through the shop with every item you tick, and throw a party at the checkout.

**[Download the Android APK](../../releases/latest)** · [List format](docs/FORMAT.md) · [The message for your AI](docs/PROMPT.md)

<p align="center"><img src="site/img/dogs.png" width="480" alt="Usagi, a curly brown dog, Summer, a white dog in a mustard sweater, and Kiwi & Mango, two small long-haired chihuahuas"></p>

<p align="center"><img src="site/img/recipe.png" width="240" alt="Recipe view"> <img src="site/img/aisle.png" width="240" alt="Aisle view"> <img src="site/img/bravo.png" width="240" alt="Bravo screen"></p>

## The dogs
- **Usagi** is curly and brown, speaks Italian and wants her bone.
- **Summer** is white with light orange ears and a mustard sweater. She greets everybody and eats everything.
- **Kiwi & Mango** are two tiny long-haired chihuahuas who talk as a pair, in Italian and Dutch. Kiwi is the dark brown boy, Mango the white and black girl with her tongue out.

You pick who comes along. Each has their own lines, animations, accessories and app icon.

## What it does
- **Works by itself.** Type or paste a shopping message in Italian or English. The app finds products, quantities and aisles, and has 63 common dishes to add with one tap, each with a link to [the recipe it comes from](#where-the-recipes-come-from).
- **Or with your own AI.** For any recipe link, long chats and French or Dutch labels. The app writes [the prompt](docs/PROMPT.md) for ChatGPT, Gemini, Claude or any other assistant, and checks the answer. You get back a JSON list with label names in your store's language, quantities you can actually buy, aisles and cooking notes.
- **Easy import.** Open the `.json` file, share the list straight to La Spesa, or paste it where you write a new list.
- **By recipe or by aisle.** Aisles follow your store's walk order.
- **Any store language.** Labels can be in Dutch, French, Italian or English, with translations underneath in your language. The app itself speaks English, Italiano, Français and Nederlands.
- **Your dog, your jokes.** Each list can bring its own punchlines and keyword reactions ("Burro! Slurp!").
- **Plan B built in.** A list can ask "Is there cotechino?" and switch recipe on your answer.
- **Your supermarket.** Pick where you shop, and your dog walks through a pixel shop drawn for it: Intermarché, Carrefour, Albert Heijn, Jumbo, Lidl, Coop, Conad or any other. La Spesa is [not connected to any of them](#supermarkets-and-other-names).
- **New shopping day.** Pick the store, say what you need, check. Finished lists go to Done, to look at or shop again.
- **Smoothie library.** See each smoothie made step by step, from first ingredient to glass, and put its ingredients on the list for once or for a week.
- **Smoothies.** A blender fills up with every ingredient, then blends and pours when you have them all.
- **Cooking guides.** Put one of the 63 dishes on your list, and cook it step by step afterwards, with an animation, the amounts and a timer. With your own AI, recipes of your own get a guide too.
- **Mini games.** Catch biscuits, follow your dog's nose, and scratch a card at the checkout to win a hat. Finished trips unlock more for the wardrobe.
- **Small joys.** Groceries fly into the cart, pixel paw bursts, a tomato strike-through, pentatonic ticks, a FATTO! stamp per recipe, and a BRAVO finale with stats. Everything works offline; the app only goes online to look for a new version.
- **Editable.** Add things mid-shop, edit sections, share as text. Undo works everywhere.

## Install
- **Android 6 or newer:** open [the latest release](../../releases/latest), download the `.apk` under Assets, open it and allow installs from your browser. The app tells you when there is a new version, and installs it after you confirm.
- **iPhone, or any browser:** open [the web version](https://laspesa.xyz/) in Safari, tap Share, then Add to Home Screen. It opens like an app and works without internet. It needs iOS 16.4 or newer, and lives on the branch [`web`](../../tree/web).

## Build
```sh
cd app && ./setup.sh && ./build.sh     # Ubuntu / Debian / WSL
```
The whole app is plain HTML, CSS and JavaScript in `app/assets`, with a small Android shell in `app/src`. Without a keystore the script makes a new signing key, and Android doesn't install such a build over the released app: uninstall that one first.

## Where the recipes come from
The 63 dishes follow published recipes. The app takes the ingredients and amounts from them and retells the steps shorter and in its own words, without the photos. Every dish has a link to the original page, which is the place to go for the full recipe and its pictures:
- [GialloZafferano](https://ricette.giallozafferano.it) (46 dishes)
- [Dagelijkse kost](https://dagelijksekost.vrt.be), VRT (7)
- [Allerhande](https://www.ah.nl/allerhande), Albert Heijn (7)
- [RTBF](https://www.rtbf.be), [Ricette dal mondo](https://www.ricettedalmondo.it) and [BBC Good Food Middle East](https://bbcgoodfoodme.com) (1 each)

The smoothies and juices start from recipes of different sites too, adapted to one glass. Where there is a source, the smoothie's page links to it. None of these sites made or checked this app.

## Supermarkets and other names
La Spesa is a free hobby project. It is not made, sponsored or approved by Intermarché, Carrefour, Albert Heijn, Jumbo, Lidl, Coop, Conad or any other company named here or in the app. Their names are only used to say where you shop, and belong to their owners. The shops are our own pixel drawings, without logos. The same goes for product names, recipe sites and AI assistants.

Is something of yours in here and do you want it changed or removed? [Open an issue](../../issues) and we'll take care of it.

## Privacy
No account, no ads, no tracking. Your lists stay on your phone or in your browser. The Android app only contacts GitHub, to look for a new version. The web version is hosted on GitHub Pages, and GitHub may log visits, as any web host can. If you use your own AI, it gets the message that you send it yourself.

## Credits
Usagi's sprites were drawn from photos of the real Usagi, using Gemini plus a hand-tuned pixel cleanup. Summer, Kiwi and Mango are real dogs too: Summer's sprites build on Usagi's, and Kiwi & Mango were drawn after their own photos. Sounds are made by the app itself. Fonts: Fredoka, Atkinson Hyperlegible and Silkscreen, under the [SIL Open Font License](app/assets/fonts/OFL.txt). Built with Claude.

Our code, texts and drawings are MIT licensed, see [LICENSE](LICENSE). That doesn't cover the fonts, the names of others, or the original recipes.
