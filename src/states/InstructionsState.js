import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { playCue } from "@src/audio.js";
import { MENU_TRACK, UI_CONFIRM } from "@src/config/sounds.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { ImageName, StateName } from "@src/enums.js";
import { Colour, drawBackdrop, drawText } from "@src/ui/style.js";

/** Key and what it does, top to bottom. */
const CONTROLS = [
	["W A S D", "Move"],
	["J", "Light attack (tap for combo)"],
	["K", "Heavy attack (cooldown)"],
	["L / Shift", "Hold to block"],
	["H", "Drink a flask to heal"],
	["E", "Soul Shrine (between waves)"],
	["Enter", "Start the next wave early"],
	["Escape", "Leave the shrine"],
];

/** The goal and the combat rules, one line each, Empty strings are gaps */
const GOAL_LINES = [
	"Survive five waves, then kill the golem.",
	"Fallen foes drop souls. Walk over them",
	"and spend them at the Soul Shrine",
	"between waves.",
	"",
	"Blocking costs stamina. If it runs out,",
	"your guard breaks and the blow lands.",
	"",
	"Block just as a blow lands to parry.",
	"Parried foes stagger and take double",
	"damage. Punish them.",
];

/** Pixels between rows */
const ROW_HEIGHT = 22;
const LINE_HEIGHT = 19;

/**
 * Teaches the controls and the goal before the first game.
 *
 * @extends {State<unknown>}
 */
export default class InstructionsState extends State {
	/** @type {number} Seconds this screen has been open, for the backdrop drift */
	time = 0;

	/**
	 * Keeps the menu theme going
	 * @param {unknown} props Transition data
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.game.music.play(MENU_TRACK);
	}

	/** Returns to the title on Escape or Enter
	 *
	 * @param {number} dt Elapsed seconds
	 * @returns {void}
	 */
	update(dt) {
		const { input, stateMachine } = this.game;

		this.time += dt;

		if (
			input.isKeyPressed(Input.KEYS.ESCAPE) ||
			input.isKeyPressed(Input.KEYS.ENTER)
		) {
			playCue(this.game.sounds, UI_CONFIRM);
			stateMachine.change(StateName.TitleScreen);
		}
	}

	/**
	 * Draws the controls on the left and the goal on the right
	 * @param {CanvasRenderingContext2D} context
	 * @returns {void}
	 */
	render(context) {
		drawBackdrop(context, this.game.images.get(ImageName.Courtyard), this.time);

		drawText(context, "How to Play", CANVAS_WIDTH / 2, 44, {
			size: 32,
			colour: Colour.Gold,
		});

		drawText(context, "Controls", 160, 82, { size: 18, colour: Colour.Gold });
		CONTROLS.forEach(([key, action], index) => {
			const y = 108 + index * ROW_HEIGHT;

			drawText(context, key, 40, y, {
				size: 14,
				colour: Colour.Gold,
				align: "left",
			});
			drawText(context, action, 120, y, { size: 13, align: "left" });
		});

		drawText(context, "The Oath", 470, 82, { size: 18, colour: Colour.Gold });
		GOAL_LINES.forEach((line, index) => {
			drawText(context, line, 340, 108 + index * LINE_HEIGHT, {
				size: 13,
				align: "left",
			});
		});

		drawText(
			context,
			"Escape to return",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 16,
			{ size: 12, colour: Colour.Dim },
		);
	}
}
