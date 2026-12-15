import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { WALK_FRAME_INTERVAL } from "@src/config/combat.js";
import { PlayerStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

/** Plays the idle strip until the player holds a direction. */
export default class PlayerIdleState extends PlayerState {
	/** @type {Sprite[]} */
	idleFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		this.idleFrames = loadStrip(game.images.get(player.idleImage));
	}

	/**
	 * Starts the idle loop.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.animation = new Animation(this.idleFrames, WALK_FRAME_INTERVAL);
	}

	/**
	 * Starts walking when a direction is held.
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
			return;
		}

		this.player.faceForMovement(movement);
		this.player.stateMachine.change(PlayerStateName.Walk, {});
	}
}
