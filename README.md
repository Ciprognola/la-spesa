# La Spesa 🛒🐕

**A shopping list with a dog in it.** Write what you need or pick a dish, check the list, and shop. Usagi walks a little track toward her bone with every item you tick, and throws a party at the checkout.

**[Download the Android APK](../../releases/latest)** · [List format](docs/FORMAT.md) · [The message for your AI](docs/PROMPT.md)

<p align="center"><img src="site/img/recipe.png" width="240" alt="Recipe view"> <img src="site/img/aisle.png" width="240" alt="Aisle view"> <img src="site/img/bravo.png" width="240" alt="Bravo screen"></p>

## What it does
- **Works by itself.** Type or paste a shopping message in Italian or English. The app finds products, quantities and aisles, and has 63 common dishes from published recipes to add with one tap.
- **Or with your own AI.** For any recipe link, long chats and French or Dutch labels. The app writes [the prompt](docs/PROMPT.md) for ChatGPT, Gemini, Claude or any other assistant, and checks the answer. You get back a JSON list with label names in your store's language, quantities you can actually buy, aisles and cooking notes.
- **Easy import.** Open the `.json` file, share the list straight to La Spesa, or paste it where you write a new list.
- **By recipe or by aisle.** Aisles follow your store's walk order.
- **Any store language.** Labels can be in Dutch, French, Italian or English, with translations underneath in your language. The app itself speaks English, Italiano, Français and Nederlands.
- **Your dog, your jokes.** Each list can bring its own punchlines and keyword reactions ("Burro! Slurp!").
- **Plan B built in.** A list can ask "Is there cotechino?" and switch recipe on your answer.
- **Your supermarket.** Usagi walks through a fruit market at Intermarché and past the fridges at Carrefour. Albert Heijn, Jumbo, Lidl, Coop and Conad have their own look too.
- **New shopping day.** Pick the store, say what you need, check. Finished lists go to Done, to look at or shop again.
- **Four dogs.** Shop with Usagi, with Summer, or with Kiwi & Mango, each with their own lines and app icon.
- **Smoothie library.** See each smoothie made step by step, from first ingredient to glass, and put its ingredients on the list for once or for a week.
- **Smoothies.** A blender fills up with every ingredient, then blends and pours when you have them all.
- **Cooking guides.** Put one of the 63 dishes on your list, and cook it step by step afterwards, with an animation, the amounts and a timer. With your own AI, recipes of your own get a guide too.
- **Mini games.** Catch biscuits, follow Usagi's nose, and scratch a card at the checkout to win her a hat. Finished trips unlock more for the wardrobe.
- **Small joys.** Groceries fly into Usagi's cart, pixel paw bursts, a tomato strike-through, pentatonic ticks, a FATTO! stamp per recipe, and a BRAVO finale with stats. Everything works offline; the app only goes online to look for a new version.
- **Editable.** Add things mid-shop, edit sections, share as text. Undo works everywhere.

## Install
- **Android 6 or newer:** open [the latest release](../../releases/latest), download the `.apk` under Assets, open it and allow installs from your browser. The app tells you when there is a new version, and installs it after you confirm.
- **iPhone, or any browser:** open [the web version](https://ciprognola.github.io/la-spesa/) in Safari, tap Share, then Add to Home Screen. It opens like an app and works without internet. It needs iOS 16.4 or newer, and lives on the branch [`web`](../../tree/web).

## Build
```sh
cd app && ./setup.sh && ./build.sh     # Ubuntu / Debian / WSL
```
The whole app is plain HTML, CSS and JavaScript in `app/assets`, with a small Android shell in `app/src`. Without a keystore the script makes a new signing key, and Android doesn't install such a build over the released app: uninstall that one first.

## Credits
Usagi's sprites were drawn from photos of the real Usagi, using Gemini plus a hand-tuned pixel cleanup. Fonts: Fredoka, Atkinson Hyperlegible and Silkscreen (SIL Open Font License). Built with Claude.

MIT licensed. See [LICENSE](LICENSE).
