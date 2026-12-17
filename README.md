# Final Project

- [x] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [x] Replace the sample proposal below with the one for your game idea.
- [x] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [x] Place any assets in `assets/` and add them to `src/assets.js`.
- [x] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [x] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [x] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [x] Push the `slice` tag before class on December 8.
- [x] Amend your contract and add the Playtest section by December 11.
- [x] Record your video in Teams and share it with Vik, fill in the Final evidence tab of the Contract Builder, download the itch.io build (see below), and upload to the game jam by December 17.
- [x] Good luck, you got this!

## 🕹️ itch.io Build

Every push to `main` runs the **Build for itch.io** workflow, which bundles and minifies your game. To get the build:

1. Open the **Actions** tab of your repo on GitHub and click the latest **Build for itch.io** run.
2. Under **Artifacts**, download **itch-build**. It's a zip with `index.html` at its root.
3. On your itch.io game page, set **Kind of project** to **HTML** and upload the zip.

Using Matter.js? Uncomment its `<script>` tag in `index.html` and the build will include it.

---

## ✒️ Pitch

_Oathbreaker_ is a 2.5D top-down Souls like game. The player can chose between a default Knight and a Knight Templar as their playable character. They can move up, left, down, right using `W`, `A`, `S`, and `D`, and fight waves of enemies along the same horizontal lane (left and right combat only)
using `J` for the light attack combos and `K` for a cooldown heavy attack, then `L` or `Shift` to block with a shield if held down, or parry if timed right when the enemy attacks. Defeating enemies drop souls which can be used between waves to buy stat upgrades (damage, max health, etc) along with healing flasks which can be used by pressing `H`. The player eventually unlocks the boss room by surviving waves, the player wins by defeating the multi-phase Boss, and losses at any point if their health reaches zero.

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVv_btzIkX6VwgTBSgBFafwjuzcHBJAt78reNVa3sm8THPJHD1kctqfZzXQ3ZzwbBMg75EnyCvco9ySHqmpyyNHIkpx_bEsku6vr51dfl_8226AP2tnZYp7Noo4GZ4vZzyrWS49qjX6WzRpslujDbPE_s3eqRAvv1c5V1Sybva69DtG1NXp4rXzpflOzv2Qz77b09t9mOmIzW8xWoZllM6saWnuWzdzWop8tzubZrHXaxjBbXGSzbY2eXgi-OA9RRQznH0ie28Ij2lv6Tf4pZDB6_rpWXhUR_S0aLOLRd97aEH1XRO1sOPrCjVG7ow9-UA3-vEHfP5xls9JZ_LVGO1vM6C9QxoC8DVvn16BsCbhBv4PolQ2adoVCWVgiRK9XK_RYgrZnK1JGNmuVj1qZ2WJ26xoEV0GssV-RFkuvjpaTnTJYdhECfVQ6sC7OsllAU80Wswbph229my1mH3SDIaqmXcDFxeLiIodLY8Z7PElqIFFyYKvA2R9hrFr6eamKdbZ_PFgHxDz7V449ITNk_Cf9RLoHUj44CyWqWGcsZv_8v3URnd-BqmgVOtDShZDD99418rHboM8ALT33GDtvA0THr7Kb83K_0COvMUBFH9LDYpAtiGyB_S-HDzXCVm0wZMCxwQvQrlDpVR2hrVUgq3kEbYMuEQbPEtk3SWYdYOJasNWxBh3SmfKxD84oKJMNJXgKV3IY_T0b4kvb8HXxdSw2pl7-oVfXeaO0TbqAWoXzULst-Sgddu8FyqOCUofWqJ22K2jcBhu0MQMVI9u-RrXZDT8tjSvWUDgbvTNB9ERWWDll8kmAcLxZFznm2FDpo8k3sMLY748lOA9b-i7WuEuWKZz3WDwqXl78IZ_6uLMj_2nQduBapFND7bbkXbRtUlIGOoLRIYYUW0leOPn18vYKKudZORm8438b9iFRC5wUrlm60wx-5GdTlf10HmpdRX7C6svgml4xUBkV1hm8geA6A6H22iLZqe3jIKx1K86bAYZCtUhCG1QbBHqPndzulbmtdUGeSW-Fzm_0BvlhCoPQoi15s5BBFxBa5Q_89x4Pe9inVzo-waenTvuzRVh6ZYsaWvRQoYqdJ4P5Feex6IC8OZPAK1zT6MjGVZGUESLML6DUVYUebYRS7cLUF1_x4inYu4ClpOPGhTgsJ97G6jK05BZxne-9rl_smOfNFxcvcnjDXtMLX6sALOXW9meLtYqwVeHOwSDW3nWrGhS0nTHg8a8dhpjDye_m__ePf_5uPl_Ad2dbtRuFJ_vf-djTQga35Ee37EDsaeds4Aw-dbrADArVoFcZFRFTQqParPcMio1wfv3xKiP3sCXlTBfCaQ7vST46zEjt3x0oO-M4_2uno7jb_IKPoKkKqQCu8xCKGsvOIJ8_OGhVscYyf2S6rJ-YLtFGHXXCCugHoDD8_kdL6rvv9x-waY068tkbi83uTs6VTSDUymMYmYhinOognU5blWyi7UrSZmi9jnhWGd22lHrZuUO3LIwKVJhEFn51IhacSJhTwfRUtih0JauyO5ylpFTruHSfEy5xkTBf60LQS4NQYlTahFORhI_Vy99LbZTFs-jVSOK68xGMW-lChB3C7xmgLDFIf6QWDG87CncVEPhdKB0GdqCa0tozhjikj5EqeLdSh6htEWGJtdpo5_OHa8J88Xyew1cYiAOH_3VgJtFEqRq1SkDgPjvl8EYVe4vS8ehYfVJgq2VDBYny0TchVQ8dIBi3RS_lUhmD_jRP9VfT7smLtrRoq2NR518wZDAuQoiIXs7QZwwyaVooKgKOcqYfPKoYts6Xt2s0GJ3N4NI3zmP5sy8y-MWFiF62O3k2h1JFdVZ6vUHLKYX9QWPvYFfYOPvKhZClEqXKMgwAjGBzUkrSBhejfBp7j0oVcdd-dRUi6PS6xmItKLsybgut-F_CEZW2yqREmCWUUHWWqyUfozc0IYx3t1eu6As-23DXYolVEPuUsKR07iljKssxUWmDYKhmE3LzxfnKuKUyIS_zeBBQ98s6ajR60QLBqj6UOMisG4v3iDh6tpi_EET9FA3FULAyrAP03nmx9StNwk1-3xdP0R-9NKj1IWVSNb9HlSe3rfLr27gzmMFtrdZ44zFg5Dppy9cdZvABP8f0xiX73hVW2nJHlQHGIj_9okUe9siEB_ZeeaUJzmpHirqtNZoSXnFQc7tEaWfvtxcPNQQMm30qc7zMtDO-WwinPn_tTEn54yc4cZ7EqeIpeKXJpNx1ioCVKugtg1UkX_KU5fbZknoxG5WhihMY5l70CZLO1HahprdoPZGXu0pONK6LUPQFkPHQVhkTEq5tPYZATyTrecmz3MSkekPJL_Q9LzkK521BWimhyUEksVCHua3JN0RU6iGXWGvK6AzICX2J6NN46_UkglhccTPen3t02NTKyKbLZFfdKHEoCk2RsM-29M3aumLNKiEMSpVQN63hGiUQ6YHgfM5Ewd6UvSWPGDIB3GTPsndF7sP3JizdYMEMCgLJQ4XsDcrLrKXyCUdAvBKbkUEuG_Fmaj8yuLZwkT-DQNTJYMZai1o0hgUvnKzbG5Bcap6_hNQ6qjWSjB0DGTEWXN-xp5tYE37prCVRyONc1R8ICtVxDYJVp3wpvdakIXp6hE04KT6J4MZbOQ6WT-qr7uSPn8aNJ-njtXOmpOJ5zcBB0tjX5hD5-ii9NnmP95q-fACKe9u_I4ZG25AEg7nEefrpWUKSRaQs26BB3APXVFRkY0JGzuvfxE8J1CRv7Df6cZwHiqSUM4rUst_teQJXIXq9RjhJ0G3JnwHjHcopLcIm5Aeoe0tQmzB3jYoqPTXhpyJ9rVeErkdpYAjpSRYZmy5IxknfdHwCBfSXwQTqRonDCWc2bve4BId9Fu29YKUi-3kq-WehxUJXukhqHVq3QkD6g4X_-X_k8E60TASNLVAQe2_ObPQ0bnWB1AgWa7MDZkJM-WX7ZxMHqDxRgVttSyKrOI1Tckho8o5DkBfk8CNIylVJP4OxxfbL3cgfiDbZ2n6h649X0GBEL9hGDD6G4AqMo8LX2RW3JEaF-j_50w8DXufXBKtnCagf-omckSFKn49eOXIcVBs6F52xVr4cFwQpklXnqXO7PyX9GwErLxfOVnp1nrzyq9MSUw8f25VXJTIFASdDt7nEuMXUGQTQRJq7gMK47Cvd6T5nPUiEpo1on-lp3PITFjGckzhX3rV38tIVkuhYDj5VetcycZL8bQRTCmeIURY6jbkzTTgfunRMZhSnh3N02_IZrm96PAlXqY5Kdh6StcdSaDYO7mtUhhzse2IEwWOljQlwck07Ux93OoUjb8ayJylZ03KOnmAtXMc0YteWpDXBH_SgPwBxiHRxQJhjidB2vqCerJRKusP4KPTx_FkOx9UqGQwT53hHv1tl1oFjhc6ZzpHDq7FGiR5NXyV2i1jSgcflEwQ0rL0na54UNVH9VOecFISWpSin4o8llB310NTkLFWcBOZTvPLuAznZVwfg-85EfXZD9oNLj1YBNdyPiakBwgxt-mEmIS7w_G63vL9MSRRNRIMrr9oay1TLmRgPFDci2VyUvkTqHV9e_B6ub4TrDumFBAgqRQTDwNUkbN2TjilZ3WmJWaBCaIUHwAOvyNgvCbbnRChKemEGciphC_JFEfsRofFiMf82h8vhyis5NP3ze0OF7gdnsEnXUUtcaUugOYnDso0V2nbMYedwyU3YXoVC9ADXybEmF_QribGkTjozUy9vfNcOrIXI8qrzYdCsuH7ReVY3EzX767O0H6XvoZr2l25P8Cd6cAdBPuz4-LWX06kcHoHnR-lcvmRNySxsiV8bUn2p6bhxuJQ9eVsSgfCrMus--WRwzczaFaoyocSArfJ0fSjp-OSUt_BoS_Qnp4RDalcGaFQshn6ZVbmTfaDUauVVMy0FSdrUxciLjaIVUDy5PwPd9xTOljpxD5VRq8CXgYRTpCWKCCP-9gHvfsmJ_8M-nYuWMAx6OqqWPQ7JhPjoVSVEoSJNTSSBN6MT3K_pob0arbS_n2THZdc_dLvE0u63nFzdcESdi8XOxVbHsNgRpzqaQB9278KZJ7i30cvz184YTSMhd3vSgwkIuom9vHz1ikstfwJrxDZA_wHl6WW6_5GMu-eqDnozjyvNOYUZg9TaK9igj7pQBv58xlk2OoN0-3XAp7Aoeym4lRF3Pby8aHRg_lKvLMHnL67_oMO-vCDgXdJJefMyIfMElnzcKV9-QxdURpdnBRpDt2SsCglh-n0AQ81jHLBBDu_7MhUiqfNP9NDCn-kyjTobYj4D76a4nUj0yOXhPY1HKU1LZcuwAI_kme1nsgpTTRn877_4jQ_9qQd9mF0GEQNhrTSdQIYeXAPUinowwVFR-RVSm1MhRongEpfdCjYat3DyX6cgswKxxiaH4y7WqPa8uN_xLunQj83onzr9xIzew6YbcqjCfHFE6IDwJG8dajmRgZTG-YqHr-PrbOL0Qx-fkZnOAhHK0KZdU5DIrWo_ahGIZ6aKOLmalRsW4r0lEfVV9uSWtw6gjEdV7oi2CsNkkQ6nUxZSRxHygDbcDxgNolHITCQi56JY0nb1iFD5w2J-kScAXfYuLFuLykgAGt1gIajJZjaKrqiHwZxax8TLhdbTmMWh8gLx7iVf-bsuFnTsE-eVXQk9mxFSTxdUdHNlhEYMGaycKXvCsEfpo7OGvfplnfRqNib5wv5KM4NQKCNMQc96BpewDsvPGpQGPecKptO9VVqZKos0I14ICyJD83F7zTfwd2D_26ZVReRrijsY6e6Y29dFV2j9E6OrZwRCwBgeKio0n0ZFUFH7KYRwyHrQIVMEmcy3UEeYtK64P6mMcz6cczZMOEi8J8VjqBH7zuI39DytU2DtTMkjYkVURJaFw9Y4lTJCC7JQqiy8P8WF7N7yjyFqY_jd0iumh1T7KPTz7eLZRWJxhlNTURtO3qOO6en3VSMbt-lSeaTY8ADIXhl81xtGEwNJL-z3HtOdwT26YeqcBxKTy4lTHpg2qemxHqXsU_I11Y_Lnsl8yJuOYO_EIUBonIu12R1zEVV4SatpwuB-lHgAMu9znn5TLSCWP5PlRhjFeZl0FNZS6jetqotH-c-L-QQ974c65fajF2Fy3Oh1G4ZxoYlq2dSPOHgGrelCunOsErGcXHgCl78Z1an3NB_EsGDP6aTbn9Yj4YaQw3FLP6b7etjn6q78Soxw_fHqvomd6xtYKp9NLk72TDETw2mmipm0jHuH4SuMRdbf9zHP681uIPJpFaiUjSrs0vxh5Ww8uFVMjTSFdsHksKwmXjYIQs0-bbxUPjyxjn-3uHgpXkZUt8C61L635Eknw7gb3Zq3neE2MsIcrm9odmM6UTRVTaLzeFCXKzJPbjKMSTmPL_KZ0WT9pVSuC2dTJuRRkcRSpsowoRiWyo8A-piNSIPR-DkmoqRGeI-lxo0yt7Xy7aB8Vjt7XaeTM2T9j4xAHgCPj6iw9qm-ebfCUuzwVMKNc-aOv_7kHF-tEspaeXoNmi7oIl18TBhJ6TF4nvn2-z9xhA8XW3YV-oHeIGA33QtPpgX3M0Ef36ahar4jvjTBpfFAaYEkftlg6de6GmbM8oNxeRIaq4r5dA4ZkmzCud05nfMsgSz9VMd_-W0Ovd7GykpX4DzxKE3ulM-9R1IzDHkl_SVtVgYTHh8jzjSpkhQ6gp1Zn-55lk7J4AElZUn66QeOnlYX667N-ilhZrp7hp6nMLDqgjJiKb6KILZUfMs3EvXSbZDdajUYSfUK7rkPPjFtRxSSV7Z0DWyU11JXyKWofV3V0ez6x2ng7AiYSL4tew2_VV2p3aMpPts9eeCza44hU4Y-EtfZhEwLoz4vgdL0mCaLBD3Soj1ukjRkaV6Xxh-pENvVAXp4nyYl4uj7ntWACrfcQdBxy_578Ejzvw_78_xi8fx5Lv9Rope_nWKl4wejZsRj6Ax5JadbmbrLEq7cz_tSnhw0Qct5nvGDt1cSewJuRxpJI1F8yvxTyEH-c0RRUwcnXsauAca5ddeKTohTyO5X5n2-8Ze__z8) · Fingerprint `a6596e`

**Team**: Jaden Mayoff, Christopher Cardoza · **Total**: 135 / 130

| Type      | Item                                                                | Pts | Owner               | Where                                                                                                                                                       | Done when                                                                                                                                                                                                                                                                                   | Partial                                                                                                                                           |
| --------- | ------------------------------------------------------------------- | --- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Core      | Global state machine                                                | 10  |                     | `src/states/TitleScreenState.js, src/states/CharacterSelectState.js, src/states/InstructionsState.js, src/states/PlayState.js, src/states/GameOverState.js` | When all states work and every transition can be triggered in-game                                                                                                                                                                                                                          | Some of the states and in-game transitions work, but some do not                                                                                  |
| Core      | Instructions                                                        | 5   |                     | `src/states/InstructionsState.js`                                                                                                                           | The title/main screen has/shows an instructions area displaying movement, attack, heavy attack, block controls, and the goal.                                                                                                                                                               | When not all the controls and the goal get displayed or when they are incorrect                                                                   |
| Core      | Git usage                                                           | 5   |                     |                                                                                                                                                             | One branch per feature merged into main, with commits on at least 10 different days.                                                                                                                                                                                                        | Branches are used, but most commits are in the last week.                                                                                         |
| Core      | Inheritance                                                         | 10  |                     | `src/entities/Player.js, src/entities/Knight.js, src/entities/KnightTemplar.js, src/entities/Enemy.js`                                                      | Player shares movement, health, stamina, blocking, and sprite-flipping with subclasses Knight and KnightTemplar (which override stats and heavy-attack hitboxes and other possible details), and Enemy shares health, lane-tracking, and hurt logic with at least 2 enemy subclasses.       | When at least one base class does not have 2 working subclasses with distinct behavior.                                                           |
| Core      | Types & JSDoc                                                       | 10  |                     |                                                                                                                                                             | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts.                                                                                                                             | The Checks workflow passes, but some functions or classes have no JSDoc block.                                                                    |
| Feature   | Directional Shield Block and Parry                                  | 10  | Jaden Mayoff        | `src/states/player/PlayerBlockState.js, src/entities/Player.js`                                                                                             | Holding L (or Shift) raises the shield facing left or right, blocking frontal hits for 0 damage and pushing the player back without clipping into walls. Then pressing block right as an enemy swings triggers a parry that staggers the attacker, while hits from behind deal full damage. | Holding block negates frontal damage and displays the block animation, but parry stagger and knockback are not implemented.                       |
| Feature   | Light attack and Cooldown Heavy Attack                              | 10  | Jaden Mayoff        | `src/states/player/PlayerAttackState.js, src/states/player/PlayerHeavyAttackState.js`                                                                       | Pressing J chains Attack 1 into Attack 2 with active melee hitboxes on the player's horizontal lane, and pressing K triggers a cooldown-gated Attack 3 heavy strike (Knight bigger sword swipe vs. KnightTemplar wide overhead cleave) with higher damage and knockback                     | Light attacks deal damage using a single swing animation, or the heavy attack works without cooldown gating or class-specific hitbox differences. |
| Feature   | Soul Upgrade Shop (possible between waves if those are implemented) | 10  | Christopher Cardoza | `src/states/UpgradeShopState.js, src/objects/SoulDrop.js`                                                                                                   | Defeated enemies drop Souls that the player collects to spend in an upgrade menu between waves on Max HP, Attack Damage, Heavy Cooldown reduction, or Healing Flask refills (H to heal).                                                                                                    | Enemies drop collectible Souls and the counter updates, but the upgrade shop cannot be purchased from yet.                                        |
| Feature   | Multi-Phase Arena Boss                                              | 10  | Christopher Cardoza | `src/entities/DemonBoss.js, src/states/boss/`                                                                                                               | The boss fights with telegraphed melee combos in Phase 1, and below 50% HP enters Phase 2 with faster movement and different attacks                                                                                                                                                        | The boss chases on the player's horizontal lane and uses Phase 1 attacks, but Phase 2 does not trigger at 50% HP.                                 |
| Technique | Entity state machine                                                | 10  |                     | `src/states/player/, src/states/enemy/`                                                                                                                     | Player and enemies switch between discrete states (Idle, Walk, Attack, Hurt, Dead) with separate update() and render() methods matching the entity state diagram.                                                                                                                           | Player uses a state machine, but enemies use conditional flags instead of state classes.                                                          |
| Technique | Collision                                                           | 10  |                     | `lib/Collision.js, src/entities/`                                                                                                                           | Wall AABB collision keeps entities in bounds, and directional melee hitboxes register hits within a vertical Y-lane tolerance.                                                                                                                                                              | Wall collision works, but attack hitboxes miss or ignore vertical Y-lane tolerance.                                                               |
| Technique | Juice                                                               | 10  |                     | `src/objects/Particle.js, src/states/PlayState.js`                                                                                                          | Hits trigger a white sprite flash, directional knockback, hit-spark particles, and camera screen shake on heavy attacks and some boss attacks. (Sprites already do some of this)                                                                                                            | Hit flash and knockback work, but particles or screen shake are missing.                                                                          |
| Technique | Sprites                                                             | 5   |                     | `src/config/assets.js, src/entities/`                                                                                                                       | All playable knights, enemies, boss, soul drops, and arena floors/walls render from sprite sheets with zero placeholder rectangles.                                                                                                                                                         | Entities use sprites, but drops or arena props still use drawn shapes.                                                                            |
| Technique | Animations                                                          | 5   |                     | `lib/Animation.js, src/entities/`                                                                                                                           | Player and enemies animate smoothly from sprite sheets across at least Idle, Walk, Attack, Hurt, and Death states.                                                                                                                                                                          | Entities animate in Idle and Walk, but attack or death frames are static.                                                                         |
| Technique | HUD & fonts                                                         | 5   |                     | `src/objects/HUD.js`                                                                                                                                        | Player HP bar, Heavy Attack cooldown meter, Soul count, Boss HP bar, etc, display clearly using a cool fantasy title font.                                                                                                                                                                  | Health and score display, but cooldown or boss bars are missing.                                                                                  |
| Technique | Sound & music                                                       | 5   |                     | `src/config/assets.js, lib/SoundPool.js`                                                                                                                    | Looping background music plays during combat alongside SFX for sword swings, heavy slash, shield block/parry, hurt, and UI selection. Also sounds like enemy/boss sounds if possible.                                                                                                       | Sound effects play for attacks, but background music or UI sounds are missing.                                                                    |
| Technique | Enums                                                               | 5   |                     | `src/enums/`                                                                                                                                                | All game states, entity states, directions, and entity types use enum objects with no magic strings.                                                                                                                                                                                        | Most states use enums, but a few hardcoded strings remain.                                                                                        |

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

    Attack --> Staggered: Attack parried
    Staggered --> Idle: Stagger ends

    Idle --> Hurt: Takes damage
    Walk --> Hurt: Takes damage
    Attack --> Hurt: Attack interrupted
    Hurt --> Idle: Recovery complete

    Idle --> Dead: HP reaches 0
    Walk --> Dead: HP reaches 0
    Attack --> Dead: HP reaches 0
    Hurt --> Dead: HP reaches 0
    Staggered --> Dead: HP reaches 0

    Dead --> [*]
```

## 🗺️ Types Table

| Thing with types   | Base class | Subclasses                                        | What the base class shares                                                                                                                                               |
| ------------------ | ---------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Playable character | `Player`   | `Knight`, `KnightTemplar`                         | Movement, health, stamina, blocking, parrying, sprite-flipping, attack logic, and damage handling. Subclasses set their own stats, attack sets, and block images.        |
| Enemy              | `Enemy`    | `GreatswordSkeleton`, `ArmoredOrc`, `RosterEnemy` | Health, lane-slot steering, attacks, hurt and stagger logic, souls dropped, and shared enemy state behaviour. `RosterEnemy` builds the 21 wave enemies from config data. |
| Boss               | `Enemy`    | `DemonBoss`                                       | Common enemy behaviour, with additional phase transitions, telegraphed attacks, and boss-specific stats.                                                                 |

## 🧵 Wireframes

> [!note]
> These are Generated mockups for our vision

![Golem Boss](./docs/wireframes/Golem_Fight.png)

The user is in a boss battle with our Golem sprite.

![Wave 2](./docs/wireframes/Wave2.png)

The User is facing a wave of enemy sprites.

## 🎨 Assets

### 🖼️ Images

- The sprite sheets come from [Tiny RPG Character Asset Pack 01](https://zerie.itch.io/tiny-rpg-character-asset-pack)
  and [Tiny RPG Character Asset Pack 02](https://zerie.itch.io/tiny-rpg-character-asset-pack-02) by Zerie.

### ✏️ Fonts

- [MedievalSharp](https://fonts.google.com/specimen/MedievalSharp?preview.script=Latn) by Wojciech Kalinowski for all the text.

### 🔊 Sounds

- The music comes from [Dark Fantasy Souls-like](https://mauriciopazp.itch.io/dark-fantasy-soulslike-sfx-pack) by [Gomo Sounds](https://gomosounds.com). The pack's sounds are AI-generated.
- The sound effects come from [Pixabay](https://pixabay.com/sound-effects/) under the [Pixabay Content License](https://pixabay.com/service/license-summary/), mostly by [Dragon Studio](https://pixabay.com/users/dragon-studio-38165424/).
- Some sounds (enemy death, player hurt and death, guard break, and the UI sounds) are the sounds above played at a different pitch in code.

## 📦 Code Packages

None. Everything outside `lib/` is our own code.

---

## 🎬 Final Submission

> [!note]
> For the final, fill in the **Final evidence** tab of the Contract Builder (video timestamp, code link, and self-assessment for each row), then replace your contract section with the updated Markdown.

Video shared with Vik in Teams on December 16th. Our itch.io page is https://jadenmayoff.itch.io/oathbreaker.

## 🧪 Playtest

What our playtesters told us:

- The command bar at the top made the slice readable on its own. Testers found WASD movement and the J and K attacks without a walkthrough, and they said the controls felt responsive and fun. The heavy attack stood out: it cleared enemies faster and dropped souls they could spend in the shop. Killing enemies for souls, then buying with them, came across once the shop was found.
- Several systems were hard to see. There was no health bar, so players could not tell how close they were to dying or when to use the flask. The heavy attack had a cooldown that never appeared on screen. The shop was easy to miss until someone pointed it out, and the UI still lacked icons for souls, the flask, and the shop.
- Sprites read as very small, and movement felt slower than testers expected. The combat itself felt simple, which they liked.
- What they wanted next was a health bar, upgrades that carry between waves, multiple enemy rounds, and the boss from the pitch. On scope, the boss and the wave ladder were the items they would simplify: treat the boss as a tougher scaled-up enemy, and spend the remaining time on display polish, since most other contract items already played.

What we're changing because of it:

- Add a player health bar and a heavy-attack cooldown meter so flask timing and the K attack are visible during a fight.
- Put a clear shop prompt in the arena and add icons for souls, the flask, and the shop so those systems are findable without an explanation.
- Scale the sprites up and raise movement speed so characters read at the size and pace testers expected.
- Keep purchased upgrades across waves, and build the boss as a larger enemy with a second phase so the boss and the wave ladder both fit the time left.
