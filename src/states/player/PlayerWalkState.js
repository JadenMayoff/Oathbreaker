import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { WALK_FRAME_INTERVAL } from "@src/config/combat.js";
import { PlayerStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

/** Moves from held input and plays the walk strip. */
export default class PlayerWalkState extends PlayerState {
	/** @type {Sprite[]} */
	walkFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		this.walkFrames = loadStrip(game.images.get(player.walkImage));
	}

	/**
	 * Starts the walk loop.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.animation = new Animation(this.walkFrames, WALK_FRAME_INTERVAL);
	}

	/**
	 * Follows held movement, or returns to idle when nothing is held.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		if (this.tryStartBlock() || this.tryStartAttack()) {
			return;
		}

		const movement = this.player.getMovementInput();

		if (!this.player.isMoving(movement)) {
			this.player.stateMachine.change(PlayerStateName.Idle, {});
			return;
		}

		const distance = this.player.speed * dt;

		this.player.faceForMovement(movement);
		this.player.moveBy(movement.x * distance, movement.y * distance);
	}
}
