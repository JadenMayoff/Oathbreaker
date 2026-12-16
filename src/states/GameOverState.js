import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { ImageName, StateName } from "@src/enums.js";
import { Colour, drawBackdrop, drawText } from "@src/ui/style.js";

/**
 * Shows how the round ended. Enter returns to the title, and R retries
 * from character select.
 *
 * @extends {State<GameOverProps>}
 */
export default class GameOverState extends State {
	/** @type {number} Seconds this screen has been open, for the backdrop drift */
	time = 0;

	/**
	 * Stops the combat music so the result lands in silence
	 * @param {GameOverProps} props Whether the round was won.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.game.music.stop();
	}

	/**
	 * @param {number} dt
	 * @returns {void}
	 */
	update(dt) {
		const { input, stateMachine } = this.game;

		this.time += dt;

		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.TitleScreen);
		} else if (input.isKeyPressed(Input.KEYS.R)) {
			stateMachine.change(StateName.CharacterSelect);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context
	 * @returns {void}
	 */
	render(context) {
		const isVictory = this.props?.isVictory ?? false;

		drawBackdrop(context, this.game.images.get(ImageName.Courtyard), this.time);

		drawText(
			context,
			isVictory ? "Victory" : "You Died",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT / 2,
			{ size: 56, colour: isVictory ? Colour.Gold : Colour.Blood },
		);
		drawText(
			context,
			isVictory
				? "The courtyard is yours. They paid for breaking their oath"
				: "The oathbreakers go unpunished.",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT / 2 + 30,
			{ size: 14, colour: Colour.Dim },
		);
		drawText(
			context,
			"Enter to return to the title    R to retry",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 30,
			{ size: 14 },
		);
	}
}
