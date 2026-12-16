import { isAABBCollision } from "@lib/Collision.js";
import Graphic from "@lib/Graphic.js";
import Vector from "@lib/Vector.js";
import { SHOP_DRAW_HEIGHT, SHOP_DRAW_WIDTH } from "@src/config/upgrades.js";
import { CAMERA_ZOOM } from "@src/config.js";
import { ImageName } from "@src/enums.js";
import { uiFont } from "@src/ui/style.js";

/** Source size of assets/shop.png. */
const SOURCE_WIDTH = 1024;
const SOURCE_HEIGHT = 819;

/** Opaque building inside that sheet, so the prompt and counter ignore the padding. */
const BUILDING = { x: 210, y: 116, width: 612, height: 610 };

/**
 * The shop building. Walk up to the counter and press E.
 */
export default class SoulShrine {
	/** @type {Vector} */
	position;

	/** @type {Graphic} */
	graphic;

	/** @type {Uint8Array | undefined} One byte per drawn pixel. 1 means the building is there. */
	mask;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Left of the sheet.
	 * @param {number} y Top of the sheet.
	 */
	constructor(services, x, y) {
		this.position = new Vector(x, y);
		this.graphic = services.images.get(ImageName.Shop);
	}

	/**
	 * Returns the building's rectangle after the sheet is scaled into the arena.
	 *
	 * @returns {CollisionRectangle} Building bounds in arena pixels.
	 */
	getFootprint() {
		const scaleX = SHOP_DRAW_WIDTH / SOURCE_WIDTH;
		const scaleY = SHOP_DRAW_HEIGHT / SOURCE_HEIGHT;

		return {
			x: this.position.x + BUILDING.x * scaleX,
			y: this.position.y + BUILDING.y * scaleY,
			width: BUILDING.width * scaleX,
			height: BUILDING.height * scaleY,
		};
	}

	/** @returns {number} Bottom of the building, so nearer actors draw in front. */
	get sortY() {
		const footprint = this.getFootprint();

		return footprint.y + footprint.height;
	}

	/**
	 * Reads the drawn building into a mask so collision follows the visible
	 * pixels instead of the rectangle around them.
	 *
	 * @returns {void}
	 */
	ensureMask() {
		const image = this.graphic.image;

		if (this.mask || !image.complete || image.naturalWidth === 0) {
			return;
		}

		const canvas = document.createElement("canvas");
		canvas.width = SHOP_DRAW_WIDTH;
		canvas.height = SHOP_DRAW_HEIGHT;
		const context = canvas.getContext("2d");

		if (!context) {
			return;
		}

		context.imageSmoothingEnabled = true;
		context.drawImage(image, 0, 0, SHOP_DRAW_WIDTH, SHOP_DRAW_HEIGHT);

		const pixels = context.getImageData(
			0,
			0,
			SHOP_DRAW_WIDTH,
			SHOP_DRAW_HEIGHT,
		).data;
		const mask = new Uint8Array(SHOP_DRAW_WIDTH * SHOP_DRAW_HEIGHT);

		for (let index = 0; index < mask.length; index++) {
			mask[index] = pixels[index * 4 + 3] > 40 ? 1 : 0;
		}

		this.mask = mask;
	}

	/**
	 * Returns whether a body overlaps a visible pixel of the building.
	 *
	 * @param {CollisionRectangle} box Body to test.
	 * @returns {boolean} Whether the body is inside the sprite.
	 */
	blocks(box) {
		this.ensureMask();

		const mask = this.mask;

		if (!mask) {
			return isAABBCollision(box, this.getFootprint());
		}

		const left = Math.max(box.x, this.position.x);
		const top = Math.max(box.y, this.position.y);
		const right = Math.min(
			box.x + box.width,
			this.position.x + SHOP_DRAW_WIDTH,
		);
		const bottom = Math.min(
			box.y + box.height,
			this.position.y + SHOP_DRAW_HEIGHT,
		);

		if (left >= right || top >= bottom) {
			return false;
		}

		const x0 = Math.max(0, Math.floor(left - this.position.x));
		const y0 = Math.max(0, Math.floor(top - this.position.y));
		const x1 = Math.min(SHOP_DRAW_WIDTH, Math.ceil(right - this.position.x));
		const y1 = Math.min(SHOP_DRAW_HEIGHT, Math.ceil(bottom - this.position.y));

		for (let y = y0; y < y1; y++) {
			for (let x = x0; x < x1; x++) {
				if (mask[y * SHOP_DRAW_WIDTH + x]) {
					return true;
				}
			}
		}

		return false;
	}

	/**
	 * Draws the solid pixels, so debug shows the sprite outline rather than a box.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderCollision(context) {
		this.ensureMask();

		const mask = this.mask;

		if (!mask) {
			return;
		}

		context.fillStyle = "rgba(255, 80, 80, 0.45)";

		for (let y = 0; y < SHOP_DRAW_HEIGHT; y++) {
			for (let x = 0; x < SHOP_DRAW_WIDTH; x++) {
				if (mask[y * SHOP_DRAW_WIDTH + x]) {
					context.fillRect(
						Math.round(this.position.x) + x,
						Math.round(this.position.y) + y,
						1,
						1,
					);
				}
			}
		}
	}

	/**
	 * Returns the ground in front of the counter, outside the solid building.
	 *
	 * @returns {CollisionRectangle} Interact box in arena pixels.
	 */
	getInteractBox() {
		const footprint = this.getFootprint();

		return {
			x: footprint.x - 4,
			y: footprint.y + footprint.height,
			width: footprint.width + 8,
			height: 20,
		};
	}

	/**
	 * Returns whether a body is close enough to open the shop.
	 *
	 * @param {CollisionRectangle} box Body to test, usually the knight's.
	 * @returns {boolean} Whether the boxes overlap.
	 */
	overlaps(box) {
		return isAABBCollision(box, this.getInteractBox());
	}

	/**
	 * Draws the building. Smoothing is on for this draw only, because the
	 * sheet is much larger than the arena and nearest-neighbor would drop
	 * the lantern and the sign.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		context.save();
		context.imageSmoothingEnabled = true;
		this.graphic.render(
			context,
			Math.round(this.position.x),
			Math.round(this.position.y),
			SHOP_DRAW_WIDTH,
			SHOP_DRAW_HEIGHT,
		);
		context.restore();
	}

	/**
	 * Draws the prompt above the roof.
	 * Counter-scales the camera zoom so the label stays 12px on screen.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderPrompt(context) {
		const footprint = this.getFootprint();
		const x = Math.round(footprint.x + footprint.width / 2);
		const y = Math.round(footprint.y - 2);

		context.save();
		context.translate(x, y);
		context.scale(1 / CAMERA_ZOOM, 1 / CAMERA_ZOOM);
		context.font = uiFont(12);
		context.textAlign = "center";
		context.fillStyle = "#14110f";
		context.fillText("[E] Shop", 1, 1);
		context.fillStyle = "#f2d48a";
		context.fillText("[E] Shop", 0, 0);
		context.restore();
	}
}
