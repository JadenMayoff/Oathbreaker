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

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVtrbtxIkr5KoAaLlgCKUvkx3VsLLCBb7pbdbbS2ZW_PYDE_sshgMbuSmZzMZJWrBwPMHfYke4U9yp5kERFJFlkqWY_5Y1simRkZzy--DP9ttkEftLOzxTybRR0Nzhazn1Wslx7VGv0smzXYLNGH2eK_Zh9UiRY-qp2rqlk2e1t7HaJra_TwVvnS_a5mf8lm3m3p7b_NdMRmtpitQjPLZlY1tPYsm7mtRT9bnM2zWeu0jWG2uMhm2xo9vRB8cR6iihjOP5E8t4VHtLf0m_y3kMHo-dtaeVVE9LdosIhH33lvQ_RdEbWz4egLN0btjj74QTX48wZ9_3CWzUpn8dca7Wwxo79AGQPyNmydX4OyJeAG_Q6iVzZo2hUKZWGJEL1erdBjCdqerUgZ2axVPmplZovZrWsQXAWxxn5FWiy9OlpOdspg2UUI9FHpwLo4y2YBTTVbzBqkH7b1braYfdINhqiadgEXF4uLixwujRnv8SSpgUTJga0CZ_8OY9XSz0tVrLP948E6IObZv3LsCZkh4z_pJ9I9kPLBWShRxTpjMfvn_6mL6PwOVEWr0IGWLoQcvveukY_dBn0GaOm5x9h5GyA6fpXdnJf7hR55jQEq-pAeFoNsQWQL7H85fKoRtmqDIQOODV6AdoVKr-oIba0CWc0jaBt0iTB4lsi-STLrABPXgq2ONeiQzpTPKBCT3SRgCldy6Pw9G2JK2_C8mDoWD1PP_tSr6LxR2qbzQ63CeajdlvySDri3vPKooNShNWqn7Qoat8EGbcxAxcj2rlFtdsNPS-OKNRTORu9MEN2Q5ldOmXwSFBxj1kWOMzZO-mjyDaww9vtjCc7Dlr6LNe6SNQrnPRaPipFXf8ynfu3syGcatB24FunUULsteRRtm5SUgY5gdIghxVOSF05-vby9gsp5Vk4GH_jfhv1G1AInhWuW7jSDH_nZVGU_nYdaV5GfsPoyuKZXDFRGhXUG7yC4zkCovbZIdmp73w9r3YrDZoChUC2S0AbVBoHeY8e2e2Vua12QN9JbofMbvUF-mFw_tGhL3ixk0AWEVnm_y-FRTrvS8QlOO_XKny3C0itb1NCihwpV7DxZxK84OUUH5K6ZRFPhmkZHtp6KdNoQYX4Bpa4q9GgjlGoXps72hhdPEdwFLCXHNi7EYTlxJ9aHoSW3iOt871b9Ysdca764eJXDO3aLXvhaBWApt7Y_W6xVhK0Kdw4GsfauW9WgoO2MAY9_7TDEHE7-MP-_f_z3H-bzBXx3tlW7Ufyxg52PXSlkcEuOcssewq50zhbM4LdOF5hBoRr0KqPKYEpoVJv1pifnD-fXn68ysr8tKRG6EE5z-Ejy0WFGav_uQNkZB_JfOx3Fn-YXfARNpUUFcJ2HUNRYdgb5_MFBq4o1lo_Nh_UT8yHaqKNOAAD9UP2H3_9oSX33_f4TNq1RRz57Z7HZ3UmqsgmEWnkMIxNREFNxo9Npq5JNtF1JXgyt1xHPKqPblnIrO3foloVRgaqNyMKvTsSCE4ljqoKeahFlf0mb7A5nKevUOi7dlwQ2XCQg17oQ9NIglBiVNuFUJOFj9fL3Uhtl8Sx6NZK47nwE41a6EGGH8HsBKEsM0h9J9sPbjsJdBQR-F0qHgR2oprz1gnEL6WOkCt6t1CFqW0RYYq022vn84aQ_X7yc5_AMA3Hg8L8OzCSaKFWjVqm632enHN6pYm9ROh4dq08KbLVsKBFRPvompPKgAwTjtuilHipj0J_mqcBq2j150ZYWbXUs6vwrhgzGRQgR0csZ-oxBJk0LRUVoUM70g0cVw9b58naNBqOzGVz6xnksf_ZFBr-4ENHLdicv5lCqqM5KrzdoOaWwP2jsHewKG2ffuBCyVINUWYYBVREWTkpJ2mA8k09j71GpIu7aZ1chwkZvayzWAp0r47bQiv8loFBpq0xKhFmCAVVnGU3wMXpDE4T4cHvlir6isw13LZZYBbFPCUtK554yprIcE5U2CIaKMkEzX5yvjFsqE_IyjwcBdb-so-6hFy0QbupDiYPMurF4j4ijF4v5K4HJT9FQDAUrwzpA750XW7_RJNzk933xFP3RS4NaH1ImVfN7VHly2yq_vo07gxnc1mqNNx4DRq6TtnzbYQaf8EtMb1yy711hpS23SRlgLPLTr1rkYY9MeGDvlVea8Kp2pKjbWqMp4Q0HNfdAlHb2fnvxEOJnXOxTmeNlpu3u3UI49flrZ0rKHz_BifMkThVPwStNJuVWUgSsVEFvGawi-ZKnLLfPltRg2agMVZzAOPaiT5B0prYLNb1F64m83CpyonFdhKIvgIyHtsqYkIBr6zEEeiJZz0ue5S4l1RtKfqFvZMlROG8L0koJTQ4iiYXaxm1NviGiUmO4xFpTRmfETehLRJ_GW68nEcTiijvs_tyjw6ZeRTZdJrvqRolDUWiKhH22pW_W1hVrVglhUKqEumkN1yiBSA8E50vu_vem7C15xJAJ4CZ7lr0rcnO9N2HpBgtmUBBIHipkb1BeZi2VTxp_IovYjAxy2Yg3U_uRwbWFi_wFBOJDBjPWWtSiMSx44WTd3oDkUvP8NaTeUK2RZOwYyIix4PqOPd3EmvBLZy2JQh7nqv5AUKiOaxCsOuVLaaZy-KcibEI08UkEN97KcbActebPyB8_jTtL0sdb50xJxfOagYOksefmEPn6KGc2eY_3mr58AIp7238g2kXbkASDucR5-ulFQpJFpCzboEHcA9dUVGRjQkbO69_FTwnUJG_sN_pxnAeKpJQzitSy3-1lAlcher1GOEnQbcmfAeMdyiktwibkB6h7S1CbMHeNiio9ddmnIn2tV4SuR2lgCOlJFhmbLkjGSd90fAIF9JfBBOpGicMJETZu97gEh30W7b1gpSL7eSr5Z6HFQle6SGodWrdCQPqDhf_lv-bwQbRMDIwtUBB7b85s9DRudYHUCBZrswOmOkz5dftnEweoPPF7W21LYqM4jVNySGjyjkOQF-TwI0jKVUk_g7HF9svdyB-IF9nafqHrz1fQYEQv2EYMPobgCoyjwtfZFbckRoX63_jTTwNe59cEq2cJqB_6iZyRIUqfj944chxUGzoXnbFWvhwXBCmSVeepc7s_Jf0TASsvF85WenWevPLZaYmph8_tyqsSmYKAk6HbXGLcYuoMAmhiwl1AYVz2le50n7MeZDrTRrTP9DRu-RsWMZyTOFfetXfy0hWS6FgOPlV61zJxkvxtBFMKZ4gmFr6MyTFNOB-6dEymDKeHc3SF8gWub3o8CVepjkp2HpK1x1JoSA7ua1SGHOx7ovzAY6WNCXByTTtTH3c6hSPvxrInKVnTco6eQS1cxzxh15akNcEf9KA_AJGEdBtAmGOJ0Ha-oJ6slEq6w_go9PHyRQ7H1SoZDBOpeEe_W2XWgWOFzpnOkcObsUaJ_0xfJXaLaNCBqOUTBDSsvSdrnhQ1Uf1U55wUhHelKKfijyWUHfXQ1OQsVZwE5lO88u4DOdmzA_BjZ6I-uyH7waVHq4Aa7sfE1ABhhjb9MJMQF3h-t1ve35AkiiaiwZVXbY1lquXMfAeKG5FsLkpfIvWOry_-Ba5vhMwO6YUECCpFBMPA1SRs3ZOOKVndaYlZoEJohQfAA6_I2C8JtudEKEp6YQZyKmEL8kUR-xGh8Wox_zaHy-EeKzk0_fN7Q4XuB2ewSXdMS1xpS6A5icOyjRXadsxh53DJTdhehUL0ANfJsSYX9CuJsaROOjNTL-981w6shcjypvNh0Ky4ftF5VjcTNfs7sbQfpe-hmvY3aU_wJ3pwB0E-7Pj43BvnVA6PwPOjdC7fnKZkFrbErw2pvtR03DjctJ68L4lA-FWZdZ98MrhmZu0KVZlQYsBWeboTlHR8cspbeLQl-pNTwiG1KwM0KhZDv8yq3Mk-UGq18qqZloIkbepi5MVG0QoontyfgS50CmdLnbiHyqhV4Ns-winSEkWEEX_7gHe_5sT_aZ_ORUsYBj0dVcseh2RCfPSqEqJQkaYmksC70Qnu1_TQXo1W2l9AsuOy6x-6XWJp91tOrm44os7FYudiq2NY7IhTHU2gD7t34cwT3Nvo5flbZ4ymOY-7PenBWANdtV5evnnDpZY_gTViG6D_gPL0Mt3_SMbdc1UHvZnHleacwoxBau0VbNBHXSgDfz7jLBudQbr9OuBTWJS9FNzKiLseXl40OjB_qVeW4PNX13_QYV9fEPAu6aS8eZmQeQJLPu6UL7-hCyqjy7MCjaFbMlaFhDD9PoCh5jEO2CCHj32ZCpHU-Sd6aOHPdJlGnQ0xn4F3U9xOJHrk8vCexqOUpqWyZViAR_LM9gtZhammDP73f_iNT_2pB32YXQYRA2GtNHJAhh5cA9SKejDBUVH5FVKbUyFGieASl90KNhq3cPIfpyDDALHGJofjLtao9ry43_Eu6dCPzei_dfqJGb2HTTfkUIX56tzPAeFJ3jrUciIDKY3zFQ_ft9fZxOmHPj4jM50FIpShTbumIJFb1X6WIhDPTBVxcjUrNyzEe0si6qvsyS1vHUAZj6rcEW0VhnEhHU6nLKSOIuQBbbifGhpEo5CZSETORbGk7eoRofLHxfwiTwC67F1YthaVkQA0m8FCUJPNbBRdUQ_TNrWOiZcLrac5ikPlBeLdS77yd10s6Ngnziu7Eno2I6SeLqjo5soIjRgyWDlT9oRhj9JHZw179cs66dVsTPKF_ZVmBqFQRpiCnvUMLmEdlp81KA16zhVMp3urtDJVFmlGvBAWRIbm4_aab-DvwP73TauKyNcUdzDS3dm150VXaP0To6tnBELAGB4qKjR0RkVQUfsphHDIetAhUwSZDLBQR5i0rrg_qYxzPpxzNkw4SLwnxWOoEfvO4nf0PI5TYO1MyXNfRVREloXD1jiVMkILslCqLLw_xYXs3vKPIWpj-N3SK6aHVPso9PPt4sVFYnGGU1NRG07eo47p6fdVIxu36VJ5pNjwAMheGXzXG0YTA0kv7Pce053BPbph6pynDJPLiVMemDap6bEepexT8jXVj8ueyXzIm45g78QhQGici7XZHXMRVXhJq2nC4H6UeAAy73OeflMtIJY_k-VGGMV5GV8U1lLqN62qi0f5z6v5BD3vJzXl9qMXYXLc6HUbhnGhiWrZ1I84eAat6UK6c6wSsZxceAKXvxnVqY80H8SwYM_ppNuf1iPhhpDDcUs_pvt62OfqrnwmRrj-fHXfxM71DSyVzyYXJ3ummInhNFPFTFrGvcPwFcYi6-_7mOf1ZjcQ-bQKVMpGFXZpwLByNh7cKqZGmkK7YHJYVhMvGwShZp82XiofnljHv1tcvBYvI6pbYF1q31vypJNh3I1uzdvOcBsZYQ7XNzS7MZ0omqom0Xk8fcsVmUczGcaknMcX-cxosv5SKteFsykT8qhIYilTZZhQDEvlRwB9zEakaWf8EhNRUiN8xFLjRpnbWvl2UD6rnb2u08kZsv5HRiAPgMdHVFj7VN-8W2Epdngq4cY5c8dff3KOr1YJZa08vQZNF3SRLj4mjKT0GDykfPv9nzjCh4stuwr9xG4QsJvuhSfTgvuZoM_v06Q03xFfmuDSeKC0QBK_bLD0a10NM2b5wQw8CY1VxXw6hwxJNuHc7pzOeZZAln6q47_-Nodeb2NlpStwnniUJnfK594jqRmGvJL-kjYrgwmPjxFnmlRJCh3BzqxP9zxLp2TwgJKyJP30A0dPq4t112b9GDAz3T1Dz1MYWHVBGbEUX0UQWyq-5RuJeuk2yG61GoykegX33AefmLYjCskrW7oGNsprqSvkUtS-rupodv3jNHB2BEwk35a9ht-qrtTu0RSf7Z488Nk1x5ApQx-J62xCpoVRn5dAaXpMk0WCHmnRHjdJGrI0r0vjj1SI7eoAPXxMkxJx9H3PakCFW-4g6Lhl_z14pPnfh_15frF4-TKX__3Qy99OsdLxg1Ez4jF0hryS061M3WUJV-7nfSlPDpqg5TzP-MH7K4k9AbcjjaSRKD5l_lvIQf7HQ1FTBydexq4Bxrl114pOiFPI7lfmfb7xl7__Pw) · Fingerprint `a6596e`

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
