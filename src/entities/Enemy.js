import StateMachine from "@lib/StateMachine.js";
import {
	ENEMY_DAMAGE_COOLDOWN,
	KNOCKBACK_DISTANCE,
	LANE_ALIGN_DISTANCE,
} from "@src/config/combat.js";
import { Direction, EnemyStateName, ImageName } from "@src/enums.js";
import EnemyDeathState from "@src/states/enemy/EnemyDeathState.js";
import EnemyHurtState from "@src/states/enemy/EnemyHurtState.js";
import EnemyIdleState from "@src/states/enemy/EnemyIdleState.js";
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
			EnemyStateName.Hurt,
			new EnemyHurtState(this.services, this),
		);
		this.stateMachine.add(
			EnemyStateName.Death,
			new EnemyDeathState(this.services, this),
		);

		const direction = this.getLaneDirection();

		if (direction) {
			this.setFacing(direction);
		}

		this.stateMachine.change(EnemyStateName.Idle, {});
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
	 * Returns left or right toward the player, or undefined when already lined up.
	 * Vertical distance is ignored, so enemies stay on their spawn row.
	 *
	 * @returns {Facing | undefined} Horizontal direction toward the player.
	 */
	getLaneDirection() {
		const dx = this.player.position.x - this.position.x;

		if (Math.abs(dx) <= LANE_ALIGN_DISTANCE) {
			return undefined;
		}

		return dx < 0 ? Direction.Left : Direction.Right;
	}

	/**
	 * Applies damage and pushes the enemy away from the hit. At zero health
	 * the death strip holds.
	 *
	 * @param {number} amount Damage amount.
	 * @param {Vector} sourcePosition Position the hit came from.
	 * @param {number} [knockback=KNOCKBACK_DISTANCE] Pixels to slide away.
	 * @returns {void}
	 */
	takeDamage(amount, sourcePosition, knockback = KNOCKBACK_DISTANCE) {
		if (this.isDead || this.damageCooldown > 0) {
			return;
		}

		const nextHealth = Math.max(0, this.health - amount);

		if (nextHealth === this.health) {
			return;
		}

		this.health = nextHealth;
		this.damageCooldown = ENEMY_DAMAGE_COOLDOWN;

		if (this.health === 0) {
			this.stateMachine.change(EnemyStateName.Death, {});
			return;
		}

		this.stateMachine.change(EnemyStateName.Hurt, {
			sourcePosition,
			knockback,
		});
	}

	/** @returns {boolean} Whether health has reached zero. */
	get isDead() {
		return this.health === 0;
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
