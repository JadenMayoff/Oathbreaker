import Input from "@lib/Input.js";
import StateMachine from "@lib/StateMachine.js";
import {
	BLINK_INTERVAL,
	DAMAGE_COOLDOWN,
	KNIGHT_MAX_HEALTH,
	KNIGHT_SPEED,
} from "@src/config/combat.js";
import { Direction, ImageName, PlayerStateName } from "@src/enums.js";
import PlayerDeathState from "@src/states/player/PlayerDeathState.js";
import PlayerHurtState from "@src/states/player/PlayerHurtState.js";
import PlayerIdleState from "@src/states/player/PlayerIdleState.js";
import PlayerWalkState from "@src/states/player/PlayerWalkState.js";
import Actor from "./Actor.js";

/**
 * Shared movement, health, and sprite flipping for both playable knights.
 * Subclasses override stats and which strips to play, then build the machine.
 */
export default class Player extends Actor {
	/** @type {GameServices} */
	services;

	/** @type {number} */
	speed = KNIGHT_SPEED;

	/** @type {number} */
	health = KNIGHT_MAX_HEALTH;

	/** @type {number} */
	maxHealth = KNIGHT_MAX_HEALTH;

	/** @type {number} */
	damageCooldown = 0;

	/** @type {string} */
	idleImage = ImageName.KnightIdle;

	/** @type {string} */
	walkImage = ImageName.KnightWalk;

	/** @type {string} */
	hurtImage = ImageName.KnightHurt;

	/** @type {string} */
	deathImage = ImageName.KnightDeath;

	/** @type {StateMachine} */
	stateMachine = new StateMachine();

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 */
	constructor(services, x, y) {
		super(x, y);
		this.services = services;
	}

	/**
	 * Registers Idle, Walk, Hurt, and Death, then starts idle.
	 * Call this after a subclass has set its stats and strip names.
	 *
	 * @returns {void}
	 */
	createStateMachine() {
		this.stateMachine.add(
			PlayerStateName.Idle,
			new PlayerIdleState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Walk,
			new PlayerWalkState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Hurt,
			new PlayerHurtState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Death,
			new PlayerDeathState(this.services, this),
		);
		this.stateMachine.change(PlayerStateName.Idle, {});
	}

	/**
	 * Updates the active state and the invulnerability timer.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.damageCooldown = Math.max(0, this.damageCooldown - dt);
		this.stateMachine.update(dt);
	}

	/**
	 * Applies damage once per cooldown. At zero health the death strip holds.
	 *
	 * @param {number} amount Damage amount.
	 * @param {Vector} sourcePosition Position the hit came from.
	 * @returns {void}
	 */
	takeDamage(amount, sourcePosition) {
		if (this.isDead || this.damageCooldown > 0) {
			return;
		}

		const nextHealth = Math.max(0, this.health - amount);

		if (nextHealth === this.health) {
			return;
		}

		this.health = nextHealth;
		this.damageCooldown = DAMAGE_COOLDOWN;

		if (this.health === 0) {
			this.stateMachine.change(PlayerStateName.Death, {});
			return;
		}

		this.stateMachine.change(PlayerStateName.Hurt, { sourcePosition });
	}

	/** @returns {boolean} Whether health has reached zero. */
	get isDead() {
		return this.health === 0;
	}

	/**
	 * Blinks while invulnerable. A dead knight stays visible on the last frame.
	 *
	 * @returns {boolean} Whether to draw the knight this frame.
	 */
	get isVisible() {
		if (this.damageCooldown === 0 || this.isDead) {
			return true;
		}

		const elapsed = DAMAGE_COOLDOWN - this.damageCooldown;

		return Math.floor(elapsed / BLINK_INTERVAL) % 2 === 0;
	}

	/**
	 * Returns the held cardinal direction. Horizontal input wins, so A and D
	 * set facing even when W or S is held too.
	 *
	 * @returns {DirectionName | undefined} Held direction, if any.
	 */
	getHeldDirection() {
		const { input } = this.services;

		if (input.isKeyHeld(Input.KEYS.A)) {
			return Direction.Left;
		}

		if (input.isKeyHeld(Input.KEYS.D)) {
			return Direction.Right;
		}

		if (input.isKeyHeld(Input.KEYS.W)) {
			return Direction.Up;
		}

		if (input.isKeyHeld(Input.KEYS.S)) {
			return Direction.Down;
		}

		return undefined;
	}

	/**
	 * Faces left or right for a horizontal move, and leaves facing alone for
	 * a vertical one.
	 *
	 * @param {DirectionName} direction Direction about to be moved.
	 * @returns {void}
	 */
	faceForMovement(direction) {
		if (direction === Direction.Left || direction === Direction.Right) {
			this.setFacing(direction);
		}
	}

	/**
	 * Draws the active state when the knight is on a visible blink frame.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		if (this.isVisible) {
			this.stateMachine.render(context);
		}
	}
}
