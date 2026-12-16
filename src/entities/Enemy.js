import { getRandomNumber } from "@lib/Random.js";
import StateMachine from "@lib/StateMachine.js";
import Vector from "@lib/Vector.js";
import { GREATSWORD_SKELETON_ATTACK } from "@src/config/attacks.js";
import {
	ENEMY_ARRIVE_DISTANCE,
	ENEMY_DAMAGE_COOLDOWN,
	ENEMY_FIRST_ATTACK_DELAY_MAX,
	ENEMY_FIRST_ATTACK_DELAY_MIN,
	ENEMY_STANDOFF_MARGIN,
	HURTBOX_WIDTH,
	KNOCKBACK_DISTANCE,
	LANE_ALIGN_DISTANCE,
	STAGGER_DAMAGE_MULTIPLIER,
} from "@src/config/combat.js";
import { Direction, EnemyStateName, ImageName } from "@src/enums.js";
import EnemyAttackState from "@src/states/enemy/EnemyAttackState.js";
import EnemyDeathState from "@src/states/enemy/EnemyDeathState.js";
import EnemyHurtState from "@src/states/enemy/EnemyHurtState.js";
import EnemyIdleState from "@src/states/enemy/EnemyIdleState.js";
import EnemyStaggeredState from "@src/states/enemy/EnemyStaggeredState.js";
import EnemyState from "@src/states/enemy/EnemyState.js";
import EnemyWalkState from "@src/states/enemy/EnemyWalkState.js";
import Actor from "./Actor.js";

/**
 * Shared health, lane walk, and hurt logic for arena enemies and the boss.
 * Subclasses override stats and strips, then build the machine.
 */
export default class Enemy extends Actor {
	/** @type {GameServices} */
	services;

	/** @type {Player} */
	player;

	/** @type {number} */
	speed = 0;

	/** @type {number} */
	health = 1;

	/** @type {number} */
	maxHealth = 1;

	/** @type {number} Souls spawned the first time this enemy dies. */
	soulValue = 0;

	/** @type {boolean} Whether that soul has already been spawned. */
	soulDropped = false;

	/** @type {number} */
	damageCooldown = 0;

	/** @type {string} */
	idleImage = ImageName.GreatswordSkeletonIdle;

	/** @type {string} */
	walkImage = ImageName.GreatswordSkeletonWalk;

	/** @type {string} */
	hurtImage = ImageName.GreatswordSkeletonHurt;

	/** @type {string} */
	deathImage = ImageName.GreatswordSkeletonDeath;

	/** The attack this enemy uses, subclasses will swap in their own
	 * @type {EnemyAttackProfile}
	 */
	attackProfile = GREATSWORD_SKELETON_ATTACK;

	/** @type {number} Seconds until the next attack can start. */
	attackCooldown = getRandomNumber(
		ENEMY_FIRST_ATTACK_DELAY_MIN,
		ENEMY_FIRST_ATTACK_DELAY_MAX,
	);

	/** @type {StateMachine} */
	stateMachine = new StateMachine();

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {Player} player Knight this enemy walks toward.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 */
	constructor(services, player, x, y) {
		super(x, y);
		this.services = services;
		this.player = player;
	}

	/**
	 * Registers Idle, Walk, Hurt, and Death, faces the player, then starts idle.
	 * Call this after a subclass has set its stats and strip names.
	 *
	 * @returns {void}
	 */
	createStateMachine() {
		this.stateMachine.add(
			EnemyStateName.Idle,
			new EnemyIdleState(this.services, this),
		);
		this.stateMachine.add(
			EnemyStateName.Walk,
			new EnemyWalkState(this.services, this),
		);
		this.stateMachine.add(
			EnemyStateName.Attack,
			new EnemyAttackState(this.services, this),
		);
		this.stateMachine.add(
			EnemyStateName.Hurt,
			new EnemyHurtState(this.services, this),
		);
		this.stateMachine.add(
			EnemyStateName.Staggered,
			new EnemyStaggeredState(this.services, this),
		);
		this.stateMachine.add(
			EnemyStateName.Death,
			new EnemyDeathState(this.services, this),
		);

		this.facePlayer();
		this.stateMachine.change(EnemyStateName.Idle, {});
	}

	/** Updates the active state and the damage and attack timers.
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.updateHitFlash(dt);
		this.damageCooldown = Math.max(0, this.damageCooldown - dt);
		this.attackCooldown = Math.max(0, this.attackCooldown - dt);
		this.stateMachine.update(dt);
	}

	/**
	 * Applies damage and pushes the enemy away from the hit. At zero health
	 * the death strip holds. Staggered enemy takes more danage
	 *
	 * @param {number} amount Damage amount
	 * @param {Vector} sourcePosition Position the hit came from
	 * @param {number} [knockback=KNOCKBACK_DISTANCE] Pixels to slide away
	 * @returns {boolean} if the hit did dmg
	 */
	takeDamage(amount, sourcePosition, knockback = KNOCKBACK_DISTANCE) {
		if (this.isDead || this.damageCooldown > 0) {
			return false;
		}

		const isStaggered = this.state instanceof EnemyStaggeredState;
		const damage = isStaggered ? amount * STAGGER_DAMAGE_MULTIPLIER : amount;
		const nextHealth = Math.max(0, this.health - damage);

		if (nextHealth === this.health) {
			return false;
		}

		this.health = nextHealth;
		this.damageCooldown = ENEMY_DAMAGE_COOLDOWN;
		this.flash();
		this.onHealthChanged();

		if (this.health === 0) {
			this.stateMachine.change(EnemyStateName.Death, {});
			return true;
		}

		if (!isStaggered && this.flinchesFromHit()) {
			this.stateMachine.change(EnemyStateName.Hurt, {
				sourcePosition,
				knockback,
			});
		}

		return true;
	}

	/**
	 * Returns whether a damaging hit should leave the current action.
	 * A parry still staggers, and death still interrupts.
	 *
	 * @returns {boolean} Whether this hit plays the hurt strip.
	 */
	flinchesFromHit() {
		return true;
	}

	/**
	 * Runs after a hit changes health, including the hit that kills.
	 *
	 * @returns {void}
	 */
	onHealthChanged() {}

	/**
	 * Interrupts whatever the enemy is doing and leaves it open after a parry.
	 * @param {Vector} sourcePosition Position of the knight that parried.
	 * @returns {void}
	 */
	stagger(sourcePosition) {
		if (this.isDead) {
			return;
		}

		this.flash();
		this.stateMachine.change(EnemyStateName.Staggered, { sourcePosition });
	}

	/** @returns {boolean} Whether health has reached zero. */
	get isDead() {
		return this.health === 0;
	}

	/** @returns {EnemyState} The active state, which answers for hitboxes. */
	get state() {
		return /** @type {EnemyState} */ (this.stateMachine.currentState);
	}

	/** @returns {boolean} Whether an attack can start now. */
	get canAttack() {
		return this.attackCooldown === 0 && !this.player.isDead;
	}

	/**
	 * Returns the swing to play. The golem swaps this once a phase opens
	 * more than the punch.
	 *
	 * @returns {AttackDefinition} Swing to load.
	 */
	chooseAttack() {
		return this.attackProfile.attack;
	}

	/**
	 * Starts the wait before the next attack.
	 *
	 * @returns {void}
	 */
	startAttackCooldown() {
		this.attackCooldown = this.attackProfile.cooldown;
	}

	/**
	 * How far from the player's center this enemy stands to attack: just
	 * inside its reach plus half the player's body.
	 *
	 * @returns {number} Horizontal distance in pixels.
	 */
	get standoffDistance() {
		return (
			this.attackProfile.attack.reach +
			HURTBOX_WIDTH / 2 -
			ENEMY_STANDOFF_MARGIN
		);
	}

	/**
	 * Returns the frame position to attack from: beside the player on the
	 * side this enemy is already on, at the player's Y. If that side is
	 * past the arena wall, it uses the other side.
	 *
	 * @returns {Vector} Target frame position.
	 */
	getAttackSlot() {
		const side = this.position.x < this.player.position.x ? -1 : 1;
		const preferred = new Vector(
			this.player.position.x + side * this.standoffDistance,
			this.player.position.y,
		);

		if (this.canOccupy(preferred)) {
			return preferred;
		}

		return new Vector(
			this.player.position.x - side * this.standoffDistance,
			this.player.position.y,
		);
	}

	/**
	 * Returns how far the attack slot is from this enemy.
	 *
	 * @returns {{ dx: number; dy: number }} Offset to the slot in pixels.
	 */
	getOffsetToSlot() {
		const slot = this.getAttackSlot();

		return {
			dx: slot.x - this.position.x,
			dy: slot.y - this.position.y,
		};
	}

	/**
	 * Returns whether this enemy is close enough to its slot to attack. The
	 * walk state uses a tighter distance to stop, so it does not jitter
	 * between idle and walk.
	 *
	 * @param {number} [tolerance=LANE_ALIGN_DISTANCE] Allowed pixels on each axis.
	 * @returns {boolean} Whether it is lined up beside the player.
	 */
	isInAttackPosition(tolerance = LANE_ALIGN_DISTANCE) {
		const { dx, dy } = this.getOffsetToSlot();

		return Math.abs(dx) <= tolerance && Math.abs(dy) <= tolerance;
	}

	/**
	 * Returns whether this enemy has reached its slot and should stop walking.
	 *
	 * @returns {boolean} Whether it is within the arrive distance.
	 */
	hasArrivedAtSlot() {
		return this.isInAttackPosition(ENEMY_ARRIVE_DISTANCE);
	}

	/**
	 * Turns left or right toward the player.
	 *
	 * @returns {void}
	 */
	facePlayer() {
		this.setFacing(
			this.player.position.x < this.position.x
				? Direction.Left
				: Direction.Right,
		);
	}

	/**
	 * Draws the active state.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.stateMachine.render(context);
	}
}
