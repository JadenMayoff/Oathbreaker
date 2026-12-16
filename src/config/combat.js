/** Width and height of one cell in every Tiny RPG action strip. */
export const FRAME_SIZE = 100;

/** Body box inside a frame, in source pixels. The rest of the cell is empty. */
export const HURTBOX_OFFSET_X = 30;
export const HURTBOX_OFFSET_Y = 32;
export const HURTBOX_WIDTH = 40;
export const HURTBOX_HEIGHT = 28;

export const KNIGHT_MAX_HEALTH = 4;
export const KNIGHT_SPEED = 90;
export const KNIGHT_TEMPLAR_MAX_HEALTH = 7;
export const KNIGHT_TEMPLAR_SPEED = 82;
export const KNIGHT_MAX_STAMINA = 90;
export const KNIGHT_BLOCK_PUSHBACK = 16;
export const KNIGHT_TEMPLAR_MAX_STAMINA = 130;
export const KNIGHT_TEMPLAR_BLOCK_PUSHBACK = 6;

/** Stamina refilled per second once the regen delay has passed. */
export const STAMINA_REGEN = 30;

/** Cooldown for seconds after spending stamina before it starts refilling. */
export const STAMINA_REGEN_DELAY = 0.8;

/** Longer regen cooldown/delay after guard break, as the penalty for running out. */
export const GUARD_BREAK_REGEN_DELAY = 1.6;

/** Stamina a blocked hit costs per point of its damage. */
export const BLOCK_STAMINA_COST_PER_DAMAGE = 30;

/** Seconds after pressing block that a hit counts as a parry. */
export const PARRY_WINDOW = 0.2; //might change depending on difficulty

/** Seconds after releasing block before a new press gets a parry window again. */
export const PARRY_LOCKOUT = 0.35;

/** Short invulnerability after a block or parry, so one swing cannot land twice. */
export const BLOCK_INVULNERABILITY = 0.2;

/** Seconds per frame while the shield comes up. */
export const BLOCK_FRAME_INTERVAL = 0.05;

/** Walk speed multiplier while the shield is up. */
export const BLOCK_MOVE_SCALE = 0.4;

/** Pixels per second the knight slides back from a blocked hit. */
export const BLOCK_PUSHBACK_SPEED = 160;

/** Seconds a parried enemy stays open. */
export const STAGGER_DURATION = 1.5;

/** Pixels a parried enemy stumbles back. */
export const STAGGER_KNOCKBACK = 12;

/** Damage multiplier for hits on a staggered enemy. */
export const STAGGER_DAMAGE_MULTIPLIER = 2;

/** Size of the stamina bar drawn under the knight. */
export const STAMINA_BAR_WIDTH = 30;
export const STAMINA_BAR_HEIGHT = 3;

export const GREATSWORD_SKELETON_MAX_HEALTH = 4;
export const GREATSWORD_SKELETON_SPEED = 60;
export const ARMORED_ORC_MAX_HEALTH = 6;
export const ARMORED_ORC_SPEED = 48;
export const DEMON_BOSS_MAX_HEALTH = 60;
export const DEMON_BOSS_SPEED = 36;
/** Walk speed from phase 2 on. */
export const DEMON_BOSS_PHASE_2_SPEED = 54;
/** Whole-number draw scale. The hitbox reach uses the same multiple. */
export const DEMON_BOSS_SCALE = 3;

/** Seconds between phase 3 adds while fewer than the cap are alive. */
export const DEMON_BOSS_ADD_INTERVAL = 4;

/** Living adds from waves 4 and 5 that can be on the field at once. */
export const DEMON_BOSS_ADD_CAP = 3;

/** Health the knight has for the golem fight. Shop bonuses are set aside. */
export const BOSS_PLAYER_HEALTH = 8;

/** Flasks the knight has for the golem fight. */
export const BOSS_PLAYER_FLASKS = 5;

export const DEBUG_HIT_DAMAGE = 1;
export const DAMAGE_COOLDOWN = 0.45;
export const ENEMY_DAMAGE_COOLDOWN = 0.1;
export const BLINK_INTERVAL = 0.08;
export const KNOCKBACK_DISTANCE = 24;
export const KNOCKBACK_DURATION = 0.28;

/** How close on X an enemy must be before it stops and idles. */
export const LANE_ALIGN_DISTANCE = 8;

/** How close to its attack slot an enemy must get before it stops walking. */
export const ENEMY_ARRIVE_DISTANCE = 2;

export const ENEMY_STANDOFF_MARGIN = 8;

/** Seconds of the first attack cooldown, randomized so enemies do not swing in sync. */
export const ENEMY_FIRST_ATTACK_DELAY_MIN = 0.4;
export const ENEMY_FIRST_ATTACK_DELAY_MAX = 1.4;

/** Seconds between the round ending and the game over screen. */
export const ROUND_END_DELAY = 1.5;

export const WALK_FRAME_INTERVAL = 0.12;
export const HURT_FRAME_INTERVAL = 0.08;
export const DEATH_FRAME_INTERVAL = 0.12;

export const PLAYER_SPAWN_X = 526;
export const PLAYER_SPAWN_Y = 394;
export const GREATSWORD_SKELETON_SPAWN_X = 522;
export const GREATSWORD_SKELETON_SPAWN_Y = 244;
export const ARMORED_ORC_SPAWN_X = 294;
export const ARMORED_ORC_SPAWN_Y = 388;
export const DEMON_BOSS_SPAWN_X = 530;
export const DEMON_BOSS_SPAWN_Y = 544;
