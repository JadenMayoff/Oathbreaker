import { ImageName } from "@src/enums.js";

/**
 * The knight: quick slash into a double slash, then a long lunging flame
 * slash which has a short cooldown.
 *
 * @type {AttackSet}
 */
export const KNIGHT_ATTACKS = {
	light: [
		{
			image: ImageName.KnightAttack1,
			frameInterval: 0.06,
			activeWindows: [[3, 4]],
			reach: 30,
			laneTolerance: 12,
			damage: 1,
			knockback: 10,
		},
		{
			image: ImageName.KnightAttack2,
			frameInterval: 0.06,
			activeWindows: [
				[3, 3],
				[7, 8],
			],
			reach: 30,
			laneTolerance: 12,
			damage: 1,
			knockback: 14,
		},
	],
	heavy: {
		image: ImageName.KnightAttack3,
		frameInterval: 0.065,
		activeWindows: [[7, 9]],
		reach: 46,
		laneTolerance: 14,
		damage: 3,
		knockback: 40,
		lunge: { distance: 24, frames: [4, 7] },
	},
	heavyCooldown: 2,
}; //cooldown time may be changed if it is too op in game

/**
 * The templar: slower jab into a swipe, then a tall overhead cleave that
 * hits harder on a longer cooldown.
 *
 * @type {AttackSet}
 */
export const KNIGHT_TEMPLAR_ATTACKS = {
	light: [
		{
			image: ImageName.KnightTemplarAttack1,
			frameInterval: 0.07,
			activeWindows: [[4, 5]],
			reach: 32,
			laneTolerance: 12,
			damage: 1,
			knockback: 10,
		},
		{
			image: ImageName.KnightTemplarAttack2,
			frameInterval: 0.07,
			activeWindows: [[5, 6]],
			reach: 30,
			laneTolerance: 14,
			damage: 1,
			knockback: 16,
		},
	],
	heavy: {
		image: ImageName.KnightTemplarAttack3,
		frameInterval: 0.075,
		activeWindows: [[7, 9]],
		reach: 38,
		laneTolerance: 26,
		damage: 4,
		knockback: 32,
	},
	heavyCooldown: 3,
};

/** Extra pixels the templar's overhead cleave reaches behind its body. */
export const TEMPLAR_CLEAVE_BACK_REACH = 16;