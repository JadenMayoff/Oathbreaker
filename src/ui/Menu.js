import Input from "@lib/Input.js";
import Sounds from "@lib/Sounds.js";
import { playCue } from "@src/audio.js";
import { UI_CONFIRM, UI_MOVE } from "@src/config/sounds.js";
import { Colour, drawText } from "@src/ui/style.js";

/**
 * A vertical list of options navigated with W / S or the arrow keys
 */
export default class Menu {
	/** @type {number} */
	selectedIndex = 0;

	/**
	 * @param {readonly string[]} options Labels from top to bottom
	 */
	constructor(options) {
		this.options = options;
	}

	/**
	 * Highlights the first option again
	 * @returns {void}
	 */
	reset() {
		this.selectedIndex = 0;
	}

	/**
	 * Moves the highlight and reports a pick, ticking on each move
	 *
	 * @param {Input} input Game input
	 * @param {Sounds} sounds Game sounds
	 * @returns {number | undefined} Index picked with Enter this frame, if any
	 */
	update(input, sounds) {
		const count = this.options.length;

		if (
			input.isKeyPressed(Input.KEYS.W) ||
			input.isKeyPressed(Input.KEYS.ARROW_UP)
		) {
			this.selectedIndex = (this.selectedIndex - 1 + count) % count;
			playCue(sounds, UI_MOVE);
		} else if (
			input.isKeyPressed(Input.KEYS.S) ||
			input.isKeyPressed(Input.KEYS.ARROW_DOWN)
		) {
			this.selectedIndex = (this.selectedIndex + 1) % count;
			playCue(sounds, UI_MOVE);
		} else if (input.isKeyPressed(Input.KEYS.ENTER)) {
			playCue(sounds, UI_CONFIRM);
			return this.selectedIndex;
		}

		return undefined;
	}

	/**
	 * Draws the options centred on x, the highlighted one larger and gold
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context
	 * @param {number} x Centre X
	 * @param {number} y Baseline of the first option
	 * @param {number} spacing Pixels between options
	 * @returns {void}
	 */
	render(context, x, y, spacing) {
		this.options.forEach((option, index) => {
			const isSelected = index === this.selectedIndex;

			drawText(
				context,
				isSelected ? `> ${option} <` : option,
				x,
				y + index * spacing,
				{
					size: isSelected ? 22 : 18,
					colour: isSelected ? Colour.Gold : Colour.Dim,
				},
			);
		});
	}
}
