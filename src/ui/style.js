import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { FontName } from "@src/enums.js";

/** Shared palette for menus and the HUD. */
export const Colour = {
	Gold: "#f2d48a",
	Parchment: "#e8dcc0",
	Dim: "#8a8070",
	Blood: "#c0392b",
	EmptyPip: "#3a1d1a",
	Charging: "#7a6640",
	Heal: "#9ddeaf",
	Ink: "#14110f",
};

/** Radians per second the menu backdrop drifts. */
const BACKDROP_DRIFT_SPEED = 0.08;

/** How dark the menu backdrop is, from 0 (clear) to 1 (black). */
const BACKDROP_DIM = 0.72;

/**
 * Returns a canvas font string in the game font, with a serif fallback
 * while the file is still loading.
 *
 * @param {number} size Pixel size.
 * @returns {string} Canvas font.
 */
export function uiFont(size) {
	return `${size}px ${FontName.MedievalSharp}, serif`;
}

/**
 * Draws text with a one-pixel dark shadow so it reads over the painting.
 *
 * @param {CanvasRenderingContext2D} context Rendering context.
 * @param {string} text Text to draw.
 * @param {number} x Anchor X.
 * @param {number} y Baseline Y.
 * @param {TextStyle} [style={}] Size, colour, and alignment.
 * @returns {void}
 */
export function drawText(context, text, x, y, style = {}) {
	const { size = 16, colour = Colour.Parchment, align = "center" } = style;

	context.save();
	context.font = uiFont(size);
	context.textAlign = align;
	context.textBaseline = "alphabetic";
	context.fillStyle = Colour.Ink;
	context.fillText(text, x + 1, y + 1);
	context.fillStyle = colour;
	context.fillText(text, x, y);
	context.restore();
}

/**
 * Draws the courtyard painting darkened and slowly drifting side to side,
 * behind every menu screen
 *
 * @param {CanvasRenderingContext2D} context Rendering context
 * @param {import("@lib/Graphic.js").default} painting Courtyard painting
 * @param {number} time Seconds the screen has been open
 * @returns {void}
 */
export function drawBackdrop(context, painting, time) {
	const travel = painting.width - CANVAS_WIDTH;
	const x = Math.round((travel / 2) * (1 + Math.sin(time * BACKDROP_DRIFT_SPEED)));
	const y = Math.round((painting.height - CANVAS_HEIGHT) / 2);

	painting.render(context, -x, -y);
	context.fillStyle = `rgba(8, 6, 5, ${BACKDROP_DIM})`;
	context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
}