# Final Project

- [x] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [x] Replace the sample proposal below with the one for your game idea.
- [x] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [x] Place any assets in `assets/` and add them to `src/assets.js`.
- [x] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [x] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [x] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [x] Push the `slice` tag before class on December 8.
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

## ✒️ Pitch

_Oathbreaker_ is a 2.5D top-down Souls like game. The player can chose between a default Knight and a Knight Templar as their playable character. They can move up, left, down, right using `W`, `A`, `S`, and `D`, and fight waves of enemies along the same horizontal lane (left and right combat only)
using `J` for the light attack combos and `K` for a cooldown heavy attack, then `L` or `Shift` to block with a shield if held down, or parry if timed right when the enemy attacks. Defeating enemies drop souls which can be used between waves to buy stat upgrades (damage, max health, etc) along with healing flasks which can be used by pressing `H`. The player eventually unlocks the boss room by surviving waves, the player wins by defeating the multi-phase Boss, and losses at any point if their health reaches zero.

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVr_btw4kn6VQi8OYwNyO85hgYUXOMCOM-NkJhjvOLnZxWH_YEsliWmK1JKUOz2LBe4d7knuFe5R9kkOVUWqpXZ3bGf_mUlbElm_66uP_PviAX3Qzi4uL4pF1NHg4nLxs4rtyqNao18Uiw67FfqwuPyvxXtVoYUPauvqelEs3rReh-j6Fj28Ub5yv6nFX4uFdxt6--8LHbFbXC6a0C2KhVUdrb0oFm5j0S8uzy6KRe-0jWFx-apYbFr09ELw5XmIKmI4_0jy3Jce0d7TX5afQwGT529a5VUZ0d-jwTIefOedDdEPZdTOhoMv3Bm1PfjgB9Xhzw_o88NFsaicxV9btIvLBf0PlDEgb8PG-TUoWwE-oN9C9MoGTbtCqSysEKLXTYMeK9D2rCFjFIte-aiVWVwu7l2H4GqILeYVabH06mQ52amA1RAh0EeVA-violgENPXictEh_di028Xl4sqY6YovkhFo4yWwD-DsP2BqSPq9UuW62D0efQHijN0rh56Q0Qv-L_0iSwOZGpyFClVsCxYzP_9PXUbnt6BqWoUUWrkQlvC9d5187B7QF4CWnnuMg7cBouNXOah5uV_okdcYoKYP6WE5yhZEtsDRtoSPLcJGPWAogDOBF6BdodZNG6FvVSAfeQRtg64QxjgS2R-SzDrALJBgo2MLOiSdlgtKuw5DVF0v6VG6ihPlH8WYQdqGb8ugQ9E_j-OP2UTnndI26Q-tCuehdRuKQlJw53nlUUGlQ2_UVtsGOveAHdpYgIqR_d2ietiOv1bGlWsonY3emSC2Ics3TpnlLAU4o6yLnFXsnPTR7BtoMOb9sQLnYUPfxRa3yRul8x7LIxkxi2JnJxHSoR3A9Ug6Qus2FD-0STJJATqC0SGGlD1JOjj59er-Bmrn2RQFvOd_G44SMQKclK5budMCfuRncwP9dB5aXUd-wsYq4JZeMVAbFdYFvIXgBgOh9doieaXPkR7WupfwLABDqXokoQ2qBwR6j8PY7ky3aXVJsUdvhcE_6AfkhynQQ4-24s1CAUNA6JX32yU8K0QbHV8QovMY_NkirLyyZQs9eqhRxcGTR3zDpSg6oOAsJHdK13U6svdUJG1DhItXUOm6Ro82QqW2YR5a17x4ytchYCX1s3MhjstJ8LA9DC25QVwvd0GUF8uB9JaDIIvaqgAs08ZmTWKrImxUeKQGxNa7oWlBQT8YAx7_NmCISzj53cU___t_fndxcQl_ONuo7SS3OJzOp4ETCrinsLjneODAOWd_FfB50CUWUKoOvSqo6psKOtUX2dEU6uH89tNNQd62FRU5F8LpEj6QfKTMxMh_2DNtwUn6t0FHiZ6LV6yCprahArjBQyhbrAaDrH9w0KtyjdVza137wlqHNuqoUytHP_bx8e8_WjLfsb9_xK436sBnby1220cFUzaB0CqPYeIiSllqXKSdtir5RNtGal7ovY54Vhvd91Q3OZTDsCqNCtRJRBZ-dSYWnEjWUofz1GeosktJ5HA4SzWm1XHlviTY4CJBst6FoFcGocKotAmnIgmrleXPUhtl8Sx6NZG4HXwE4xpdirBjsr0GlCVG6Q8U8vFtR8mtAgK_C5XDwAHUUpV6zZiE7DExBe9W6RC1LSOssFUP2vnl4YL-De7gNOF_7TlF9K5Up5rUp495ZQlvVbnzHylDSuQSwD4qxvIf5aPvQir9OkAwboNeOpsyBv3pMrVKTbunmNnQor2OZbv8ituCcRFCRPSiQ64P5MC0UFSE60SnHzyqGDbOV_drNBidLeDKd85j9bMvC_jFhYhetjt5fQGViuqs8voBLRcQ9r7GHE432Dl77UIoUn9RVRVGfEQYNhklWYORyXKeac8qDHHbf3OHIZTzpsVyLSC4Nm4DvURbAgG1tsqkslekFl8PlpECq5EdTfDg_f2NK3O3Zh9ue6ywDuKfClZUvD3VR2U5A2ptEAw1XAJZvjxvjFspE5bVMu6lz3FZJ6g_ixYIAeXE4ZSybirekax5qT1iKFl16wC9d148e61JlNnflyCNUaxFL41GfMp01JePGO7kvld-fR-3Bgu4b9Ua7zwGjNwDbfVmwAI-4peY3rjiSLvBWlsebwrAWC5Pv2r_p-Mv9fpdDN5owpnakaHuW42mgmtOYZ5dqMjsovTVU0id8axPLYyXmQ-lj5vcPMJvnamoWvwEJ86TOHU8Ba80uZRHQBGwViW9ZbCOFDmeatquNtJgZKMy1E0CI9JXuRySTv0QWnqL1hN5ecTjsuKGCGVubox1NsqYkCBo7zEEeiI1zktV5eki9RIqdSEPoBQoXKUFRaXyJYpIGaFxb9NSbIioNNCtsNVUvxk7E7IS0efZle0kglhseDLOek-UTTOGbLpKftWdkoCiRBQJc22lb9bWlWs2CaFJ6nK66w13JIE_B1Jx57jstwNuS8A0ea_Kgccj8M5hlRv9VUBJ4Hbsftl9vMxaupqM50TgsNMYrrLL7ubeIvdqC6-WryEQRzE6rdViBI3hkhdOvszuogC6WP4e0gSn1kgyDgxJxDVw-8h7buY7-GWwlkSh-HJ1VghKNXB_gWZQvpIhaAn_Uj7NyB_WRBDgvaiD1WSA_oZq8dN0IiR7vHHOVNQYbxkUSNH61oohXx_ksWbv8V7zl_fgbfb9eyJHtA1JMLiQrE6_XidMWEaqqR0axB0ETS1ENibU47z-TeKUAEuKxrzRj9OsL5NRzigvq7zbvyfgFKLXa4STBMtW_BkwlqEK0iM8hOUeft4QaCb03KKiLk7T8alI3-qGcPIk6ccEntWMqeuC1Jf0zcAaKKD_GUyAbVImnNBV08GNG27Y1cwcBY2KHOepnZ-FHktd6zKZdRzCSoHbByrJe7EpsSK2REHa2XnES-SncaNLpAGuXJstMCFhqq97u5i5u_bEuW20rYgh4hJNpSDhwkfuJ58v4UeQcqqSNUbXiqdX24n3ib3Y2LzQ7acb6DCiF1pO3DsF0wqMo6Y22IZHCaNC-0f-9OOIvPk1Qd1Fgtz7USE6MvzI1efaUZigeiC9SMdW-Wpa7KUB1oOniet4AfoX0lNeLp2tdXOeYvCbixBTBp_6xqsKmTqAk3FKXGHcYML4ATRx0S6g8CK7Lna6q1BPso9pI9pnro1bfcYyhnMS58a7_lEVukESHasxpirveiY8UrxNIEjpDFG3wmoxhaUJscOQ1GRib66co0OML3B7l7Ei3KSuKbV4LM0eKyELOZVvURkKsO-JmAOPtTYmwMkt7UwT2ekcarydyp6kZEuLHpnVLN3AbN7QV2Q1wRb0ICtAVB4x9IQnVgj94Euarirpm1uMR-rBYSNKdcJE9D2y5kaZdeDMIK2S1Eu4ntqPOMn0VeKgiJocyVOWN6BhW73YzmSWmaHnFuYSIFwo5TQ1dqygGmj2pXFlpeIsDV8Sg48fiGbfnG4fBhP12R15C648WgU0KD8ng0Z4Mo7X-3WDGLvzx1Pu7owiESkRDTZe9S1WqU8zGx0oS0SyCzH6CmkK_P2rf4PbOyGYQ3ohNftaETEwciwJJWdqMJWmR6MsC1QKHfAEMOAVGdclwXZcBuVEFmakkBJuoFgUsY8kwtV4bpTCl_75vaEm9oMz2KUznRU22hL8TZuzJFPz9QOzyEu44uFpZzChY4B74NRul_QnyahkPNKQCZK3fuhHbkFkuR58GO0ogV4Ono3LdMruDCrtR6V57JT55OoF0UMPHmHBp8Mcv_U8N7W6A0D7IMXKJ5WpdIUNsWBjGa80qRvHk82TdxUN_r8qs86lpoBb5r9uUFUJ7wXslaczOCm1J6e8hUdboT85JYzRuipAp2I5zrlsyq3sA5VWjVfdvMwnadM8Ii92ilZAidusAx2plM5WOnEGtVFN4NM1wiAy3ESECad6hLlJpVpsgmG0ykEj7BBFIfRENoyQd4rsMtsX3k7kPW7XcSyarLQ73uMw5UDfD7LEnO62nB2ecP6ci3_OxTOHUNWBEDpYHJ8O5tKZFwSz0avzN84YTXcmHs-Se1cE6CDz6ur6mtsofwJrxD5A_oBq8CqdwEg13TFKezOVx0ZzBeFJP43kCh7QR10qA3854woanUE6f9pjPViUnRQ8gkhw7h8fdDowp6gbS0D4q-sfCM9rV5FevFWVEHUCOT5ula--owMho6uzEo2hUylWXNKT_h7A0IgXxy6_hA-54YRIxvszPbTwFzq8oomE2MjAuykeAxKJcbV_LuJRmsxK2SpcgkeKw_4L-YDpnwL-73_5jY9Zx1F7sy0gYiDUlI7vya1jIIBqaHYSRBSVb5DGkxoxShWvcDU08KBxAyd_OgU5WI8tdks4HFCd6s_L42F2RUo_t1p_HvQLq3UGQHcUPqX56o2ZPRKSYnPsykTQUYnmQxY-zW6LWYiP03ZBbjoLRPJCn3ZNKSGnmPleQiDul7rd7ChUzjiIi5aykzvoyT1vHUAZj6raErkUxos2OpzOmUEdRcg9Km9332YUjRJkJhEFF2WOts0xMM7At8oBKxuJgWg7utXAW9IozAwRHQCP91RaHRNXFnpPdxL2TRWI-a74-NwNsSQlT5xXthGCtCCEnQ6E6KTICLUXCmicqTKJl9H1RLOwM7ask14tpsRb2B0YFhBKZWSez0xkcAm1sPxsLxmjl9yddDonSitT15AhwgutQATlcjoE8_n2I7j-rutVGfmg4BHaeXzH69tyKfT-hbmU5_YQMIanGgZd16IGp2hIFJI2FBk-yBl9IZdBaJJLVlc8V9TGOR_OufYlRCPRk7IvtIh5IvgNPV9tKbF1puIbU2VURGCF_QE2tSlCArJQ6hq8P2WB7N7zzxC1Mfxu5RWTOKo_imOYWRl1pPY06pnxw1zXXUcopqOzdBVpJHyZYqc6n6SGyel7sgJHucfE0R-xBJPXfPcuBZiE4J4jk1GeGz_KvqQWU2-4ylziU7FzADOnSR9C51xszfZQQKjSS8lMp_XH8d4eXDwWKnlTLXCUP5PlJmjDebnmJ0yi9GZaVZdPo97d_UU5bcgbzpSLXvdhvGgzMyQ79hlqFtCbIaQTvToRuSlgZzD3u0nH-UA3a7jB73iWdNrSeyQEEJZw2K_PmZGejrB2qL6x299-ujl21-X2DlbKF7ODih1Xy9Rsuo3EXFbBmH_8CmNZ5NM0Zlq92Y7EOa0CtbJRhW26iFc7G_fO7NK4S4lcMj0rq0lMjYLQSE4br5QPz-jIHxO1LHAsjdQ9xc3JeAmMTqD7wfBoF-ECbu_o1sP85s3cEIlQ4xuo3Fv5eiLDj1TP-FCcGUS2VirKunQ2VTm-ZJFYwVTjZ2P_SvkJsJ4yBEvgG7_4JSbyokX4gJXGB2XuW-X70dRsZI6xQSfXF_knY4knQN8zeqV9aSQ-7pWUKXzCf-eceRSdPznHB5eElxpPr0E3BF2mg4YZJyizAV_Uvf_-z5zP47GRbUK-tRoEpKZT19mtut1tmk_v0m1hPoG9MsGla3Qyuki2ssPSn3U93sVa7t36JqGxrpm_5gQhyWas1yPtnGcJZOmnwzxbaWqadJzM9wBl8Jzzp0fkMuNlqGStZLvaYELNU6SY7ngk803gYpFLOd8wU3JkTwVXCnr6wbnS63I99EW-CsvMcua_-f4C1kNQRvzCRD-xkxJJvhM4KzMBealVo0tUNmfmI1hj2o5IHK9s5Tp4UF5Lz6AAoiGzaaPZ5sfpYtYBWJAiWfYa_6qGSrtnk2x2ePE1yKE7hCgZxEgWFzM6K0ymsQQm02O6kyOojxbNCEiKjqVbrHQpkJqsbfZwwId06yBOvs9MA9S4YeRP6lb5e_BIt2KPRO8PU-H7OcY5rAaNDB7DYCgGuZTKXbQi4cHdnVeqgaPetJznm2_w7kbySkDpRP90dYh1Wn4OS5Ab_WVLc5bEFAcCGOfWQy8WoDm_OG66Y5Hw13_8Pw) · Fingerprint `a6596e`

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
