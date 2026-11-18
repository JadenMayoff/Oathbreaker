# Final Project

- [ ] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [ ] Replace the sample proposal below with the one for your game idea.
- [ ] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [ ] Place any assets in `assets/` and add them to `src/assets.js`.
- [ ] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [ ] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [ ] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [ ] Push the `slice` tag before class on December 8.
- [ ] Amend your contract and add the Playtest section by December 11.
- [ ] Record your video in Teams and share it with Vik, fill in the Final evidence tab of the Contract Builder, download the itch.io build (see below), and upload to the game jam by December 17.
- [ ] Good luck, you got this!

## 🕹️ itch.io Build

Every push to `main` runs the **Build for itch.io** workflow, which bundles and minifies your game. To get the build:

1. Open the **Actions** tab of your repo on GitHub and click the latest **Build for itch.io** run.
2. Under **Artifacts**, download **itch-build**. It's a zip with `index.html` at its root.
3. On your itch.io game page, set **Kind of project** to **HTML** and upload the zip.

Using Matter.js? Uncomment its `<script>` tag in `index.html` and the build will include it.

---

# Sample Proposal - Breakout

> [!note]
> This is the proposal for the Breakout you built this semester, written as if it didn't exist yet. It's a solo contract. A duo or trio contract looks the same, just with more features and techniques.

## ✒️ Pitch

_Oathbreaker_ is a 2.5D top-down Souls like game. The player can chose between a default Knight and a Knight Templar as their playable character. They can move up, left, down, right using `W`, `A`, `S`, and `D`, and fight waves of enemies along the same horizontal lane (left and right combat only)
using `J` for the light attack combos and `K` for a cooldown heavy attack, then `L` or `Shift` to block with a shield if held down, or parry if timed right when the enemy attacks. Defeating enemies drop souls which can be used between waves to buy stat upgrades (damage, max health, etc) along with healing flasks which can be used by pressing `H`. The player eventually unlocks the boss room by surviving waves, the player wins by defeating the multi-phase Boss, and losses at any point if their health reaches zero.

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVltbxs3Ev4rgwUOZwNrO8nhvvibY7fnpAlqQAl6h0M_zJKzu4y45ILDlaoU_e_FkNy1JDtNlXxKLPFl-Mwzz7zo92pDgY131fXLuoomWqquq58x9k0gXFOo6mqgoaHA1fX_q7eoycF73Pm2rerqtg-Gox97CnCLQfvPWP1aVxujyVfXVVVXwW9l4--ViTRU11XHQ1VXDgfK3_uto1BdX7ysq9EbF7m6flFX256CLOCgrjhiJL76IKatVCByK_nk8hPXsPf9bY8BVaSwIksqPrvmjeMYJhWNd_zsggeLu2e_-A8O9POGwvxlVVfaO_qlJ1ddV_IPoLWQV8PWhzWg00AbCjuIAR0buRUUOmgIYjBdR4E0GHfRCRh1NWKIBm11Xa38QOBbiD3NJ8phZenecfmmGpopAssm7cH5WIkjB-KIw5hRVl4XvJlsK__7o15cYhx_m0ueg_MQmA89QeLU1YDGASf3QY98xb3fyrPA7B0CGAhBGx4t7ozrYPAbGsjFGjBGVOsaesLNbvmrsV6tQXkXg7dcJ5gEtc6jvTzANLnI-ZjcJEvmTQd7oKM4308afICt7Is97cQ2ME75EEidCnFn4gkQH2L4syNoAjrVw0gBWsI4BYKBQpf4Ez0IuDVsTexB-WEwkcE7wAiWkCO8fAHatC0FchE07vgQmtfpcErow8SkM6EGz3E5Lj8-4WTlyC3R-vJknvUn8oxcNNGUuKSwBOXy-U_OdH380ucfaBgtPrPtB0fD7glZ8yXAPQbiPer1hDb2tYTiYBwW1hnXZb7xGEyki9aacRTOJjfw1CiLzMSQbUlLD8yCs21vVA9-QyEYnUM90zGR_CKTHHoTG_9b0QAfRWpHz2waS6AporF8ni1Jz5rtn6226OgiBtyzuJ9CBOs7o7KxC1FeAeUjFuufCaJltRdiIhOktaA9cYqwHjcEr5I0CR57UKTbtOFonIrQUI8b48OpPIq78ZuDSQTptie1ztLZWr-FMRvnM71b49AW3tdFwNvJJYFK6OXX9siA8HZ151XmQxGf3UiaWs5e0NDsYPCBIPboEmCtsQTWbFI4CSk76xu0fKkv4xHaX7Z1T_Fn01jEasY5ecD5ffNOBbnIzCPQd0Z0z3hBZ9UbshpeJ_WVZz9gCLtHV7z4WuZI-hpKWKdjDrPu08A_dOO9t1q49Q7OfBBz2ngOAY08PmXNbGCLSlZZaqPAEyT6HsMX2uBdRCsRxtD6AC9A44AdpTeNE_eySs7L9kIj8Sgk9lMENQd8kuAtWsuX8EEiZAzELN_k9BRy_KdsV-Jra1zHcxUgRBoFQGFJFBnIn8rFWQMo1LDthTnZ1OAHiR7jNGhCC-1kbTH9kEIzTtkQR10qJuZ37z225Lx8aVP8agYUh2e2ZQuLcWnP2nm1TpBIdpDIN8Nok2iS_m6-vcuoZQ2U6269t9pvHdynEuAmffOtnMu7ny31Dtaluw4XHyWN2ddvQfVoHBfD4GXmRfnrVVFaFSX0B7JEj8JelCdf_E-G3gfzObtI1Dsry0Kqn_Z5owooF-JZPd_2r1ImcQxmTXBWUlCTtgFvfdDCwZFgw5dHWWkrqUhyUk8oYke4ofNsfW86yT57tFkocMC6fddxZmjZM6UXIMg_lnIc7BPNh4TEfpGXtI8fo25mQYdRNs-qd8EjKdMaVWBdKh6Vk9h3cXHlJwsfxy6gJlj1foSzJQU3FLdS1G5xQwxGqnbPlAumx3A4fyTqV8vqcpHcc0hQ33wiFflKzLkLfnxCxjsS00knmTHEoIMfQZZz1pY9LVPeSp_EED3wSKm_EIWayjMHctPR47x0fr_B_UM9E-0uubUuIblEaCCdK_rk0XtCK6760SKvIVBrrGU4u5ebpUo5P9SsH_ZtL1YmpPM75nJd-clFCjCNWlDLIiVfzA9g8ZNCJ8LUEIxTUD0y6SyfO4rfTYv3k43m4kFOhZtADuG1Z_47nl7y2x0N3smuYxVqPPPV09pFPoZW4qtUU5EsdQHHnnSRFeWHxrN4M1v2MutHQ1I__PvFP-D-AYSTgcuCok0tsuA5170lLcxtQ4nmJwVKMigB-1UdSydOsrAYNh-afTcbs9SRReak4Mxmn-ow-tZZQ0kBBw5Jmfvq2Y4hdfqFtbw1UfVL4GgjPW9c-vizN9pSDb-gXc9BVMP9FGINd4S6CC3TiAEjFXKfnacrAjlN4ewcBoq91wwDRrWUKIlSu3wPaINdwOEwsIq1yQNYFg4oJ1D2wPyGiVN7rE0p91qLHadGXVKCb8vevRbhFK8ob0_wijXN1a231siM6ml9eDSHkeb-5ub166QbaQusiUaGeYOEReMnp8uwQO9VtUdZOVBnUkSkmkv8IgIJGwrRKLTwv4tE6ugtSQN9VHklUx6tSEkso3zc1g2GU_FuOiedwl-efwrOnyZzIvvn_PIgr1D2L6djR_W4QLTEq9SqQvnUGAt7uK8PkF7KhlpguOARwxrGcmvxjMKBAs4jI-5xTSIw-6VBTgapDUoyVD69hLNVupoBbSDUO5mL8TJUM3x-WCSbmI08qmofZ2uLaeKnA4skzYsDjetO9Q-P4UT_KO9a011J1EX-WizcWJuUGCV1rlOJx_Uc4nUCrAaWwkYSbQEdUxZrrfeBr1JLU1QnJ83iUe6J5vzzmYKXexT13spC8TJKdcfHab1EoKhLPqgERLpfkM23j-lPjsbatFYH3Ca4x9O1Bt0pMSBaczMXo1_D9xntz4UsAQ_ex97ungMNVchULUOUL-cDOfmOUNJBCr8vwDlfalw6K23Lx-2JjQ9ShkuSDziUSZ-catSpiPaT_kZVuf9496WR2_0DNBjqg87usdIfKEoDnIrwVPXVqc5adlFU9dzApoYl2N3Sacgp0KKLyLs8iobWu3jUJqdZWVYTJSJcTssYLob4kHWmwcDfFfnuVAyfRr5wdSWJ7MF7-wTXd96n0YToWBdkGQwTGwW5yddTkG-lUkSZiHvXsbR9qx__m-YgS4foOp5H7pxlvExW0ojgKs0E6jRPzHz9-AY4_fwiAQQ3lkV3JduClUY011AJw_KxaZdh5uXRbyBiNLVt6lGSa8Wyg4rxyet8SBbko7_DQeSmkyfV0_CcAqcfbHL81gclGu9lxCK-5WsZIWaVlEOhhE9WWyezfpnbSmfvuiNNeC8T-1JozvvnogNa2kKPQcvD9bwfAslvB38Pn1__-BM) · Fingerprint `a6596e`

**Team**: Jaden Mayoff, Christopher Cardoza · **Total**: 135 / 130

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/states/TitleScreenState.js, src/states/CharacterSelectState.js, src/states/InstructionsState.js, src/states/PlayState.js, src/states/GameOverState.js` | When all states work and every transition can be triggered in-game | Some of the states and in-game transitions work, but some do not |
| Core | Instructions | 5 |  | `src/states/InstructionsState.js` | The title/main screen has/shows an instructions area displaying movement, attack, heavy attack, block controls, and the goal. | When not all the controls and the goal get displayed or when they are incorrect |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. | Branches are used, but most commits are in the last week. |
| Core | Inheritance | 10 |  | `src/entities/Player.js, src/entities/Knight.js, src/entities/KnightTemplar.js, src/entities/Enemy.js` | Player shares movement, health, stamina, blocking, and sprite-flipping with subclasses Knight and KnightTemplar (which override stats and heavy-attack hitboxes and other possible details), and Enemy shares health, lane-tracking, and hurt logic with at least 2 enemy subclasses. | When at least one base class does not have 2 working subclasses with distinct behavior. |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Directional Shield Block and Parry | 10 | Jaden Mayoff | `src/states/player/PlayerBlockState.js, src/entities/Player.js` | Holding L (or Shift) raises the shield facing left or right, blocking frontal hits for 0 damage and pushing the player back without clipping into walls. Then pressing block right as an enemy swings triggers a parry that staggers the attacker, while hits from behind deal full damage. | Holding block negates frontal damage and displays the block animation, but parry stagger and knockback are not implemented. |
| Feature | Light attack and Cooldown Heavy Attack | 10 | Jaden Mayoff | `src/states/player/PlayerAttackState.js, src/states/player/PlayerHeavyAttackState.js` | Pressing J chains Attack 1 into Attack 2 with active melee hitboxes on the player's horizontal lane, and pressing K triggers a cooldown-gated Attack 3 heavy strike (Knight bigger sword swipe vs. KnightTemplar wide overhead cleave) with higher damage and knockback | Light attacks deal damage using a single swing animation, or the heavy attack works without cooldown gating or class-specific hitbox differences. |
| Feature | Soul Upgrade Shop (possible between waves if those are implemented) | 10 | Christopher Cardoza | `src/states/UpgradeShopState.js, src/objects/SoulDrop.js` | Defeated enemies drop Souls that the player collects to spend in an upgrade menu between waves on Max HP, Attack Damage, Heavy Cooldown reduction, or Healing Flask refills (H to heal). | Enemies drop collectible Souls and the counter updates, but the upgrade shop cannot be purchased from yet. |
| Feature | Multi-Phase Arena Boss | 10 | Christopher Cardoza | `src/entities/DemonBoss.js, src/states/boss/` | The boss fights with telegraphed melee combos in Phase 1, and below 50% HP enters Phase 2 with faster movement and different attacks | The boss chases on the player's horizontal lane and uses Phase 1 attacks, but Phase 2 does not trigger at 50% HP. |
| Technique | Entity state machine | 10 |  | `src/states/player/, src/states/enemy/` | Player and enemies switch between discrete states (Idle, Walk, Attack, Hurt, Dead) with separate update() and render() methods matching the entity state diagram. | Player uses a state machine, but enemies use conditional flags instead of state classes. |
| Technique | Collision | 10 |  | `lib/Collision.js, src/entities/` | Wall AABB collision keeps entities in bounds, and directional melee hitboxes register hits within a vertical Y-lane tolerance. | Wall collision works, but attack hitboxes miss or ignore vertical Y-lane tolerance. |
| Technique | Juice | 10 |  | `src/objects/Particle.js, src/states/PlayState.js` | Hits trigger a white sprite flash, directional knockback, hit-spark particles, and camera screen shake on heavy attacks and some boss attacks. (Sprites already do some of this) | Hit flash and knockback work, but particles or screen shake are missing. |
| Technique | Sprites | 5 |  | `src/config/assets.js, src/entities/` | All playable knights, enemies, boss, soul drops, and arena floors/walls render from sprite sheets with zero placeholder rectangles. | Entities use sprites, but drops or arena props still use drawn shapes. |
| Technique | Animations | 5 |  | `lib/Animation.js, src/entities/` | Player and enemies animate smoothly from sprite sheets across at least Idle, Walk, Attack, Hurt, and Death states. | Entities animate in Idle and Walk, but attack or death frames are static. |
| Technique | HUD & fonts | 5 |  | `src/objects/HUD.js` | Player HP bar, Heavy Attack cooldown meter, Soul count, Boss HP bar, etc, display clearly using a cool fantasy title font. | Health and score display, but cooldown or boss bars are missing. |
| Technique | Sound & music | 5 |  | `src/config/assets.js, lib/SoundPool.js` | Looping background music plays during combat alongside SFX for sword swings, heavy slash, shield block/parry, hurt, and UI selection. Also sounds like enemy/boss sounds if possible. | Sound effects play for attacks, but background music or UI sounds are missing. |
| Technique | Enums | 5 |  | `src/enums/` | All game states, entity states, directions, and entity types use enum objects with no magic strings. | Most states use enums, but a few hardcoded strings remain. |

## 🤖 State Diagram

Global State Diagram:
```mermaid
stateDiagram-v2
    [*] --> TitleScreen

    TitleScreen --> Instructions: View Instructions
    Instructions --> TitleScreen: Back

    TitleScreen --> CharacterSelect: Start Game
    CharacterSelect --> TitleScreen: Back
    CharacterSelect --> MainArena: Select Knight

    state MainArena {
        [*] --> Exploration
        Exploration --> WaveCombat: Start next wave
        WaveCombat --> Exploration: Wave defeated
        Exploration --> Shop: Open upgrade shop
        Shop --> Exploration: Exit shop
        Exploration --> BossEntrance: Required waves completed
        BossEntrance --> Exploration: Return to arena
    }

    MainArena --> BossFight: Enter unlocked boss room
    MainArena --> GameOver: Player dies

    state BossFight {
        [*] --> Phase1
        Phase1 --> Phase2: Boss HP below 50%
        Phase2 --> [*]: Boss defeated
    }

    BossFight --> GameOver: Player dies
    BossFight --> Victory: Boss defeated

    Victory --> TitleScreen: Return to menu
    GameOver --> TitleScreen: Return to menu
    GameOver --> CharacterSelect: Retry
```

Player Entity State Machine:
```mermaid
stateDiagram-v2
    [*] --> Idle

    Idle --> Walk: Movement input
    Walk --> Idle: Stop moving

    Idle --> Attack1: Press J
    Walk --> Attack1: Press J
    Attack1 --> Attack2: Press J to chain
    Attack1 --> Idle: Animation ends
    Attack2 --> Idle: Animation ends

    Idle --> HeavyAttack: Press K, cooldown ready
    Walk --> HeavyAttack: Press K, cooldown ready
    HeavyAttack --> Idle: Animation ends

    Idle --> Block: Hold L or Shift
    Walk --> Block: Hold L or Shift
    Block --> Idle: Release block

    Idle --> Hurt: Take damage
    Walk --> Hurt: Take damage
    Attack1 --> Hurt: Attack interrupted
    Attack2 --> Hurt: Attack interrupted
    HeavyAttack --> Hurt: Attack interrupted
    Block --> Hurt: Hit from behind

    Hurt --> Idle: Recovery complete
    Hurt --> Dead: HP reaches 0
    Dead --> [*]
```

Enemy Entity State Machine:
```mermaid
stateDiagram-v2
    [*] --> Idle

    Idle --> Walk: Player detected
    Walk --> Idle: Player out of range

    Walk --> Attack: Player within attack range
    Idle --> Attack: Player within attack range
    Attack --> Walk: Attack finishes

    Idle --> Hurt: Takes damage
    Walk --> Hurt: Takes damage
    Attack --> Hurt: Attack interrupted
    Hurt --> Idle: Recovery complete

    Idle --> Dead: HP reaches 0
    Walk --> Dead: HP reaches 0
    Attack --> Dead: HP reaches 0
    Hurt --> Dead: HP reaches 0

    Dead --> [*]
```



## 🗺️ Types Table

| Thing with types | Base class | Subclasses | What the base class shares |
| --- | --- | --- | --- |
| Playable character | `Player` | `Knight`, `KnightTemplar` | Movement, health, stamina, blocking, sprite-flipping, attack logic, and damage handling. Subclasses override stats and heavy-attack hitboxes. |
| Enemy | `Enemy` | At least 2 enemy subclasses (names TBD) | Health, lane-tracking, movement, hurt logic, damage handling, and shared enemy state behaviour. |
| Boss | `Enemy` (if inherited) | `DemonBoss` | Common enemy behaviour, with additional phase transitions, telegraphed attacks, and boss-specific stats. |

## 🧵 Wireframes

> [!note]
> These are screenshots because Breakout already exists. **Yours won't look like this**: your game doesn't exist yet, so a rough sketch on paper or in [Excalidraw](https://excalidraw.com/) is exactly what I expect. Boxes and labels are fine.

![Title screen](./docs/wireframes/title.png)

The title screen spells the name out in bricks, so the player sees the game's main object before they start. `w` and `s` move between the options, and `Enter` picks one.

![Gameplay](./docs/wireframes/play.png)

The level and score sit in the top corners, with the hearts next to the score, so the middle of the screen stays clear for the ball and the falling power-ups.

## 🎨 Assets

### 🖼️ Images

- The sprite sheets come from [Tiny RPG Character Asset Pack 01](https://zerie.itch.io/tiny-rpg-character-asset-pack) 
and [Tiny RPG Character Asset Pack 02](https://zerie.itch.io/tiny-rpg-character-asset-pack-02) by Zerie.

### ✏️ Fonts

- [MedievalSharp](https://fonts.google.com/specimen/MedievalSharp?preview.script=Latn) by Wojciech Kalinowski for all the text.

### 🔊 Sounds

- The sound effects and music come from [Dark Fantasy Souls-like](https://mauriciopazp.itch.io/dark-fantasy-soulslike-sfx-pack) by Mauricio Paz.

## 📦 Code Packages

None. Everything outside `lib/` is our own code.

---

## 🎬 Final Submission

> [!note]
> For the final, fill in the **Final evidence** tab of the Contract Builder (video timestamp, code link, and self-assessment for each row), then replace your contract section with the updated Markdown.

Video shared with Vik in Teams on _date_. Our itch.io page is _link_.

## 🧪 Playtest

> [!note]
> Fill this in with your contract amendment by December 11.

What our playtesters told us:

-

What we're changing because of it:

-
