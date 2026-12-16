import {
	KNIGHT_TEMPLAR_ATTACKS,
	TEMPLAR_CLEAVE_BACK_REACH,
} from "@src/config/attacks.js";
import {
	KNIGHT_TEMPLAR_BLOCK_PUSHBACK,
	KNIGHT_TEMPLAR_MAX_HEALTH,
	KNIGHT_TEMPLAR_MAX_STAMINA,
	KNIGHT_TEMPLAR_SPEED,
} from "@src/config/combat.js";
import { Direction, ImageName } from "@src/enums.js";
import Player from "./Player.js";

/** The heavier knight. More health, a slower walk, and a wide overhead cleave. */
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
		this.attacks = KNIGHT_TEMPLAR_ATTACKS;
		this.maxStamina = KNIGHT_TEMPLAR_MAX_STAMINA;
		this.stamina = this.maxStamina;
		this.blockPushback = KNIGHT_TEMPLAR_BLOCK_PUSHBACK;
		this.blockImage = ImageName.KnightTemplarBlock;
		this.swingPitch = 0.85;
		this.createStateMachine();
	}

	/**
	 * Widens the heavy cleave behind the templar, since the weapon arcs over
	 * its head. Light attacks use the normal forward band.
	 *
	 * @param {AttackDefinition} attack Attack being swung.
	 * @returns {CollisionRectangle} Area that hits targets whose feet are inside it.
	 */
	getAttackHitbox(attack) {
		const hitbox = super.getAttackHitbox(attack);

		if (attack !== this.attacks.heavy) {
			return hitbox;
		}

		const width = hitbox.width + TEMPLAR_CLEAVE_BACK_REACH;

		if (this.facing === Direction.Right) {
			return { ...hitbox, x: hitbox.x - TEMPLAR_CLEAVE_BACK_REACH, width };
		}

		return { ...hitbox, width };
	}
}
