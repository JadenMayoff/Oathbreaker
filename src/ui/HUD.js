import { CANVAS_WIDTH } from "@src/config.js";
import { Colour, drawText } from "@src/ui/style.js";

/** Gap from the screen edge. */
const MARGIN = 12;

const PIP_WIDTH = 14;
const PIP_HEIGHT = 8;
const PIP_GAP = 3;

const METER_X = 26;
const METER_Y = 26;
const METER_WIDTH = 60;
const METER_HEIGHT = 5;

/** X of the soul and flask icons, measured from the right edge */
const ICON_X = CANVAS_WIDTH - 56;

/** Radians per second the last health pip pulses */
const LOW_HEALTH_PULSE_SPEED = 8;

/**
 * The arena HUD: health, heavy cooldown, souls, and flasks, drawn in
 * screen space so it stays still while the camera and shake move.
 */
export default class HUD {
	/** @type {number} Seconds since the HUD started, for the low-health pulse */
	time = 0;

	/**
	 * @param {number} dt
	 * @returns {void}
	 */
	update(dt) {
		this.time += dt;
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context
	 * @param {Player} player Knight whose stats are shown
	 * @returns {void}
	 */
	render(context, player) {
		context.save();
		this.renderHealth(context, player);
		this.renderHeavyMeter(context, player);
		this.renderSouls(context, player);
		this.renderFlasks(context, player);
		context.restore();
	}

	/**
	 * One red pip per point of health, dark when lost. The last pip pulses.
	 *
	 * @param {CanvasRenderingContext2D} context
	 * @param {Player} player
	 * @returns {void}
	 */
	renderHealth(context, player) {
		const pulse =
			player.health === 1
				? 0.6 + 0.4 * Math.sin(this.time * LOW_HEALTH_PULSE_SPEED)
				: 1;

		for (let index = 0; index < player.maxHealth; index += 1) {
			const x = MARGIN + index * (PIP_WIDTH + PIP_GAP);
			const isFull = index < player.health;

			context.fillStyle = Colour.Ink;
			context.fillRect(x - 1, MARGIN - 1, PIP_WIDTH + 2, PIP_HEIGHT + 2);

			context.globalAlpha = isFull ? pulse : 1;
			context.fillStyle = isFull ? Colour.Blood : Colour.EmptyPip;
			context.fillRect(x, MARGIN, PIP_WIDTH, PIP_HEIGHT);
			context.globalAlpha = 1;

			if (isFull) {
				context.fillStyle = "rgba(255, 255, 255, 0.25)";
				context.fillRect(x, MARGIN, PIP_WIDTH, 2);
			}
		}
	}

	/**
	 * Fills as the heavy attack recharges and turns gold when it is ready.
	 *
	 * @param {CanvasRenderingContext2D} context
	 * @param {Player} player
	 * @returns {void}
	 */
	renderHeavyMeter(context, player) {
		const progress = player.heavyCooldownProgress;
		const isReady = progress === 1;

		drawText(context, "K", MARGIN, METER_Y + 6, {
			size: 10,
			colour: isReady ? Colour.Gold : Colour.Dim,
			align: "left",
		});

		context.fillStyle = Colour.Ink;
		context.fillRect(
			METER_X - 1,
			METER_Y - 1,
			METER_WIDTH + 2,
			METER_HEIGHT + 2,
		);
		context.fillStyle = isReady ? Colour.Gold : Colour.Charging;
		context.fillRect(
			METER_X,
			METER_Y,
			Math.round(METER_WIDTH * progress),
			METER_HEIGHT,
		);
	}

	/**
	 * A gold diamond and the soul count.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Player} player Knight whose souls are shown.
	 * @returns {void}
	 */
	renderSouls(context, player) {
		const y = 17;

		context.fillStyle = Colour.Gold;
		context.beginPath();
		context.moveTo(ICON_X, y - 6);
		context.lineTo(ICON_X + 5, y);
		context.lineTo(ICON_X, y + 6);
		context.lineTo(ICON_X - 5, y);
		context.closePath();
		context.fill();

		drawText(context, `${player.souls}`, ICON_X + 10, y + 5, {
			size: 14,
			colour: Colour.Gold,
			align: "left",
		});
	}

	/**
	 * A small green flask and how many are left
	 *
	 * @param {CanvasRenderingContext2D} context
	 * @param {Player} player
	 * @returns {void}
	 */
	renderFlasks(context, player) {
		const y = 38;

		context.fillStyle = Colour.Parchment;
		context.fillRect(ICON_X - 2, y - 9, 4, 4);
		context.fillStyle = Colour.Heal;
		context.beginPath();
		context.arc(ICON_X, y, 5, 0, Math.PI * 2);
		context.fill();

		drawText(context, `${player.flasks}`, ICON_X + 10, y + 5, {
			size: 14,
			colour: Colour.Heal,
			align: "left",
		});
	}
}
