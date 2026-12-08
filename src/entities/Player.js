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
import { KNIGHT_ATTACKS } from "@src/config/attacks.js";
import PlayerState from "@src/states/player/PlayerState.js";
import PlayerAttackState from "@src/states/player/PlayerAttackState.js";
import PlayerHeavyAttackState from "@src/states/player/PlayerHeavyAttackState.js";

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

	/** Light combo, heavy strike, and heavy cooldown.
	 * @type {AttackSet}
	 */
	attacks = KNIGHT_ATTACKS;

	/** @type {number} Seconds until K can be used again. 0 means ready. */
	heavyCooldown = 0;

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
			PlayerStateName.Attack,
			new PlayerAttackState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.HeavyAttack,
			new PlayerHeavyAttackState(this.services, this),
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
		this.heavyCooldown = Math.max(0, this.heavyCooldown - dt);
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

	/** @returns {PlayerState} The active state, which answers for hitboxes. */
	get state() {
		return /** @type {PlayerState} */ (this.stateMachine.currentState);
	}

	/** @returns {boolean} Whether the heavy attack is off cooldown. */
	get canHeavyAttack() {
		return this.heavyCooldown === 0;
	}

	/** @returns {number} Heavy cooldown progress from 0 (just used) to 1 (ready), for the HUD. */
	get heavyCooldownProgress() {
		return 1 - this.heavyCooldown / this.attacks.heavyCooldown;
	}

	/**
	 * Starts this class's heavy cooldown.
	 * @returns {void}
	 */
	startHeavyCooldown() {
		this.heavyCooldown = this.attacks.heavyCooldown;
	}

	/**
	 * Returns the lane band an attack covers: `reach` pixels in front of the
	 * body's center, and `laneTolerance` pixels above and below the feet.
	 * Subclasses override this to reshape their own swings.
	 *
	 * @param {AttackDefinition} attack Attack being swung.
	 * @returns {CollisionRectangle} Area that hits targets whose feet are inside it.
	 */
	getAttackHitbox(attack) {
		const hurtbox = this.getHurtbox();
		const centerX = hurtbox.x + hurtbox.width / 2;
		const x = this.facing === Direction.Right ? centerX : centerX - attack.reach;

		return {
			x,
			y: this.sortY - attack.laneTolerance,
			width: attack.reach,
			height: attack.laneTolerance * 2,
		};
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
	 * Reads WASD into a movement vector. Opposite keys cancel out, and a
	 * diagonal is scaled so it is not faster than a straight move.
	 *
	 * @returns {MovementInput} This frame's movement input.
	 */
	getMovementInput() {
		const { input } = this.services;
		let x = 0;
		let y = 0;

		if (input.isKeyHeld(Input.KEYS.A)) {
			x -= 1;
		}

		if (input.isKeyHeld(Input.KEYS.D)) {
			x += 1;
		}

		if (input.isKeyHeld(Input.KEYS.W)) {
			y -= 1;
		}

		if (input.isKeyHeld(Input.KEYS.S)) {
			y += 1;
		}

		if (x !== 0 && y !== 0) {
			x *= Math.SQRT1_2;
			y *= Math.SQRT1_2;
		}

		return { x, y };
	}

	/**
	 * Returns whether any movement is held.
	 *
	 * @param {MovementInput} movement Movement input to check.
	 * @returns {boolean} Whether the player is trying to move.
	 */
	isMoving(movement) {
		return movement.x !== 0 || movement.y !== 0;
	}

	/**
	 * Faces left or right when moving horizontally. Pure vertical movement
	 * keeps the current facing, since the sheets only face sideways.
	 *
	 * @param {MovementInput} movement Movement about to be applied.
	 * @returns {void}
	 */
	faceForMovement(movement) {
		if (movement.x < 0) {
			this.setFacing(Direction.Left);
		} else if (movement.x > 0) {
			this.setFacing(Direction.Right);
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
