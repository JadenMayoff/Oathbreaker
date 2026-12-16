/** Souls left by a greatsword skeleton. */
export const GREATSWORD_SKELETON_SOULS = 8;

/** Souls left by an armored orc. */
export const ARMORED_ORC_SOULS = 12;

/** Souls left by the arena boss. */
export const DEMON_BOSS_SOULS = 20;

/** Width and height of the box that collects a soul. The frame around it is empty. */
export const SOUL_PICKUP_SIZE = 36;

/** Seconds each sparkle frame is shown. */
export const SOUL_FRAME_INTERVAL = 0.12;

/** Pixels the sparkle rises and falls. */
export const SOUL_BOB_DISTANCE = 3;

/** Radians per second of the bob. */
export const SOUL_BOB_SPEED = 4;

/** Flasks a knight starts with. Each drink is spent, and the shop refills them. */
export const STARTING_FLASKS = 1;

/** Health restored by one flask. */
export const FLASK_HEAL = 2;

/** Seconds the green outline stays after a flask is drunk. */
export const HEAL_FLASH_DURATION = 0.35;

/** Shortest heavy-attack cooldown, in seconds, after reductions. */
export const HEAVY_COOLDOWN_MIN = 0.5;

/** Souls charged to raise max health by one. The new point is healed too. */
export const MAX_HP_COST = 8;

/** Max health and current health gained by one purchase. */
export const MAX_HP_GAIN = 1;

/** Souls charged to add one point of attack damage. */
export const ATTACK_COST = 10;

/** Damage added to every swing by one purchase. */
export const ATTACK_GAIN = 1;

/** Souls charged to shorten the heavy attack. */
export const HEAVY_COOLDOWN_COST = 10;

/** Seconds removed from the heavy attack by one purchase. */
export const HEAVY_COOLDOWN_REDUCTION = 0.5;

/** Souls charged for one extra flask. */
export const FLASK_COST = 6;

/** Flasks added by one purchase. */
export const FLASK_GAIN = 1;

/** Top-left of the shop sheet. The building sits inside the sheet's empty padding. */
export const SHRINE_X = 384;
export const SHRINE_Y = 215;

/** Drawn size of the 1024×819 shop sheet, keeping its aspect ratio. */
export const SHOP_DRAW_WIDTH = 80;
export const SHOP_DRAW_HEIGHT = 64;
