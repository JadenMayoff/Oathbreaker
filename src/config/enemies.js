import { EnemyRosterId, ImageName } from "@src/enums.js";

/** Same vertical slack the skeleton and the armored orc already use. */
const LANE_TOLERANCE = 10;

/**
 * Shared health, speed, and swing numbers for one group of roster enemies.
 *
 * @typedef {Object} EnemyTier
 * @property {number} maxHealth
 * @property {number} speed Pixels per second.
 * @property {number} soulValue
 * @property {number} damage
 * @property {number} reach
 * @property {number} knockback
 * @property {number} cooldown Seconds between attacks.
 * @property {number} frameInterval Seconds each attack frame is shown.
 */

/**
 * Strip names for one roster enemy.
 *
 * @typedef {Object} EnemyRosterStrips
 * @property {string} idle ImageName of the idle strip.
 * @property {string} walk ImageName of the walk strip.
 * @property {string} hurt ImageName of the hurt strip.
 * @property {string} death ImageName of the death strip.
 * @property {string} attack ImageName of the attack strip.
 * @property {number} attackFrames Frames in the attack strip. Sheet width divided by 100.
 */

/** Light and fast. */
const SWARM = {
	maxHealth: 3,
	speed: 78,
	soulValue: 4,
	damage: 1,
	reach: 22,
	knockback: 12,
	cooldown: 1.2,
	frameInterval: 0.08,
};

/** A step quicker than the greatsword skeleton. */
const SOLDIER = {
	maxHealth: 4,
	speed: 64,
	soulValue: 6,
	damage: 1,
	reach: 28,
	knockback: 18,
	cooldown: 1.5,
	frameInterval: 0.09,
};

/** Slow and heavy, close to the armored orc. */
const BRUTE = {
	maxHealth: 7,
	speed: 46,
	soulValue: 10,
	damage: 2,
	reach: 32,
	knockback: 28,
	cooldown: 2,
	frameInterval: 0.1,
};

/** The toughest roster enemy. */
const CHAMPION = {
	maxHealth: 10,
	speed: 40,
	soulValue: 14,
	damage: 2,
	reach: 36,
	knockback: 34,
	cooldown: 2.2,
	frameInterval: 0.11,
};

/**
 * Builds the one swing for a roster enemy. The hitbox is live on the last
 * two frames of the attack strip.
 *
 * @param {string} image ImageName of the attack strip.
 * @param {number} frameCount Frames in that strip.
 * @param {EnemyTier} tier Damage, reach, and timing for this enemy's group.
 * @returns {EnemyAttackProfile}
 */
function meleeAttack(image, frameCount, tier) {
	if (frameCount < 2) {
		throw new Error(`Attack strip ${image} needs at least two frames.`);
	}

	const lastFrame = frameCount - 1;

	return {
		attack: {
			image,
			frameInterval: tier.frameInterval,
			activeWindows: [[lastFrame - 1, lastFrame]],
			reach: tier.reach,
			laneTolerance: LANE_TOLERANCE,
			damage: tier.damage,
			knockback: tier.knockback,
		},
		cooldown: tier.cooldown,
	};
}

/**
 * @param {string} id EnemyRosterId value.
 * @param {EnemyTier} tier Shared stats for this enemy's group.
 * @param {EnemyRosterStrips} strips Image names and the attack frame count.
 * @returns {EnemyRosterDefinition}
 */
function defineEnemy(id, tier, strips) {
	return {
		id,
		maxHealth: tier.maxHealth,
		speed: tier.speed,
		soulValue: tier.soulValue,
		idleImage: strips.idle,
		walkImage: strips.walk,
		hurtImage: strips.hurt,
		deathImage: strips.death,
		attackProfile: meleeAttack(strips.attack, strips.attackFrames, tier),
	};
}

/**
 * Every roster enemy, keyed by EnemyRosterId. The bat and blood monster B
 * reuse their Flying strip for idle and walk.
 *
 * @type {Readonly<Record<string, EnemyRosterDefinition>>}
 */
export const ENEMY_ROSTER = {
	[EnemyRosterId.Bat]: defineEnemy(EnemyRosterId.Bat, SWARM, {
		idle: ImageName.BatFlying,
		walk: ImageName.BatFlying,
		hurt: ImageName.BatHurt,
		death: ImageName.BatDeath,
		attack: ImageName.BatAttack,
		attackFrames: 6,
	}),
	[EnemyRosterId.Skeleton]: defineEnemy(EnemyRosterId.Skeleton, SWARM, {
		idle: ImageName.SkeletonIdle,
		walk: ImageName.SkeletonWalk,
		hurt: ImageName.SkeletonHurt,
		death: ImageName.SkeletonDeath,
		attack: ImageName.SkeletonAttack,
		attackFrames: 6,
	}),
	[EnemyRosterId.Orc]: defineEnemy(EnemyRosterId.Orc, SWARM, {
		idle: ImageName.OrcIdle,
		walk: ImageName.OrcWalk,
		hurt: ImageName.OrcHurt,
		death: ImageName.OrcDeath,
		attack: ImageName.OrcAttack,
		attackFrames: 6,
	}),
	[EnemyRosterId.ArmoredSkeleton]: defineEnemy(
		EnemyRosterId.ArmoredSkeleton,
		SOLDIER,
		{
			idle: ImageName.ArmoredSkeletonIdle,
			walk: ImageName.ArmoredSkeletonWalk,
			hurt: ImageName.ArmoredSkeletonHurt,
			death: ImageName.ArmoredSkeletonDeath,
			attack: ImageName.ArmoredSkeletonAttack,
			attackFrames: 8,
		},
	),
	[EnemyRosterId.OrcRider]: defineEnemy(EnemyRosterId.OrcRider, SOLDIER, {
		idle: ImageName.OrcRiderIdle,
		walk: ImageName.OrcRiderWalk,
		hurt: ImageName.OrcRiderHurt,
		death: ImageName.OrcRiderDeath,
		attack: ImageName.OrcRiderAttack,
		attackFrames: 8,
	}),
	[EnemyRosterId.Werewolf]: defineEnemy(EnemyRosterId.Werewolf, SOLDIER, {
		idle: ImageName.WerewolfIdle,
		walk: ImageName.WerewolfWalk,
		hurt: ImageName.WerewolfHurt,
		death: ImageName.WerewolfDeath,
		attack: ImageName.WerewolfAttack,
		attackFrames: 9,
	}),
	[EnemyRosterId.Necromancer]: defineEnemy(EnemyRosterId.Necromancer, SOLDIER, {
		idle: ImageName.NecromancerIdle,
		walk: ImageName.NecromancerWalk,
		hurt: ImageName.NecromancerHurt,
		death: ImageName.NecromancerDeath,
		attack: ImageName.NecromancerAttack,
		attackFrames: 9,
	}),
	[EnemyRosterId.Hellhound]: defineEnemy(EnemyRosterId.Hellhound, SOLDIER, {
		idle: ImageName.HellhoundIdle,
		walk: ImageName.HellhoundWalk,
		hurt: ImageName.HellhoundHurt,
		death: ImageName.HellhoundDeath,
		attack: ImageName.HellhoundAttack,
		attackFrames: 8,
	}),
	[EnemyRosterId.DemonA]: defineEnemy(EnemyRosterId.DemonA, SOLDIER, {
		idle: ImageName.DemonAIdle,
		walk: ImageName.DemonAWalk,
		hurt: ImageName.DemonAHurt,
		death: ImageName.DemonADeath,
		attack: ImageName.DemonAAttack,
		attackFrames: 7,
	}),
	[EnemyRosterId.DemonB]: defineEnemy(EnemyRosterId.DemonB, SOLDIER, {
		idle: ImageName.DemonBIdle,
		walk: ImageName.DemonBWalk,
		hurt: ImageName.DemonBHurt,
		death: ImageName.DemonBDeath,
		attack: ImageName.DemonBAttack,
		attackFrames: 9,
	}),
	[EnemyRosterId.DemonC]: defineEnemy(EnemyRosterId.DemonC, SOLDIER, {
		idle: ImageName.DemonCIdle,
		walk: ImageName.DemonCWalk,
		hurt: ImageName.DemonCHurt,
		death: ImageName.DemonCDeath,
		attack: ImageName.DemonCAttack,
		attackFrames: 6,
	}),
	[EnemyRosterId.EliteOrc]: defineEnemy(EnemyRosterId.EliteOrc, BRUTE, {
		idle: ImageName.EliteOrcIdle,
		walk: ImageName.EliteOrcWalk,
		hurt: ImageName.EliteOrcHurt,
		death: ImageName.EliteOrcDeath,
		attack: ImageName.EliteOrcAttack,
		attackFrames: 7,
	}),
	[EnemyRosterId.Werebear]: defineEnemy(EnemyRosterId.Werebear, BRUTE, {
		idle: ImageName.WerebearIdle,
		walk: ImageName.WerebearWalk,
		hurt: ImageName.WerebearHurt,
		death: ImageName.WerebearDeath,
		attack: ImageName.WerebearAttack,
		attackFrames: 9,
	}),
	[EnemyRosterId.BlackKnightA]: defineEnemy(EnemyRosterId.BlackKnightA, BRUTE, {
		idle: ImageName.BlackKnightAIdle,
		walk: ImageName.BlackKnightAWalk,
		hurt: ImageName.BlackKnightAHurt,
		death: ImageName.BlackKnightADeath,
		attack: ImageName.BlackKnightAAttack,
		attackFrames: 16,
	}),
	[EnemyRosterId.BloodMonsterA]: defineEnemy(
		EnemyRosterId.BloodMonsterA,
		BRUTE,
		{
			idle: ImageName.BloodMonsterAIdle,
			walk: ImageName.BloodMonsterAWalk,
			hurt: ImageName.BloodMonsterAHurt,
			death: ImageName.BloodMonsterADeath,
			attack: ImageName.BloodMonsterAAttack,
			attackFrames: 8,
		},
	),
	[EnemyRosterId.BloodMonsterB]: defineEnemy(
		EnemyRosterId.BloodMonsterB,
		BRUTE,
		{
			idle: ImageName.BloodMonsterBFlying,
			walk: ImageName.BloodMonsterBFlying,
			hurt: ImageName.BloodMonsterBHurt,
			death: ImageName.BloodMonsterBDeath,
			attack: ImageName.BloodMonsterBAttack,
			attackFrames: 8,
		},
	),
	[EnemyRosterId.DemonD]: defineEnemy(EnemyRosterId.DemonD, BRUTE, {
		idle: ImageName.DemonDIdle,
		walk: ImageName.DemonDWalk,
		hurt: ImageName.DemonDHurt,
		death: ImageName.DemonDDeath,
		attack: ImageName.DemonDAttack,
		attackFrames: 11,
	}),
	[EnemyRosterId.DemonE]: defineEnemy(EnemyRosterId.DemonE, BRUTE, {
		idle: ImageName.DemonEIdle,
		walk: ImageName.DemonEWalk,
		hurt: ImageName.DemonEHurt,
		death: ImageName.DemonEDeath,
		attack: ImageName.DemonEAttack,
		attackFrames: 8,
	}),
	[EnemyRosterId.DemonessA]: defineEnemy(EnemyRosterId.DemonessA, BRUTE, {
		idle: ImageName.DemonessAIdle,
		walk: ImageName.DemonessAWalk,
		hurt: ImageName.DemonessAHurt,
		death: ImageName.DemonessADeath,
		attack: ImageName.DemonessAAttack,
		attackFrames: 9,
	}),
	[EnemyRosterId.DemonessB]: defineEnemy(EnemyRosterId.DemonessB, BRUTE, {
		idle: ImageName.DemonessBIdle,
		walk: ImageName.DemonessBWalk,
		hurt: ImageName.DemonessBHurt,
		death: ImageName.DemonessBDeath,
		attack: ImageName.DemonessBAttack,
		attackFrames: 8,
	}),
	[EnemyRosterId.Minotaur]: defineEnemy(EnemyRosterId.Minotaur, CHAMPION, {
		idle: ImageName.MinotaurIdle,
		walk: ImageName.MinotaurWalk,
		hurt: ImageName.MinotaurHurt,
		death: ImageName.MinotaurDeath,
		attack: ImageName.MinotaurAttack,
		attackFrames: 8,
	}),
};

/**
 * Looks up one roster enemy.
 *
 * @param {string} id EnemyRosterId value.
 * @returns {EnemyRosterDefinition}
 */
export function getEnemyRosterDefinition(id) {
	const definition = ENEMY_ROSTER[id];

	if (!definition) {
		throw new Error(`Unknown enemy roster id: ${id}`);
	}

	return definition;
}
