import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { CharacterName, StateName } from "@src/enums.js";

/** Labels drawn for the two playable knights, in selection order. */
const CHOICES = [
	{ name: CharacterName.Knight, label: "Knight" },
	{ name: CharacterName.KnightTemplar, label: "Knight Templar" },
];

/**
 * Picks Knight or Knight Templar before the arena starts.
 *
 * @extends {State<unknown>}
 */
export default class CharacterSelectState extends State {
	/** @type {number} */
	selectedIndex = 0;

	/**
	 * Starts on the default knight each time the screen opens.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.selectedIndex = 0;
	}

	/**
	 * Changes the highlighted knight, starts the arena, or returns to the title.
	 *
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { input, stateMachine } = this.game;

		if (
			input.isKeyPressed(Input.KEYS.ARROW_LEFT) ||
			input.isKeyPressed(Input.KEYS.A)
		) {
			this.selectedIndex =
				(this.selectedIndex - 1 + CHOICES.length) % CHOICES.length;
		} else if (
			input.isKeyPressed(Input.KEYS.ARROW_RIGHT) ||
			input.isKeyPressed(Input.KEYS.D)
		) {
			this.selectedIndex = (this.selectedIndex + 1) % CHOICES.length;
		} else if (input.isKeyPressed(Input.KEYS[1])) {
			this.selectedIndex = 0;
		} else if (input.isKeyPressed(Input.KEYS[2])) {
			this.selectedIndex = 1;
		} else if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.Play, {
				character: CHOICES[this.selectedIndex].name,
			});
		} else if (input.isKeyPressed(Input.KEYS.ESCAPE)) {
			stateMachine.change(StateName.TitleScreen);
		}
	}

	/**
	 * Draws the two choices and which one is selected.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		context.fillStyle = "white";
		context.textAlign = "center";
		context.font = "32px sans-serif";
		context.fillText("Choose a knight", CANVAS_WIDTH / 2, 80);

		context.font = "20px sans-serif";
		CHOICES.forEach((choice, index) => {
			const prefix = index === this.selectedIndex ? "> " : "  ";
			context.fillStyle = index === this.selectedIndex ? "#f2d48a" : "white";
			context.fillText(
				`${prefix}${choice.label}`,
				CANVAS_WIDTH / 2,
				160 + index * 40,
			);
		});

		context.fillStyle = "white";
		context.font = "14px sans-serif";
		context.fillText(
			"Left / Right or 1 / 2 to choose",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 70,
		);
		context.fillText(
			"Enter to fight, Escape to go back",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 40,
		);
	}
}
