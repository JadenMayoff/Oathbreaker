import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { playCue } from "@src/audio.js";
import {
	KNIGHT_MAX_HEALTH,
	KNIGHT_MAX_STAMINA,
	KNIGHT_TEMPLAR_MAX_HEALTH,
	KNIGHT_TEMPLAR_MAX_STAMINA,
} from "@src/config/combat.js";
import { MENU_TRACK, UI_CONFIRM, UI_MOVE } from "@src/config/sounds.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { CharacterName, ImageName, StateName } from "@src/enums.js";
import KnightPreview from "@src/ui/KnightPreview.js";
import { Colour, drawBackdrop, drawText } from "@src/ui/style.js";

/** The two playable knights, in selection order. */
const CHOICES = [
	{
		name: CharacterName.Knight,
		label: "Knight",
		image: ImageName.KnightIdle,
		blurb: "Quick blade, fast light combo",
		stats: `${KNIGHT_MAX_HEALTH} health   ${KNIGHT_MAX_STAMINA} stamina`,
	},
	{
		name: CharacterName.KnightTemplar,
		label: "Knight Templar",
		image: ImageName.KnightTemplarIdle,
		blurb: "Tall overhead cleave, heavy armour",
		stats: `${KNIGHT_TEMPLAR_MAX_HEALTH} health   ${KNIGHT_TEMPLAR_MAX_STAMINA} stamina`,
	},
];

/** Centre X of each knight, matching CHOICES. */
const PREVIEW_X = [200, 440];

/** Opacity of the knight that is not chosen. */
const UNSELECTED_ALPHA = 0.35;

/**
 * Picks Knight or Knight Templar before the arena starts.
 *
 * @extends {State<unknown>}
 */
export default class CharacterSelectState extends State {
	/** @type {number} */
	selectedIndex = 0;

	/** @type {number} Seconds this screen has been open, for the backdrop drift. */
	time = 0;

	/**
	 * @param {GameServices} game Shared game services.
	 */
	constructor(game) {
		super(game);
		this.previews = CHOICES.map(
			(choice) => new KnightPreview(game.images, choice.image),
		);
	}

	/**
	 * Starts on the default knight each time the screen opens, and keeps the
	 * menu theme going.
	 *
	 * @param {unknown} props Transition data
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.selectedIndex = 0;
		this.game.music.play(MENU_TRACK);
	}

	/**
	 * Changes the highlighted knight, starts the arena, or returns to the title.
	 *
	 * @param {number} dt
	 * @returns {void}
	 */
	update(dt) {
		const { input, sounds, stateMachine } = this.game;

		this.time += dt;

		for (const preview of this.previews) {
			preview.update(dt);
		}

		if (
			input.isKeyPressed(Input.KEYS.ARROW_LEFT) ||
			input.isKeyPressed(Input.KEYS.A)
		) {
			this.select((this.selectedIndex - 1 + CHOICES.length) % CHOICES.length);
		} else if (
			input.isKeyPressed(Input.KEYS.ARROW_RIGHT) ||
			input.isKeyPressed(Input.KEYS.D)
		) {
			this.select((this.selectedIndex + 1) % CHOICES.length);
		} else if (input.isKeyPressed(Input.KEYS[1])) {
			this.select(0);
		} else if (input.isKeyPressed(Input.KEYS[2])) {
			this.select(1);
		} else if (input.isKeyPressed(Input.KEYS.ENTER)) {
			playCue(sounds, UI_CONFIRM);
			stateMachine.change(StateName.Play, {
				character: CHOICES[this.selectedIndex].name,
			});
		} else if (input.isKeyPressed(Input.KEYS.ESCAPE)) {
			playCue(sounds, UI_CONFIRM);
			stateMachine.change(StateName.TitleScreen);
		}
	}

	/**
	 * Highlights a knight, ticking only when the choice actually changes
	 *
	 * @param {number} index Knight to highlight
	 * @returns {void}
	 */
	select(index) {
		if (index === this.selectedIndex) {
			return;
		}

		this.selectedIndex = index;
		playCue(this.game.sounds, UI_MOVE);
	}

	/**
	 * Draws both knights, brightening the chosen one
	 *
	 * @param {CanvasRenderingContext2D} context
	 * @returns {void}
	 */
	render(context) {
		drawBackdrop(context, this.game.images.get(ImageName.Courtyard), this.time);

		drawText(context, "Choose your knight", CANVAS_WIDTH / 2, 50, {
			size: 30,
			colour: Colour.Gold,
		});

		CHOICES.forEach((choice, index) => {
			const isSelected = index === this.selectedIndex;
			const x = PREVIEW_X[index];

			context.save();
			context.globalAlpha = isSelected ? 1 : UNSELECTED_ALPHA;
			this.previews[index].render(context, x, 220, 2, index === 1);
			context.restore();

			drawText(context, choice.label, x, 248, {
				size: isSelected ? 20 : 18,
				colour: isSelected ? Colour.Gold : Colour.Dim,
			});
			drawText(context, choice.blurb, x, 268, {
				size: 12,
				colour: isSelected ? Colour.Parchment : Colour.Dim,
			});
			drawText(context, choice.stats, x, 284, {
				size: 12,
				colour: isSelected ? Colour.Parchment : Colour.Dim,
			});
		});

		drawText(
			context,
			"A / D to choose    Enter to fight    Escape to go back",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 16,
			{ size: 12, colour: Colour.Dim },
		);
	}
}
