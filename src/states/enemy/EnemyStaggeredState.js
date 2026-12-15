import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import {
	BLOCK_PUSHBACK_SPEED,
	HURT_FRAME_INTERVAL,
	STAGGER_DURATION,
	STAGGER_KNOCKBACK,
} from "@src/config/combat.js";
import { Direction, EnemyStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import EnemyState from "./EnemyState.js";

/**
 * The opening after a parry. The enemy stumbles back, holds its hurt pose,
 * and cannot attack until the stagger ends. Enemy.takeDamage keeps it here
 * when it is hit, so the whole opening can be punished.
 *
 * @extends {EnemyState<HurtStateProps>}
 */
export default class EnemyStaggeredState extends EnemyState {
	/** @type {Sprite[]} */
	staggerFrames;

	/** @type {Facing} */
	direction = Direction.Right;

	/** @type {number} Pixels of stumble still to slide. */
	slideRemaining = 0;

	/**
	 * @param {GameServices} game 
	 * @param {Enemy} enemy 
	 */
	constructor(game, enemy) {
		super(game, enemy);
		this.staggerFrames = loadStrip(game.images.get(enemy.hurtImage));
	}

	/**
	 * Starts the stumble away from the parrying knight and schedules recovery.
	 * @param {HurtStateProps} props Where the parry came from.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.direction =
			props.sourcePosition.x < this.enemy.position.x
				? Direction.Right
				: Direction.Left;
		this.slideRemaining = STAGGER_KNOCKBACK;
		this.animation = new Animation(this.staggerFrames, HURT_FRAME_INTERVAL, 1);
		this.timer.after(STAGGER_DURATION, () => {
			this.enemy.stateMachine.change(EnemyStateName.Idle, {});
		});
	}

	/**
	 * Slides out the stumble, stopping at walls, then holds the pose.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		if (this.slideRemaining <= 0) {
			return;
		}

		const step = Math.min(this.slideRemaining, BLOCK_PUSHBACK_SPEED * dt);
		const moved = this.enemy.move(this.direction, step);

		this.slideRemaining = moved < step ? 0 : this.slideRemaining - step;
	}
}