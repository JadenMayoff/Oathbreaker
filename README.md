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

_Breakout_ is an arcade game. The player moves a paddle along the bottom of the screen with `a` and `d` and bounces a ball into a wall of bricks, pressing `Enter` to serve. Breaking bricks earns points and sometimes drops a power-up to catch. The player wins a level by breaking every brick and loses a heart each time the ball falls past the paddle. The best scores are saved.

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVltbxs3Ev4rgwUOZwNrO8nhvvibY7fnpAlqQAl6h0M_zJKzu4y45ILDlaoU_e_FkNy1JDtNlXxKLPFl-Mwzz7zo92pDgY131fXLuoomWqquq6quBhoaClxd_796i5ocvMedb9uqrm77YDj6sacAtxi0_4zVr3W1MZp83hv8Vjb-XplIQ3VddTxUdeVwKGf7raNQXV-8rKvRGxe5un5RV9uegizgoK44YiS--iD2rFQgciv55PIT17D3_W2PAVWksCJLKj675o3jGCYVjXf87IIHi7tnv_gPDvTzhsL8ZVVX2jv6pSdXXVfyD6C1kFfD1oc1oNNAGwo7iAEdG7kVFDpoCGIwXUeBNBh30QkYdTViiAZtdV2t_EDgW4g9zSfKYWXp3nH5phqaKQLLJu3B-ViJ9wbiiMOYUVZeF7yZbCv_-6NeXGIcf5tLnoPzEJgPPUEi0tWAxgEn90GPfMW938qzwOwdAhgIQRseLe6M62DwGxrIxRowRlTrGnrCzW75q7FerUF5F4O3XCeYBLXOo708wDS5yPmY3CRL5k0He6CjON9PGnyAreyLPe3ENjBO-RBInQpxZ-IJEB9i-LMjaAI61cNIAVrCOAWCgUKX-BM9CLg1bE3sQflhMJHBO8AIlpAjvHwB2rQtBXIRNO74EJrX6XBK6MPEpDOhBs9xOS4_PuFk5cgt0fryZJ71J_KMXDTRlLiksATl8vlPznR9_NLnH2gYLT6z7QdHw-4JWfMlwD0G4j3q9YQ29rWE4mAcFtYZ12W-8RhMpIvWmnEUziY38NQoi8zEkG1JSw_MgrNtb1QPfkMhGJ1DPdMxkfwikxx6Exv_W9EAH0VqR89sGkugKaKxfJ4tSc-a7Z-ttujoIgbcs7ifQgTrO6OysQtRXgHlIxbrnwmiZbUXYiITpLWgPXGKsB43BK-SNAkee1Ck27ThaJyK0FCPG-PDqTyKu_Gbg0kE6bYntc7S2Vq_hTEb5zO9W-PQFt7XRcDbySWBSujl1_bIgPB2dedV5kMRn91ImlrOXtDQ7GDwgSD26BJgrbEE1mxSOAkpO-sbtHypL-MR2l-2dU_xZ9NYxGrGOXnA-X3zTgW5yMwj0HdGdM94QWfVG7IaXif1lWc_YAi7R1e8-FrmSPoaSlinYw6z7tPAP3TjvbdauPUOznwQc9p4DgGNPD5lzWxgi0pWWWqjwBMk-h7DF9rgXUQrEcbQ-gAvQOOAHaU3jRP3skrOy_ZCI_EoJPZTBDUHfJLgLVrLl_BBImQMxCzf5PQUcvynbFfia2tcx3MVIEQaBUBhSRQZyJ_KxVkDKNSw7YU52dTgB4ke4zRoQgvtZG0x_ZBCM07ZEEddKibmd-89tuS8fGlT_GoGFIdntmULi3Fpz9p5tU6QSHaQyDfDaJNokv5uvr3LqGUNlOtuvbfabx3cpxLgJn3zrZzLu58t9Q7WpbsOFx8ljdnXb0H1aBwXw-Bl5kX561VRWhUl9AeyRI_CXpQnX_xPht4H8zm7SNQ7K8tCqp_2eaMKKBfiWT3f9q9SJnEMZk1wVlJQk7YBb33QwsGRYMOXR1lpK6lIclJPKGJHuKHzbH1vOsk-e7RZKHDAun3XcWZo2TOlFyDIP5ZyHOwTzYeExH6Rl7SPH6NuZkGHUTbPqnfBIynTGlVgXSoelZPYd3Fx5ScLH8cuoCZY9X6EsyUFNxS3UtRucUMMRqp2z5QLpsdwOH8k6lfL6nKR3HNIUN98IhX5Ssy5C358QsY7EtNJJ5kxxKCDH0GWc9aWPS1T3kqfxBA98EipvxCFmsozB3LT0eO8dH6_wf1DPRPtLrm1LiG5RGggnSv65NF7Qiuu-tEiryFQa6xlOLuXm6VKOT_UrB_2bS9WJqTzO-ZyXfnJRQowjVpQyyIlX8wPYPGTQifC1BCMU1A9MuksnzuK302L95ON5uJBToWbQA7htWf-O55e8tsdDd7JrmMVajzz1dPaRT6GVuKrVFORLHUBx550kRXlh8azeDNb9jLrR0NSP_z7xT_g_gGEk4HLgqJNLbLgOde9JS3MbUOJ5icFSjIoAftVHUsnTrKwGDYfmn03G7PUkUXmpODMZp_qMPrWWUNJAQcOSZn76tmOIXX6hbW8NVH1S-BoIz1vXPr4szfaUg2_oF3PQVTD_RRiDXeEuggt04gBIxVyn52nKwI5TeHsHAaKvdcMA0a1lCiJUrt8D2iDXcDhMLCKtckDWBYOKCdQ9sD8holTe6xNKfdaix2nRl1Sgm_L3r0W4RSvKG9P8Io1zdWtt9bIYOppfXg0h5Hm_ubm9eukG2kLrIlGhnmDhEXjJ6fLsEDvVbVHWTlQZ1JEpJpL_CICCRsK0Si08L-LROroLUkDfVR5JVMerUhJLKN83NYNhlPxbjonncJfnn8Kzp8mcyL75_zyIK9Q9i-nY0f1uEC0xKvUqkL51BgLe7ivD5BeyoZaYLjgEcMaxnJr8YzCgQLOIyPucU0iMPulQU4GqQ1KMlQ-vYSzVbqaAW0g1DuZi_EyVDN8flgkm5iNPKpqH2dri2nipwOLJM2LA43rTvUPj-FE_yjvWtNdSdRF_los3FiblBglda5Ticf1HOJ1AqwGlsJGEm0BHVMWa633ga9SS1NUJyfN4lHuieb885mCl3sU9d7KQvEySnXHx2m9RKCoSz6oBES6X5DNt4_pT47G2rRWB9wmuMfTtQbdKTEgWnMzF6Nfw_cZ7c-FLAEP3sfe7p4DDVXIVC1DlC_nAzn5jlDSQQq_L8A5X2pcOitty8ftiY0PUoZLkg84lEmfnGrUqYj2k_5GVbn_ePelkdv9AzQY6oPO7rHSHyhKA5yK8FT11anOWnZRVPXcwKaGJdjd0mnIKdCii8i7PIqG1rt41CanWVlWEyUiXE7LGC6G-JB1psHA3xX57lQMn0a-cHUliezBe_sE13fep9GE6FgXZBkMExsFucnXU5BvpVJEmYh717G0fasf_5vmIEuH6DqeR-6cZbxMVtKI4CrNBOo0T8x8_fgGOP38IgEEN5ZFdyXbgpVGNNdQCcPysWmXYebl0W8gYjS1bepRkmvFsoOK8cnrfEgW5KO_w0HkppMn1dPwnAKnH2xy_NYHJRrvZcQivuVrGSFmlZRDoYRPVlsns36Z20pn77ojTXgvE_tSaM7756IDWtpCj0HLw_W8HwLJbwd_D59f__gT) · Fingerprint `a6596e`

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

- The sprite sheet, hearts, and arrows come from [CS50's Breakout](https://github.com/games50/breakout) by Colton Ogden.

### ✏️ Fonts

- [Joystix](https://www.dafont.com/joystix.font) by Typodermic Fonts for all the text.

### 🔊 Sounds

- The sound effects and music come from [CS50's Breakout](https://github.com/games50/breakout) by Colton Ogden.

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
