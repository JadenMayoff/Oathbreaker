import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import Vector from "@lib/Vector.js";
import { FRAME_SIZE } from "@src/config/combat.js";
import {
	SOUL_BOB_DISTANCE,
	SOUL_BOB_SPEED,
	SOUL_FRAME_INTERVAL,
	SOUL_PICKUP_SIZE,
} from "@src/config/upgrades.js";
import { ImageName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";

/**
 * A sparkle left where an enemy fell. Walking over it adds its value to the
 * knight's soul count.
 */
export default class SoulDrop {
	/** @type {Vector} */
	position;

	/** @type {number} */
	value;

	/** @type {number} Seconds since this drop appeared, used to bob the sparkle. */
	age = 0;

	/** @type {Animation<Sprite>} */
	animation;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Frame x where the enemy fell.
	 * @param {number} y Frame y where the enemy fell.
	 * @param {number} value Souls granted on pickup.
	 */
	constructor(services, x, y, value) {
		this.position = new Vector(x, y);
		this.value = value;
		this.animation = new Animation(
			loadStrip(services.images.get(ImageName.Soul)),
			SOUL_FRAME_INTERVAL,
		);
	}

	/**
	 * Advances the sparkle and the bob.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.age += dt;
		this.animation.update(dt);
	}

	/**
	 * Returns the small box at the sparkle. The rest of the frame is empty
	 * padding, so the knight has to walk over the glow itself.
	 *
	 * @returns {CollisionRectangle} Pickup box in arena pixels.
	 */
	getPickupBox() {
		return {
			x: this.position.x + FRAME_SIZE / 2 - SOUL_PICKUP_SIZE / 2,
			y: this.position.y + FRAME_SIZE / 2 - SOUL_PICKUP_SIZE / 2,
			width: SOUL_PICKUP_SIZE,
			height: SOUL_PICKUP_SIZE,
		};
	}

	/**
	 * Draws the current sparkle frame, bobbing above the spot it fell.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const bob = Math.sin(this.age * SOUL_BOB_SPEED) * SOUL_BOB_DISTANCE;

		this.animation
			.getCurrentFrame()
			.render(
				context,
				Math.round(this.position.x),
				Math.round(this.position.y + bob),
			);
	}
}
