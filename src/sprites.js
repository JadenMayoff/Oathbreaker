import Graphic from "@lib/Graphic.js";
import Sprite from "@lib/Sprite.js";
import { FRAME_SIZE } from "@src/config/combat.js";

/**
 * Slices a one-row action strip into 100×100 frames.
 *
 * @param {Graphic} sheet Right-facing strip.
 * @returns {Sprite[]} Frames from left to right.
 */
export function loadStrip(sheet) {
	const sprites = Sprite.loadByGrid(sheet, FRAME_SIZE, FRAME_SIZE);

	if (sprites.length === 0) {
		throw new Error("A character strip has no frames.");
	}

	return sprites;
}
