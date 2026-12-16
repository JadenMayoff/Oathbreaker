import {
	COURTYARD_HEIGHT,
	COURTYARD_ROWS,
	COURTYARD_TILE_SIZE,
	COURTYARD_WIDTH,
} from "@src/map/collision.js";

/**
 * The castle painting and the solid cells that match its walls and props.
 *
 * @implements {CourtyardMetrics}
 * @implements {CourtyardCollision}
 */
export default class CourtyardMap {
	/** @type {import("@lib/Graphic.js").default} */
	graphic;

	/** @type {number} */
	width = COURTYARD_WIDTH;

	/** @type {number} */
	height = COURTYARD_HEIGHT;

	/** @type {number} */
	tileSize = COURTYARD_TILE_SIZE;

	/** @type {number} */
	columns;

	/** @type {number} */
	rows;

	/** @type {Uint8Array} 1 when that cell blocks a body. */
	cells;

	/**
	 * @param {import("@lib/Graphic.js").default} graphic Painting at native size.
	 */
	constructor(graphic) {
		this.graphic = graphic;
		this.columns = COURTYARD_ROWS[0].length;
		this.rows = COURTYARD_ROWS.length;
		this.cells = new Uint8Array(this.columns * this.rows);

		for (let y = 0; y < this.rows; y++) {
			const row = COURTYARD_ROWS[y];

			for (let x = 0; x < this.columns; x++) {
				this.cells[y * this.columns + x] = row[x] === "#" ? 1 : 0;
			}
		}
	}

	/**
	 * Draws the painting at 1:1 so each source pixel stays one world pixel.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		context.save();
		context.imageSmoothingEnabled = false;
		this.graphic.render(context, 0, 0);
		context.restore();
	}

	/**
	 * Returns whether a body box lies fully inside the painting.
	 *
	 * @param {CollisionRectangle} box Body to test.
	 * @returns {boolean} Whether the box is inside the map.
	 */
	contains(box) {
		return (
			box.x >= 0 &&
			box.y >= 0 &&
			box.x + box.width <= this.width &&
			box.y + box.height <= this.height
		);
	}

	/**
	 * Returns whether a body box overlaps a solid cell.
	 * A box that only touches a cell's edge does not overlap it.
	 *
	 * @param {CollisionRectangle} box Body to test.
	 * @returns {boolean} Whether the box is inside a wall, building, or prop.
	 */
	blocks(box) {
		const tile = this.tileSize;
		const x0 = Math.floor(box.x / tile);
		const y0 = Math.floor(box.y / tile);
		const x1 = Math.ceil((box.x + box.width) / tile) - 1;
		const y1 = Math.ceil((box.y + box.height) / tile) - 1;

		for (let y = y0; y <= y1; y++) {
			for (let x = x0; x <= x1; x++) {
				if (this.isSolid(x, y)) {
					return true;
				}
			}
		}

		return false;
	}

	/**
	 * Fills solid cells so debug can be checked against the painting.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderDebug(context) {
		context.fillStyle = "rgba(255, 80, 80, 0.45)";

		for (let y = 0; y < this.rows; y++) {
			for (let x = 0; x < this.columns; x++) {
				if (!this.cells[y * this.columns + x]) {
					continue;
				}

				context.fillRect(
					x * this.tileSize,
					y * this.tileSize,
					this.tileSize,
					this.tileSize,
				);
			}
		}
	}

	/**
	 * Returns whether a cell blocks movement. Cells outside the grid do too.
	 *
	 * @param {number} x Column.
	 * @param {number} y Row.
	 * @returns {boolean} Whether that cell is solid.
	 */
	isSolid(x, y) {
		if (x < 0 || y < 0 || x >= this.columns || y >= this.rows) {
			return true;
		}

		return this.cells[y * this.columns + x] === 1;
	}
}
