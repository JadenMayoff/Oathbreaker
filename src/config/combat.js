import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";

/** Width and height of one cell in every Tiny RPG action strip. */
export const FRAME_SIZE = 100;

/** Body box inside a frame, in source pixels. The rest of the cell is empty. */
export const HURTBOX_OFFSET_X = 30;
export const HURTBOX_OFFSET_Y = 32;
export const HURTBOX_WIDTH = 40;
export const HURTBOX_HEIGHT = 28;

/**
 * The courtyard floor in the arena backdrop. The castle wall above it is
 * scenery, so bodies stay on the stone.
 */
export const ARENA = {
	x: 8,
	y: 214,
	width: CANVAS_WIDTH - 16,
	height: CANVAS_HEIGHT - 214 - 8,
};

export const KNIGHT_MAX_HEALTH = 4;
export const KNIGHT_SPEED = 90;
export const KNIGHT_TEMPLAR_MAX_HEALTH = 6;
export const KNIGHT_TEMPLAR_SPEED = 70;

export const GREATSWORD_SKELETON_MAX_HEALTH = 4;
export const GREATSWORD_SKELETON_SPEED = 60;
export const ARMORED_ORC_MAX_HEALTH = 6;
export const ARMORED_ORC_SPEED = 48;
export const DEMON_BOSS_MAX_HEALTH = 10;
export const DEMON_BOSS_SPEED = 36;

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

export const PLAYER_SPAWN_X = 120;
export const PLAYER_SPAWN_Y = 200;
export const GREATSWORD_SKELETON_SPAWN_X = 470;
export const GREATSWORD_SKELETON_SPAWN_Y = 188;
export const ARMORED_ORC_SPAWN_X = 510;
export const ARMORED_ORC_SPAWN_Y = 240;
export const DEMON_BOSS_SPAWN_X = 400;
export const DEMON_BOSS_SPAWN_Y = 268;
