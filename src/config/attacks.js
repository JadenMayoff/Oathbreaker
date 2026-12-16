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

/**
 * Greatsword skeleton: long sweeping slash after a five-frame windup.
 *
 * @type {EnemyAttackProfile}
 */
export const GREATSWORD_SKELETON_ATTACK = {
	attack: {
		image: ImageName.GreatswordSkeletonAttack,
		frameInterval: 0.09,
		activeWindows: [[5, 6]],
		reach: 34,
		laneTolerance: 10,
		damage: 1,
		knockback: 24,
	},
	cooldown: 1.6,
};

/**
 * Armored orc: slow overhead axe chop with a big raise before it lands.
 *
 * @type {EnemyAttackProfile}
 */
export const ARMORED_ORC_ATTACK = {
	attack: {
		image: ImageName.ArmoredOrcAttack,
		frameInterval: 0.11,
		activeWindows: [[4, 5]],
		reach: 26,
		laneTolerance: 10,
		damage: 1,
		knockback: 30,
	},
	cooldown: 2.2,
};

/**
 * Flame golem punch. Six raise frames play slowly, then the hitbox is live
 * only on the slam.
 *
 * @type {AttackDefinition}
 */
export const FLAME_GOLEM_PUNCH = {
	image: ImageName.DemonBossAttack,
	frameInterval: 0.15,
	activeWindows: [[6, 7]],
	reach: 30,
	laneTolerance: 12,
	damage: 2,
	knockback: 36,
};

/**
 * Flame golem ground eruption. The hitbox is live while the spikes are up,
 * and it reaches farther than the punch with a shorter shove.
 *
 * @type {AttackDefinition}
 */
export const FLAME_GOLEM_ERUPTION = {
	image: ImageName.DemonBossEruption,
	frameInterval: 0.12,
	activeWindows: [[5, 7]],
	reach: 42,
	laneTolerance: 12,
	damage: 2,
	knockback: 24,
};

/**
 * Flame golem flame burst. The hitbox is live on the burst itself, with the
 * longest reach and the hardest shove.
 *
 * @type {AttackDefinition}
 */
export const FLAME_GOLEM_FLAME_BURST = {
	image: ImageName.DemonBossFlame,
	frameInterval: 0.12,
	activeWindows: [[5, 6]],
	reach: 50,
	laneTolerance: 12,
	damage: 2,
	knockback: 44,
};

/**
 * Phase 1 swing and the cooldown between any golem swing. Later phases
 * pick among the punch, the eruption, and the flame burst.
 *
 * @type {EnemyAttackProfile}
 */
export const DEMON_BOSS_ATTACK = {
	attack: FLAME_GOLEM_PUNCH,
	cooldown: 2.5,
};
