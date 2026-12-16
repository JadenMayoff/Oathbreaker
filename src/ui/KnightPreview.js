import Animation from "@lib/Animation.js";
import { loadStrip } from "@src/sprites.js";

/** Seconds per idle frame on menu screens */
const IDLE_INTERVAL = 0.15;

/** Centre of the body inside a 100×100 frame */
const FRAME_CENTER_X = 50;

/** Feet line inside a 100×100 frame */
const FRAME_FEET_Y = 60;

/**
 * A knight idling on a menu screen.
 */
export default class KnightPreview {
	/**
	 * @param {import("@lib/Images.js").default} images Loaded images
	 * @param {string} imageName Idle strip to loop
	 */
	constructor(images, imageName) {
		this.animation = new Animation(
			loadStrip(images.get(imageName)),
			IDLE_INTERVAL,
		);
	}

	/**
	 * @param {number} dt Elapsed seconds
	 * @returns {void}
	 */
	update(dt) {
		this.animation.update(dt);
	}

	/**
	 * Draws the current frame with its feet at the given point.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context
	 * @param {number} centerX 
	 * @param {number} feetY 
	 * @param {number} scale Whole-number scale, to keep pixels crisp
	 * @param {boolean} [isMirrored=false] Whether the knight faces left
	 * @returns {void}
	 */
	render(context, centerX, feetY, scale, isMirrored = false) {
		const sprite = this.animation.getCurrentFrame();

		context.save();
		context.translate(Math.round(centerX), 0);

		if (isMirrored) {
			context.scale(-1, 1);
		}

		sprite.render(
			context,
			-FRAME_CENTER_X * scale,
			Math.round(feetY - FRAME_FEET_Y * scale),
			scale,
		);
		context.restore();
	}
}