/**
 * Scrolls and scales the arena so a focus point stays centered.
 * Inactive until follow() runs, so other screens draw full frame.
 */
export default class Camera {
	/** @type {number} */
	x = 0;

	/** @type {number} */
	y = 0;

	/** @type {boolean} */
	active = false;

	/**
	 * @param {number} zoom Scale applied to the world. 2 stays on the pixel grid.
	 */
	constructor(zoom) {
		this.zoom = zoom;
	}

	/**
	 * Centers the view on a world point and keeps it inside the world.
	 * The corner is rounded so a whole-number zoom stays on the pixel grid.
	 * View size is the visible window, separate from the map size.
	 *
	 * @param {number} focusX World x to place at the middle of the screen.
	 * @param {number} focusY World y to place at the middle of the screen.
	 * @param {number} worldWidth Width of the drawable world.
	 * @param {number} worldHeight Height of the drawable world.
	 * @param {number} viewWidth Visible world width, in world pixels.
	 * @param {number} viewHeight Visible world height, in world pixels.
	 * @returns {void}
	 */
	follow(focusX, focusY, worldWidth, worldHeight, viewWidth, viewHeight) {
		const maxX = Math.max(0, worldWidth - viewWidth);
		const maxY = Math.max(0, worldHeight - viewHeight);
		const x = Math.min(maxX, Math.max(0, focusX - viewWidth / 2));
		const y = Math.min(maxY, Math.max(0, focusY - viewHeight / 2));

		this.x = Math.min(maxX, Math.max(0, Math.round(x)));
		this.y = Math.min(maxY, Math.max(0, Math.round(y)));
		this.active = true;
	}

	/**
	 * Scales the world, then scrolls it. A no-op while inactive.
	 * Call this after screen shake so the shake stays in screen pixels.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	apply(context) {
		if (!this.active) {
			return;
		}

		context.scale(this.zoom, this.zoom);
		context.translate(-this.x, -this.y);
	}

	/**
	 * Turns the transform off and clears the scroll.
	 *
	 * @returns {void}
	 */
	deactivate() {
		this.active = false;
		this.x = 0;
		this.y = 0;
	}
}
