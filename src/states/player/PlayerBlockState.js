import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import {
	BLOCK_FRAME_INTERVAL,
	BLOCK_MOVE_SCALE,
	BLOCK_PUSHBACK_SPEED,
	PARRY_LOCKOUT,
	PARRY_WINDOW,
} from "@src/config/combat.js";
import { Direction, PlayerStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

/**
 * Holds the shield up while L or Shift is held. Facing is locked, so the
 * block only covers one side, and the knight can only shuffle slowly. The
 * first moments after the press are the parry window. Player.takeDamage
 * asks this state whether a hit is parried, blocked, or lands.
 */
export default class PlayerBlockState extends PlayerState {
	/** @type {Sprite[]} */
	blockFrames;

	/** @type {number} Seconds since the shield was raised. */
	heldTime = 0;

	/** @type {boolean} Whether this press earned a parry window. */
	hasParryWindow = false;

	/** @type {number} Pixels of block pushback still to slide. */
	pushbackRemaining = 0;

	/** @type {Facing} Direction of the pushback slide. */
	pushbackDirection = Direction.Left;

	/**
	 * @param {GameServices} game 
	 * @param {Player} player 
	 */
	constructor(game, player) {
		super(game, player);
		this.blockFrames = loadStrip(game.images.get(player.blockImage));
	}

	/**
	 * Raises the shield. A press during the lockout gets no parry window,
	 * so tapping block over and over is not a free parry.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.heldTime = 0;
		this.hasParryWindow = this.player.parryLockout === 0;
		this.pushbackRemaining = 0;
		this.player.isBlocking = true;
		this.animation = new Animation(this.blockFrames, BLOCK_FRAME_INTERVAL, 1);
	}

	/**
	 * Lowers the shield and starts the parry lockout, whether released or
	 * knocked out of the block.
	 * @returns {void}
	 */
	exit() {
		this.player.isBlocking = false;
		this.player.parryLockout = PARRY_LOCKOUT;
		super.exit();
	}

	/**
	 * Drops the shield on release, slides back from a blocked hit, or
	 * shuffles slowly without turning around.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.heldTime += dt;

		if (!this.player.isBlockHeld()) {
			this.player.stateMachine.change(PlayerStateName.Idle, {});
			return;
		}

		if (this.pushbackRemaining > 0) {
			this.updatePushback(dt);
			return;
		}

		const movement = this.player.getMovementInput();
		const distance = this.player.speed * BLOCK_MOVE_SCALE * dt;

		this.player.moveBy(movement.x * distance, movement.y * distance);
	}

	/**
	 * Slides back from a blocked hit. Hitting a wall ends the slide, so
	 * the knight never clips into it.
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updatePushback(dt) {
		const step = Math.min(this.pushbackRemaining, BLOCK_PUSHBACK_SPEED * dt);
		const moved = this.player.move(this.pushbackDirection, step);

		this.pushbackRemaining = moved < step ? 0 : this.pushbackRemaining - step;
	}

	/** @returns {boolean} Whether a hit right now would be parried. */
	get isInParryWindow() {
		return this.hasParryWindow && this.heldTime <= PARRY_WINDOW;
	}

	/**
	 * Starts sliding away from a blocked hit.
	 *
	 * @param {Vector} sourcePosition Where the hit came from.
	 * @param {number} distance Pixels to slide.
	 * @returns {void}
	 */
	pushAwayFrom(sourcePosition, distance) {
		this.pushbackDirection =
			sourcePosition.x > this.player.position.x
				? Direction.Left
				: Direction.Right;
		this.pushbackRemaining = distance;
	}
}