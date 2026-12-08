import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { WALK_FRAME_INTERVAL } from "@src/config/combat.js";
import { Direction, EnemyStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import EnemyState from "./EnemyState.js";

/** Walks in 2D toward the attack slot beside the player and plays the walk strip. */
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
	 * Steers straight toward the attack slot at full speed, facing the way
	 * it walks, and idles once it arrives.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		if (this.enemy.hasArrivedAtSlot()) {
			this.enemy.facePlayer();
			this.enemy.stateMachine.change(EnemyStateName.Idle, {});
			return;
		}

		const { dx, dy } = this.enemy.getOffsetToSlot();
		const distance = Math.hypot(dx, dy);
		const step = Math.min(this.enemy.speed * dt, distance);

		if (Math.abs(dx) > 1) {
			this.enemy.setFacing(dx < 0 ? Direction.Left : Direction.Right);
		}

		this.enemy.moveBy((dx / distance) * step, (dy / distance) * step);
	}
}
