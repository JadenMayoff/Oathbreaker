import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { StateName } from "@src/enums.js";

/**
 * Shows how the round ended. Enter returns to the title, and R retries
 * from character select.
 *
 * @extends {State<GameOverProps>}
 */
export default class GameOverState extends State {
	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { input, stateMachine } = this.game;

		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.TitleScreen);
		} else if (input.isKeyPressed(Input.KEYS.R)) {
			stateMachine.change(StateName.CharacterSelect);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const isVictory = this.props?.isVictory ?? false;

		context.textAlign = "center";
		context.fillStyle = isVictory ? "#f2d48a" : "#c0392b";
		context.font = "40px sans-serif";
		context.fillText(
			isVictory ? "Victory" : "You Died",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT / 2,
		);
		context.fillStyle = "white";
		context.font = "16px sans-serif";
		context.fillText(
			"Enter to return to the title   R to retry",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 40,
		);
	}
}
