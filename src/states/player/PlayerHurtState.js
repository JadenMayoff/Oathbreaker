import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import {
	HURT_FRAME_INTERVAL,
	KNOCKBACK_DISTANCE,
	KNOCKBACK_DURATION,
} from "@src/config/combat.js";
import { Direction, PlayerStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

const KNOCKBACK_SPEED = KNOCKBACK_DISTANCE / KNOCKBACK_DURATION;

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
 *
 * @extends {PlayerState<HurtStateProps>}
 */
export default class PlayerHurtState extends PlayerState {
	/** @type {Sprite[]} */
	hurtFrames;

	/** @type {DirectionName} */
	direction = Direction.Left;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		this.hurtFrames = loadStrip(game.images.get(player.hurtImage));
	}

	/**
	 * Starts the hurt strip and schedules the return to idle.
	 *
	 * @param {HurtStateProps} props Damage source data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.direction = knockbackDirection(
			this.player.position,
			props.sourcePosition,
		);
		this.animation = new Animation(this.hurtFrames, HURT_FRAME_INTERVAL, 1);
		this.timer.after(KNOCKBACK_DURATION, () => {
			this.player.stateMachine.change(PlayerStateName.Idle, {});
		});
	}

	/**
	 * Slides away from the hit, stopping at the arena wall.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.player.move(this.direction, KNOCKBACK_SPEED * dt);
		super.update(dt);
	}
}
