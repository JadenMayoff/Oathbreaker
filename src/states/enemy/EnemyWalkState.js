import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { WALK_FRAME_INTERVAL } from "@src/config/combat.js";
import { EnemyStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import EnemyState from "./EnemyState.js";

/** Walks horizontally toward the player and plays the walk strip. */
export default class EnemyWalkState extends EnemyState {
	/** @type {Sprite[]} */
	walkFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Enemy} enemy Enemy that owns this state.
	 */
	constructor(game, enemy) {
		super(game, enemy);
		this.walkFrames = loadStrip(game.images.get(enemy.walkImage));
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
	 * Moves along X toward the player, or idles when already lined up.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		const direction = this.enemy.getLaneDirection();

		if (!direction) {
			this.enemy.stateMachine.change(EnemyStateName.Idle, {});
			return;
		}

		this.enemy.setFacing(direction);
		this.enemy.move(direction, this.enemy.speed * dt);
	}
}
