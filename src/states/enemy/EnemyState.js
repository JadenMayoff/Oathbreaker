import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import Timer from "@lib/Timer.js";
import { Direction } from "@src/enums.js";

/**
 * Base state for one enemy behavior, its animation, and its timer.
 *
 * @template [Props=unknown] Transition data type.
 * @extends {State<Props>}
 */
export default class EnemyState extends State {
	/** @type {Enemy} */
	enemy;

	/** @type {Animation<Sprite> | undefined} */
	animation;

	/** @type {Timer} */
	timer = new Timer();

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Enemy} enemy Enemy that owns this state.
	 */
	constructor(game, enemy) {
		super(game);
		this.enemy = enemy;
	}

	/**
	 * Advances this state's animation and scheduled work.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.animation?.update(dt);
		this.timer.update(dt);
	}

	/** Cancels scheduled work so it cannot fire after leaving this state. @returns {void} */
	exit() {
		this.timer.cancelAll();
		super.exit();
	}

	/**
	 * Draws the current frame, flipped when the enemy faces left.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const sprite = this.animation?.getCurrentFrame();

		if (!sprite) {
			return;
		}

		this.enemy.renderFrame(context, {
			sprite,
			isMirrored: this.enemy.facing === Direction.Left,
		});
	}
}
