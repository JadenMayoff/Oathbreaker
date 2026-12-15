import { KNIGHT_ATTACKS } from "@src/config/attacks.js";
import {
	KNIGHT_BLOCK_PUSHBACK,
	KNIGHT_MAX_HEALTH,
	KNIGHT_MAX_STAMINA,
	KNIGHT_SPEED,
} from "@src/config/combat.js";
import { ImageName } from "@src/enums.js";
import Player from "./Player.js";

/** The default knight. Faster, with less health than the templar. */
export default class Knight extends Player {
	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 */
	constructor(services, x, y) {
		super(services, x, y);
		this.maxHealth = KNIGHT_MAX_HEALTH;
		this.health = this.maxHealth;
		this.speed = KNIGHT_SPEED;
		this.idleImage = ImageName.KnightIdle;
		this.walkImage = ImageName.KnightWalk;
		this.hurtImage = ImageName.KnightHurt;
		this.deathImage = ImageName.KnightDeath;
		this.attacks = KNIGHT_ATTACKS;
		this.maxStamina = KNIGHT_MAX_STAMINA;
		this.stamina = this.maxStamina;
		this.blockPushback = KNIGHT_BLOCK_PUSHBACK;
		this.blockImage = ImageName.KnightBlock;
		this.createStateMachine();
	}
}
