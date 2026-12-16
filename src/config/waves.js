import ArmoredOrc from "@src/entities/ArmoredOrc.js";
import GreatswordSkeleton from "@src/entities/GreatswordSkeleton.js";
import RosterEnemy from "@src/entities/RosterEnemy.js";
import { EnemyRosterId, ScriptedEnemyId } from "@src/enums.js";
import { getEnemyRosterDefinition } from "./enemies.js";

/** Seconds between waves. The next wave starts when this runs out. */
export const WAVE_BREAK_SECONDS = 25;

/** Seconds a wave keeps its spawn window open. */
export const WAVE_SPAWN_SECONDS = 45;

/** Seconds between enemies while that window is open. */
export const WAVE_SPAWN_INTERVAL = 3;

/**
 * Open floor on the left and right of the courtyard, in spawn order.
 * A wave uses the first slots it needs.
 *
 * @type {readonly { readonly x: number, readonly y: number }[]}
 */
export const WAVE_SPAWN_SLOTS = [
	{ x: 96, y: 344 },
	{ x: 920, y: 344 },
	{ x: 180, y: 344 },
	{ x: 836, y: 344 },
	{ x: 264, y: 384 },
	{ x: 752, y: 384 },
	{ x: 320, y: 432 },
];

/**
 * Enemy ids for each wave, in spawn-slot order. Adding or removing an entry
 * changes how many waves the arena plays.
 *
 * @type {readonly (readonly string[])[]}
 */
export const WAVES = [
	[
		EnemyRosterId.Bat,
		EnemyRosterId.Bat,
		EnemyRosterId.Skeleton,
		EnemyRosterId.Orc,
	],
	[
		EnemyRosterId.Orc,
		EnemyRosterId.Skeleton,
		EnemyRosterId.ArmoredSkeleton,
		EnemyRosterId.OrcRider,
		ScriptedEnemyId.GreatswordSkeleton,
	],
	[
		EnemyRosterId.EliteOrc,
		EnemyRosterId.Werewolf,
		EnemyRosterId.Necromancer,
		ScriptedEnemyId.ArmoredOrc,
		EnemyRosterId.Hellhound,
	],
	[
		EnemyRosterId.Werebear,
		EnemyRosterId.BlackKnightA,
		EnemyRosterId.BloodMonsterA,
		EnemyRosterId.BloodMonsterB,
		EnemyRosterId.DemonA,
		EnemyRosterId.DemonessA,
	],
	[
		EnemyRosterId.Minotaur,
		EnemyRosterId.DemonB,
		EnemyRosterId.DemonC,
		EnemyRosterId.DemonD,
		EnemyRosterId.DemonE,
		EnemyRosterId.DemonessB,
		EnemyRosterId.EliteOrc,
	],
];

/**
 * Phase 3 adds, wave 4 then wave 5, in that order. The list repeats.
 *
 * @type {readonly string[]}
 */
export const BOSS_ADD_IDS = [...(WAVES[3] ?? []), ...(WAVES[4] ?? [])];

/**
 * Spawns one wave member. Roster ids use RosterEnemy. The greatsword
 * skeleton and the armored orc keep their own classes.
 *
 * @param {GameServices} services Browser and game services.
 * @param {Player} player Knight this enemy walks toward.
 * @param {string} id EnemyRosterId or ScriptedEnemyId value.
 * @param {number} x Initial horizontal position.
 * @param {number} y Initial vertical position.
 * @returns {Enemy}
 */
export function createWaveEnemy(services, player, id, x, y) {
	if (id === ScriptedEnemyId.GreatswordSkeleton) {
		return new GreatswordSkeleton(services, player, x, y);
	}

	if (id === ScriptedEnemyId.ArmoredOrc) {
		return new ArmoredOrc(services, player, x, y);
	}

	return new RosterEnemy(services, player, x, y, getEnemyRosterDefinition(id));
}
