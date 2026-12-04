import {
	KNIGHT_TEMPLAR_MAX_HEALTH,
	KNIGHT_TEMPLAR_SPEED,
} from "@src/config/combat.js";
import { ImageName } from "@src/enums.js";
import Player from "./Player.js";

/** The heavier knight. More health and a slower walk than the default knight. */
export default class KnightTemplar extends Player {
	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 */
	constructor(services, x, y) {
		super(services, x, y);
		this.maxHealth = KNIGHT_TEMPLAR_MAX_HEALTH;
		this.health = this.maxHealth;
		this.speed = KNIGHT_TEMPLAR_SPEED;
		this.idleImage = ImageName.KnightTemplarIdle;
		this.walkImage = ImageName.KnightTemplarWalk;
		this.hurtImage = ImageName.KnightTemplarHurt;
		this.deathImage = ImageName.KnightTemplarDeath;
		this.createStateMachine();
	}
}
