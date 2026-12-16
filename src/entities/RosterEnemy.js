import Enemy from "./Enemy.js";

/** A lane enemy whose strips and stats come from the roster config. */
export default class RosterEnemy extends Enemy {
	/**
	 * Copies the definition onto this enemy, then starts it idle.
	 *
	 * @param {GameServices} services Browser and game services.
	 * @param {Player} player Knight this enemy walks toward.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 * @param {EnemyRosterDefinition} definition Strips and stats to copy.
	 */
	constructor(services, player, x, y, definition) {
		super(services, player, x, y);
		this.maxHealth = definition.maxHealth;
		this.health = this.maxHealth;
		this.speed = definition.speed;
		this.soulValue = definition.soulValue;
		this.idleImage = definition.idleImage;
		this.walkImage = definition.walkImage;
		this.hurtImage = definition.hurtImage;
		this.deathImage = definition.deathImage;
		this.attackProfile = definition.attackProfile;
		this.createStateMachine();
	}
}
