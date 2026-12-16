/** Seconds an actor flashes white after taking damage. */
export const HIT_FLASH_DURATION = 0.09;

/** Seconds the world freezes when a heavy attack connects. */
export const HEAVY_HIT_STOP = 0.07;

/** Seconds the world freezes on a parry. */
export const PARRY_HIT_STOP = 0.12;

/** @type {ShakePreset} */
export const HEAVY_HIT_SHAKE = { duration: 0.2, magnitude: 4 };

/**
 * Multiplied by the hit's damage, so boss hits shake harder.
 *
 * @type {ShakePreset}
 */
export const PLAYER_HURT_SHAKE = { duration: 0.18, magnitude: 2 };

/** @type {ShakePreset} */
export const BLOCK_SHAKE = { duration: 0.08, magnitude: 1 };

/** @type {ShakePreset} */
export const PARRY_SHAKE = { duration: 0.25, magnitude: 5 };

/** @type {ShakePreset} */
export const GUARD_BREAK_SHAKE = { duration: 0.3, magnitude: 5 };

const WHITE = { r: 255, g: 255, b: 255 };
const ORANGE = { r: 255, g: 170, b: 60 };
const RED = { r: 210, g: 40, b: 40 };
const DARK_RED = { r: 120, g: 10, b: 20 };
const GOLD = { r: 255, g: 215, b: 90 };
const STEEL = { r: 190, g: 200, b: 215 };

/** @type {SparkStyle} */
export const LIGHT_HIT_SPARKS = {
	count: 6,
	colours: [WHITE, ORANGE],
	speed: [60, 120],
	spread: 50,
	lifetime: 0.22,
	radius: 1,
	gravity: 240,
};

/** @type {SparkStyle} */
export const HEAVY_HIT_SPARKS = {
	count: 14,
	colours: [WHITE, ORANGE, ORANGE],
	speed: [90, 180],
	spread: 80,
	lifetime: 0.32,
	radius: 1.5,
	gravity: 260,
};

/** @type {SparkStyle} */
export const PLAYER_HURT_SPARKS = {
	count: 8,
	colours: [RED, DARK_RED],
	speed: [50, 110],
	spread: 60,
	lifetime: 0.3,
	radius: 1,
	gravity: 300,
};

/** @type {SparkStyle} */
export const BLOCK_SPARKS = {
	count: 5,
	colours: [STEEL, WHITE],
	speed: [40, 90],
	spread: 40,
	lifetime: 0.18,
	radius: 1,
	gravity: 200,
};

/** @type {SparkStyle} */
export const PARRY_SPARKS = {
	count: 20,
	colours: [GOLD, WHITE],
	speed: [70, 160],
	spread: 0,
	lifetime: 0.35,
	radius: 1.5,
	gravity: 120,
	isRadial: true,
};