import State from "@lib/State.js";
import { MENU_TRACK } from "@src/config/sounds.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { ImageName, StateName } from "@src/enums.js";
import KnightPreview from "@src/ui/KnightPreview.js";
import Menu from "@src/ui/Menu.js";
import { Colour, drawBackdrop, drawText } from "@src/ui/style.js";

/** Index of each title option */
const TitleOption = {
	Begin: 0,
	Instructions: 1,
};

/**
 * The main menu: both knights idle over the darkened courtyard.
 *
 * @extends {State<unknown>}
 */
export default class TitleScreenState extends State {
	/** @type {Menu} */
	menu = new Menu(["Begin", "Instructions"]);

	/** @type {number} Seconds this screen has been open, for the backdrop drift. */
	time = 0;

	/**
	 * @param {GameServices} game
	 */
	constructor(game) {
		super(game);
		this.knight = new KnightPreview(game.images, ImageName.KnightIdle);
		this.templar = new KnightPreview(game.images, ImageName.KnightTemplarIdle);
	}

	/**
	 * Highlights Begin each time the title opens
	 *
	 * @param {unknown} props Transition data
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.menu.reset();
		this.game.music.play(MENU_TRACK);
	}

	/**
	 * Animates the knights and follows the menu pick
	 *
	 * @param {number} dt Elapsed seconds
	 * @returns {void}
	 */
	update(dt) {
		this.time += dt;
		this.knight.update(dt);
		this.templar.update(dt);

		const choice = this.menu.update(this.game.input, this.game.sounds);

		if (choice === TitleOption.Begin) {
			this.game.stateMachine.change(StateName.CharacterSelect);
		} else if (choice === TitleOption.Instructions) {
			this.game.stateMachine.change(StateName.Instructions);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context
	 * @returns {void}
	 */
	render(context) {
		drawBackdrop(context, this.game.images.get(ImageName.Courtyard), this.time);

		this.knight.render(context, 140, 300, 2);
		this.templar.render(context, CANVAS_WIDTH - 140, 300, 2, true);

		drawText(context, "Oathbreaker", CANVAS_WIDTH / 2, 110, {
			size: 52,
			colour: Colour.Gold,
		});
		drawText(
			context,
			"Hold the courtyard. Make them pay for their broken oath.",
			CANVAS_WIDTH / 2,
			138,
			{ size: 14, colour: Colour.Dim },
		);

		this.menu.render(context, CANVAS_WIDTH / 2, 210, 32);

		drawText(
			context,
			"W / S to choose    Enter to confirm",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 16,
			{ size: 12, colour: Colour.Dim },
		);
	}
}
