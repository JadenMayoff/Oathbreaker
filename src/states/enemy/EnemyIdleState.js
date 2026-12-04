import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { WALK_FRAME_INTERVAL } from "@src/config/combat.js";
import { EnemyStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import EnemyState from "./EnemyState.js";

/** Plays the idle strip until the player is no longer lined up on X. */
export default class EnemyIdleState extends EnemyState {
	/** @type {Sprite[]} */
	idleFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Enemy} enemy Enemy that owns this state.
	 */
	constructor(game, enemy) {
		super(game, enemy);
		this.idleFrames = loadStrip(game.images.get(enemy.idleImage));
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
	 * Walks along the lane once the player leaves this X position.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		const direction = this.enemy.getLaneDirection();

		if (!direction) {
			return;
		}

		this.enemy.setFacing(direction);
		this.enemy.stateMachine.change(EnemyStateName.Walk, {});
	}
}
