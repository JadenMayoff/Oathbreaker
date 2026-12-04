import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import Timer from "@lib/Timer.js";
import { Direction } from "@src/enums.js";

/**
 * Base state for one knight behavior, its animation, and its timer.
 *
 * @template [Props=unknown] Transition data type.
 * @extends {State<Props>}
 */
export default class PlayerState extends State {
	/** @type {Player} */
	player;

	/** @type {Animation<Sprite> | undefined} */
	animation;

	/** @type {Timer} */
	timer = new Timer();

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game);
		this.player = player;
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
	 * Draws the current frame, flipped when the knight faces left.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const sprite = this.animation?.getCurrentFrame();

		if (!sprite) {
			return;
		}

		this.player.renderFrame(context, {
			sprite,
			isMirrored: this.player.facing === Direction.Left,
		});
	}
}
