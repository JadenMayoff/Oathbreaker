import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { EnemyStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import EnemyState from "./EnemyState.js";

/**
 * Plays the enemy's attack: a readable windup, a short window where the
 * hitbox is live, then recovery. Each window can hit the player once.
 * Facing is locked when the attack starts, so the player can sidestep
 * out of the lane during the windup.
 */
export default class EnemyAttackState extends EnemyState {
	/** @type {Sprite[]} */
	attackFrames;

	/** @type {number} Index of the live window in the attack, or -1. */
	activeWindow = -1;

	/** @type {boolean} Whether the live window already hit the player. */
	hasHit = false;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Enemy} enemy Enemy that owns this state.
	 */
	constructor(game, enemy) {
		super(game, enemy);
		this.attackFrames = loadStrip(
			game.images.get(enemy.attackProfile.attack.image),
		);
	}

	/** @returns {AttackDefinition} This enemy's attack. */
	get attack() {
		return this.enemy.attackProfile.attack;
	}

	/**
	 * Faces the player, starts the cooldown, and plays the swing once.
	 * Starting the cooldown here means an interrupted attack still waits.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.enemy.facePlayer();
		this.enemy.startAttackCooldown();
		this.activeWindow = -1;
		this.hasHit = false;
		this.animation = new Animation(
			this.attackFrames,
			this.attack.frameInterval,
			1,
		);
	}

	/**
	 * Tracks the live window, then returns to idle when the swing ends.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		const animation = this.animation;

		if (!animation) {
			return;
		}

		const frame = animation.currentFrame;
		const index = this.attack.activeWindows.findIndex(
			([first, last]) => frame >= first && frame <= last,
		);

		if (index !== -1 && index !== this.activeWindow) {
			this.hasHit = false;
		}

		this.activeWindow = index;

		if (animation.isDone()) {
			this.enemy.stateMachine.change(EnemyStateName.Idle, {});
		}
	}

	/**
	 * Returns whether the attack is still in its windup. The parry will
	 * use this to read the telegraph.
	 *
	 * @returns {boolean} Whether the first hit frame has not started yet.
	 */
	get isWindingUp() {
		const frame = this.animation?.currentFrame ?? 0;

		return frame < this.attack.activeWindows[0][0];
	}

	/**
	 * Returns the swing's lane band while a window is live and unused.
	 *
	 * @returns {CollisionRectangle | undefined} Active hitbox, if any.
	 */
	getHitbox() {
		if (this.activeWindow === -1 || this.hasHit) {
			return undefined;
		}

		return this.enemy.getAttackHitbox(this.attack);
	}

	/** @returns {AttackDefinition} Attack being swung. */
	get currentAttack() {
		return this.attack;
	}

	/** @returns {boolean} Whether this window can still hit the player. */
	canHit() {
		return !this.hasHit;
	}

	/**
	 * Uses up this window's hit.
	 *
	 * @returns {void}
	 */
	confirmHit() {
		this.hasHit = true;
	}
}
