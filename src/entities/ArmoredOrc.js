import { ARMORED_ORC_ATTACK } from "@src/config/attacks.js";
import {
	ARMORED_ORC_MAX_HEALTH,
	ARMORED_ORC_SPEED,
} from "@src/config/combat.js";
import { ARMORED_ORC_SOULS } from "@src/config/upgrades.js";
import { ImageName } from "@src/enums.js";
import Enemy from "./Enemy.js";

/** A slower, tougher lane enemy. */
export default class ArmoredOrc extends Enemy {
	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {Player} player Knight this orc walks toward.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 */
	constructor(services, player, x, y) {
		super(services, player, x, y);
		this.maxHealth = ARMORED_ORC_MAX_HEALTH;
		this.health = this.maxHealth;
		this.speed = ARMORED_ORC_SPEED;
		this.idleImage = ImageName.ArmoredOrcIdle;
		this.walkImage = ImageName.ArmoredOrcWalk;
		this.hurtImage = ImageName.ArmoredOrcHurt;
		this.deathImage = ImageName.ArmoredOrcDeath;
		this.attackProfile = ARMORED_ORC_ATTACK;
		this.soulValue = ARMORED_ORC_SOULS;
		this.createStateMachine();
	}
}
