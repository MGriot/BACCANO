# Baccano

**English** · [Italiano](README.it.md)

Twenty-two party games plus secret missions, in Italian, English, Spanish, French and German. **Only one device runs the app**: everyone else scans a QR code and plays in their browser. Nothing to install, no accounts, no internet server.

![The table: QR code and players on the left, games on the right](docs/img/lobby-en.png)

| Joining | Secret card | Quiz | Tombola |
|---|---|---|---|
| ![Joining with a name](docs/img/phone-join-en.png) | ![Covered secret card](docs/img/phone-secret-en.png) | ![Quiz question](docs/img/phone-quiz-en.png) | ![Tombola cards](docs/img/phone-tombola-en.png) |

**Full documentation**: [mgriot.github.io/BACCANO](https://mgriot.github.io/BACCANO/#en-start), in English and Italian. It also works offline: open `docs/index.html` in a browser.

## Download

Get the packages from the [latest release](https://github.com/MGriot/BACCANO/releases/latest):

- **Windows**: `Baccano-Installa` is the installer, `Baccano-Portatile` runs without installing. Allow Baccano through the firewall on **private networks**, or phones won't be able to join. SmartScreen may show a warning because the executable isn't signed.
- **Android 8 or later**: the `.apk`. You need to allow installation from unknown sources, because it has a debug signature.

## Run from source

You need [Node](https://nodejs.org) 22 or later.

```sh
cd desktop
npm install
npm run serve
```

Open the printed address on the hosting computer, then scan the QR code with phones on the same Wi-Fi network. The printed address contains the table's key: keep it to yourself.

`npm start` opens the desktop version instead.

## Building the packages

| System | Command | Result |
|---|---|---|
| Windows | `cd desktop`, then `npm run dist` | Installer and portable `.exe` in `pacchetti/` |
| Android 8 or later | `cd android`, then `./gradlew assembleDebug` | `.apk` in `android/app/build/outputs/apk/debug/` |

Building for Android needs JDK 17 and Android SDK 36.

## Connecting phones

1. **Same Wi-Fi network**: scan the QR code.
2. **No Wi-Fi, from Android**: tap "Won't open? No Wi-Fi?", then "Create the game network". The first code joins the network, the second opens the game. It uses no mobile data.
3. **Hotspot or Bluetooth tethering**: any shared network works. Bluetooth is slow.

## Languages

- **Table**: the globe button at the top. Questions, words and voice follow this language.
- **Phones**: each one can pick its own, when joining or from the globe at the top.

## Games

Full rules are in the app and in the documentation. Scoring is adapted, because all games feed a single ranking.

<!-- games -->
| Game | Family | Players | Similar commercial name, not used | Rules source |
|---|---|---|---|---|
| Imposter | Guessing | 3+ | Spyfall | [money.it](https://www.money.it/come-funziona-l-impostore-regolamento-gioco-virale-web) |
| Tombola | Luck | 2+ |  | [it](https://it.wikipedia.org/wiki/Tombola), [en](https://en.wikipedia.org/wiki/Tombola_(game)) |
| Quiz | Guessing | 2+ |  | original rules |
| Forbidden Words | Guessing | 4+ | Taboo (Hasbro) | [en](https://en.wikipedia.org/wiki/Taboo_(game)) |
| Truth or Dare | Getting to know you | 3+ |  | [en](https://en.wikipedia.org/wiki/Truth_or_dare%3F) |
| The Hat Game | Guessing | 4+ | Time's Up! | [en](https://en.wikipedia.org/wiki/Celebrity_(game)) |
| Who Am I? | Guessing | 3+ | Heads Up!, Hedbanz | [en](https://en.wikipedia.org/wiki/Twenty_questions) |
| Most Likely To | Getting to know you | 3+ |  | [geekyhobbies](https://www.geekyhobbies.com/whos-most-likely-to-rules/) |
| Hot Potato | Quick wits | 3+ |  | [en](https://en.wikipedia.org/wiki/Hot_potato) |
| On a Scale of 1 to 10 | Getting to know you | 3+ | Top Ten | original rules |
| How Well Do You Know Me? | Getting to know you | 3+ |  | original rules |
| Guess the Photo | Guessing | 3+ |  | original rules |
| Push Your Luck | Luck | 2+ | Diamant, Incan Gold | [en](https://en.wikipedia.org/wiki/Diamant_(board_game)) |
| 21 | Quick wits | 3+ |  | [en](https://en.wikipedia.org/wiki/21_(drinking_game)) |
| Simon Says | Quick wits | 2+ |  | [it](https://it.wikipedia.org/wiki/Simon_dice), [en](https://en.wikipedia.org/wiki/Simon_Says) |
| Mercante in Fiera | Luck | 3+ |  | [it](https://it.wikipedia.org/wiki/Mercante_in_fiera) |
| Spectrum | Guessing | 3+ | Wavelength (CMYK) | [en](https://en.wikipedia.org/wiki/Wavelength_(game)) |
| Would You Rather | Getting to know you | 3+ |  | [en](https://en.wikipedia.org/wiki/Would_you_rather) |
| Name Three Things | Quick wits | 3+ | 5 Second Rule | original rules |
| The Dictionary Game | Guessing | 3+ | Balderdash | [it](https://it.wikipedia.org/wiki/Gioco_del_dizionario), [en](https://en.wikipedia.org/wiki/Fictionary) |
| Which Shade Is It? | Guessing | 2+ | Hues and Cues | original rules |
| Colour Filters | Quick wits | 2+ | Iro Karuta | original rules |
<!-- /games -->

Commercial names are trademarks of their owners. They are listed for reference only and don't appear in the app.

## Project layout

```
www/       the whole app: games, screens, styles (one copy for every platform)
desktop/   Electron shell and network relay in Node
android/   Android shell and network relay in Java
design/    tokens, palettes, style guide
docs/      documentation
test/      simulated games and network tests
```

Games run in the table's page. The relay serves files and passes messages along without knowing the rules, so a new game is written once, in `www/js/games.js`. Code comments are in Italian.

## Commands

From the `desktop` folder:

| Command | What it does |
|---|---|
| `npm start` | Opens the desktop version |
| `npm run serve` | Starts the server only |
| `npm test` | Runs all tests |
| `npm run dist` | Builds the Windows packages |
| `npm run docs` | Rebuilds the documentation page and the README tables |
| `npm run shots` | Retakes the documentation images |

The documentation explains how to add games, languages and questions, and how the design system works.

## Security

Everything stays on the local network. Traffic is plain HTTP, not encrypted, so use a network you trust.

## Licence

No licence has been chosen for the code yet, so all rights are reserved. The Archivo font is included under the [SIL Open Font License](www/fonts/OFL.txt). Games keep their traditional names; graphics, texts and code are original.
