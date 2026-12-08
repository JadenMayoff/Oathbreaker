import { DEMON_BOSS_ATTACK } from "@src/config/attacks.js";
import { DEMON_BOSS_MAX_HEALTH, DEMON_BOSS_SPEED } from "@src/config/combat.js";
import { DEMON_BOSS_SOULS } from "@src/config/upgrades.js";
import { ImageName } from "@src/enums.js";
import Enemy from "./Enemy.js";

/**
 * The arena boss. This pass uses the Flame Golem strips and the shared lane
 * walk. Phase changes are not implemented yet.
 */
export default class DemonBoss extends Enemy {
	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {Player} player Knight the boss walks toward.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 */
	constructor(services, player, x, y) {
		super(services, player, x, y);
		this.maxHealth = DEMON_BOSS_MAX_HEALTH;
		this.health = this.maxHealth;
		this.speed = DEMON_BOSS_SPEED;
		this.idleImage = ImageName.DemonBossIdle;
		this.walkImage = ImageName.DemonBossWalk;
		this.hurtImage = ImageName.DemonBossHurt;
		this.deathImage = ImageName.DemonBossDeath;
		this.attackProfile = DEMON_BOSS_ATTACK;
		this.soulValue = DEMON_BOSS_SOULS;
		this.createStateMachine();
	}
}
