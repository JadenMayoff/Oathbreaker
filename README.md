# Oathbreaker

**Hold the courtyard. Make them pay for their broken oath.**

Oathbreaker is a 2.5D top-down souls-like that runs in the browser. You pick a knight, hold a castle courtyard against five waves of enemies, and then face a golem that changes how it fights as it weakens. The combat is built around timing: a light combo, a heavy attack on a cooldown, and a shield that can block or, if you time it right, parry.

**[Play it on itch.io](https://jadenmayoff.itch.io/oathbreaker)** (runs in the browser, keyboard required)

![The Oathbreaker title screen](docs/screenshots/title.webp)

## Why we made it

Oathbreaker was our final project for the Game Programming course at John Abbott College (Fall 2026), made by a team of two. The goal was to take a game from a pitch and a contract all the way to a finished, playable build in a few weeks, while practising what the course covered: state machines, inheritance, collision, animation, sound, and "juice".

We were not too sure what kind of game we wanted to make, but we randomly thought of a knight game, then once we found our sprite packs we knew we wanted to make a game like this. Our goal with the combat was to make it interesting and pay off if you really learn the timing of everything.

It's for anyone who likes short, skill-based action games: a full run, from the first wave to the golem, takes under ten minutes. For us, it was a complete game loop built from start to finish (menus, combat, progression, a boss and an ending), then polished with playtester feedback.

## Gameplay

- **Choose your knight.** The **Knight** has a quick blade and a fast light combo. The **Knight Templar** has a tall overhead cleave and heavy armour: more health and stamina, but slower.
- **Survive five waves.** Each wave brings tougher enemies, from bats and skeletons up to demons and a minotaur.
- **Collect souls.** Fallen enemies drop souls. Spend them at the **Soul Shrine** between waves on more max health, more attack damage, a shorter heavy-attack cooldown, or extra healing flasks.
- **Block and parry.** Blocking costs stamina, and if it runs out your guard breaks and the blow lands. Block just as a blow lands to **parry**: the enemy staggers and takes double damage.
- **Defeat the golem.** Only heavy attacks hurt it. At half health it speeds up and can erupt or breathe flame. At a quarter health it calls in enemies from the last two waves.

|                                                                                                                   |                                                                                 |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| ![Wave 3: the knight slashes through an enemy as souls rise from a fallen foe](docs/screenshots/wave3-slash.webp) | ![Wave 5: a parried enemy bursts into flame](docs/screenshots/wave5-parry.webp) |
| Wave 3: souls rise from fallen enemies                                                                            | A parry in wave 5                                                               |
| ![The Soul Shrine upgrade menu](docs/screenshots/soul-shrine.webp)                                                | ![The golem towering over the knight](docs/screenshots/boss-phase1.webp)        |
| The Soul Shrine between waves                                                                                     | The golem, phase 1                                                              |
| ![The golem erupting in flame](docs/screenshots/boss-flame.webp)                                                  | ![The Victory screen](docs/screenshots/victory.webp)                            |
| Phase 3: the golem erupts                                                                                         | Victory                                                                         |

## Controls

| Key             | Action                                      |
| --------------- | ------------------------------------------- |
| `W` `A` `S` `D` | Move                                        |
| `J`             | Light attack (tap for a combo)              |
| `K`             | Heavy attack (on a cooldown)                |
| `L` or `Shift`  | Hold to block, tap as a blow lands to parry |
| `H`             | Drink a flask to heal                       |
| `E`             | Use the Soul Shrine (between waves)         |
| `Enter`         | Start the next wave early                   |
| `Escape`        | Leave the shrine                            |

![The How to Play screen](docs/screenshots/how-to-play.webp)

## How it's built

- **Plain JavaScript and the HTML Canvas**, with no game engine and no packages. The `lib/` folder is the small framework from the course (state machines, sprites, animation, input, sound). Everything in `src/` is our own code.
- **State machines everywhere.** The game moves between title, instructions, character select, play, game over and victory states. The player and every enemy run their own state machine (idle, walk, attack, hurt, block, staggered, dead), each with its own update and render.
- **Inheritance.** `Player` holds movement, health, stamina, blocking and parrying, and `Knight` and `KnightTemplar` set their own stats and attacks. `Enemy` holds health, lane tracking and hurt logic. `RosterEnemy` builds most of the wave enemies from config data, and the golem (`DemonBoss`) adds phases on top.
- **Game feel.** Hits flash white and knock enemies back. Sparks fly, and heavy hits shake the screen and freeze it for a split second.
- **Data-driven tuning.** Waves, enemy stats, upgrade prices and combat numbers all live in `src/config/`, so balancing the game doesn't mean digging through game logic.
- **Typed with JSDoc.** Every function and class has a JSDoc block. A GitHub Actions workflow runs Biome (formatting and lint) and TypeScript's checker on every push. A second workflow bundles the game for itch.io.

## Run it locally

The game uses ES modules, so it has to be served over HTTP rather than opened as a file:

1. Clone the repo.
2. Serve the folder with any static server, for example the **Live Server** extension in VS Code, or `npx serve` from the repo root.
3. Open the local address in your browser.

## Team

- **Jaden Mayoff:** light attack combo and the cooldown heavy attack; blocking and parrying; game feel (hit flash, sparks, screen shake); menus, HUD and most of the sound design.
- **Christopher Cardoza:** the multi-phase golem boss; souls and the Soul Shrine upgrade shop.

Our playtesters shaped the final version. Their feedback led us to add a health bar and a heavy-attack cooldown meter, and to make the Soul Shrine easier to find.

## Credits

- **Sprites:** [Tiny RPG Character Asset Pack 01](https://zerie.itch.io/tiny-rpg-character-asset-pack) and [Tiny RPG Character Asset Pack 02](https://zerie.itch.io/tiny-rpg-character-asset-pack-02) by Zerie.
- **Font:** [MedievalSharp](https://fonts.google.com/specimen/MedievalSharp) by Wojciech Kalinowski.
- **Music:** [Dark Fantasy Souls-like](https://mauriciopazp.itch.io/dark-fantasy-soulslike-sfx-pack) by [Gomo Sounds](https://gomosounds.com). The pack's sounds are AI-generated.
- **Sound effects:** [Pixabay](https://pixabay.com/sound-effects/) under the [Pixabay Content License](https://pixabay.com/service/license-summary/), mostly by [Dragon Studio](https://pixabay.com/users/dragon-studio-38165424/). Some sounds (enemy death, player hurt and death, guard break and the UI sounds) are those same sounds played at a different pitch.
- **Course framework:** the code in `lib/` comes from the John Abbott College Game Programming course.
