import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import {
	HURT_FRAME_INTERVAL,
	KNOCKBACK_DISTANCE,
	KNOCKBACK_DURATION,
} from "@src/config/combat.js";
import { Direction, EnemyStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import EnemyState from "./EnemyState.js";

/**
 * Picks the direction away from a damage source.
 *
 * @param {Vector} position Actor position.
 * @param {Vector} sourcePosition Where the hit came from.
 * @returns {DirectionName} Direction to slide.
 */
function knockbackDirection(position, sourcePosition) {
	const dx = position.x - sourcePosition.x;
	const dy = position.y - sourcePosition.y;

	if (Math.abs(dx) >= Math.abs(dy)) {
		return dx < 0 ? Direction.Left : Direction.Right;
	}

	return dy < 0 ? Direction.Up : Direction.Down;
}

/**
 * Plays the hurt strip and slides away from the hit, then returns to idle.
 * Heavier hits pass a longer knockback.
 *
 * @extends {EnemyState<HurtStateProps>}
 */
export default class EnemyHurtState extends EnemyState {
	/** @type {Sprite[]} */
	hurtFrames;

	/** @type {DirectionName} */
	direction = Direction.Left;

	/** @type {number} Pixels per second to slide this hit. */
	knockbackSpeed = KNOCKBACK_DISTANCE / KNOCKBACK_DURATION;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Enemy} enemy Enemy that owns this state.
	 */
	constructor(game, enemy) {
		super(game, enemy);
		this.hurtFrames = loadStrip(game.images.get(enemy.hurtImage));
	}

	/**
	 * Starts the hurt strip, sets the slide, and schedules the return to idle.
	 *
	 * @param {HurtStateProps} props Damage source data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.direction = knockbackDirection(
			this.enemy.position,
			props.sourcePosition,
		);
		this.knockbackSpeed =
			(props.knockback ?? KNOCKBACK_DISTANCE) / KNOCKBACK_DURATION;
		this.animation = new Animation(this.hurtFrames, HURT_FRAME_INTERVAL, 1);
		this.timer.after(KNOCKBACK_DURATION, () => {
			this.enemy.stateMachine.change(EnemyStateName.Idle, {});
		});
	}

	/**
	 * Slides away from the hit, stopping at the arena wall.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.enemy.move(this.direction, this.knockbackSpeed * dt);
		super.update(dt);
	}
}
