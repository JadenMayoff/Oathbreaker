import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { playCue } from "@src/audio.js";
import { SHOP_BUY, UI_MOVE, UI_REFUSE } from "@src/config/sounds.js";
import {
	ATTACK_COST,
	FLASK_COST,
	HEAVY_COOLDOWN_COST,
	MAX_HP_COST,
} from "@src/config/upgrades.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { UpgradeName } from "@src/enums.js";
import { uiFont } from "@src/ui/style.js";

/**
 * One row in the shrine menu.
 *
 * @typedef {Object} ShopOffer
 * @property {string} name UpgradeName value.
 * @property {string} label Text shown for the row.
 * @property {(player: Player) => string} detail Current stat.
 * @property {(player: Player) => string} price Cost, or MAX when it cannot go further.
 * @property {(player: Player) => string | undefined} refuseReason Why a buy was refused.
 * @property {(player: Player) => boolean} apply Spends souls and changes the stat.
 */

/** @type {readonly ShopOffer[]} */
const OFFERS = [
	{
		name: UpgradeName.MaxHp,
		label: "Max HP",
		detail: (player) => `${player.maxHealth}`,
		price: () => `${MAX_HP_COST} souls`,
		refuseReason: (player) =>
			player.souls < MAX_HP_COST ? "Not enough souls" : undefined,
		apply: (player) => player.upgradeMaxHealth(),
	},
	{
		name: UpgradeName.Attack,
		label: "Attack damage",
		detail: (player) => `+${player.attackDamageBonus}`,
		price: () => `${ATTACK_COST} souls`,
		refuseReason: (player) =>
			player.souls < ATTACK_COST ? "Not enough souls" : undefined,
		apply: (player) => player.upgradeAttack(),
	},
	{
		name: UpgradeName.HeavyCooldown,
		label: "Heavy cooldown",
		detail: (player) => `${player.effectiveHeavyCooldown.toFixed(1)}s`,
		price: (player) =>
			player.canReduceHeavyCooldown ? `${HEAVY_COOLDOWN_COST} souls` : "MAX",
		refuseReason: (player) => {
			if (!player.canReduceHeavyCooldown) {
				return "Already as short as it can be";
			}

			if (player.souls < HEAVY_COOLDOWN_COST) {
				return "Not enough souls";
			}

			return undefined;
		},
		apply: (player) => player.upgradeHeavyCooldown(),
	},
	{
		name: UpgradeName.Flask,
		label: "Flask refill",
		detail: (player) => `${player.flasks}`,
		price: () => `${FLASK_COST} souls`,
		refuseReason: (player) =>
			player.souls < FLASK_COST ? "Not enough souls" : undefined,
		apply: (player) => player.upgradeFlask(),
	},
];

const PANEL = { x: 100, y: 28, width: 440, height: 304 };

/**
 * Menu for spending souls. PlayState freezes the arena while this is open
 * and closes it when isClosed becomes true. It is not a global state, because
 * changing the global machine would respawn the arena.
 *
 * @extends {State<UpgradeShopStateProps>}
 */
export default class UpgradeShopState extends State {
	/** @type {number} */
	selectedIndex = 0;

	/** @type {string} */
	notice = "";

	/** @type {boolean} */
	isClosed = false;

	/**
	 * Starts on the first row with no warning.
	 *
	 * @param {UpgradeShopStateProps} props The knight being upgraded.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.selectedIndex = 0;
		this.notice = "";
		this.isClosed = false;
	}

	/**
	 * Moves the highlight, buys the selected row, or leaves.
	 *
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { input } = this.game;
		const offer = OFFERS[this.selectedIndex];

		if (!offer) {
			return;
		}

		if (
			input.isKeyPressed(Input.KEYS.W) ||
			input.isKeyPressed(Input.KEYS.ARROW_UP)
		) {
			this.selectedIndex =
				(this.selectedIndex - 1 + OFFERS.length) % OFFERS.length;
			this.notice = "";
		} else if (
			input.isKeyPressed(Input.KEYS.S) ||
			input.isKeyPressed(Input.KEYS.ARROW_DOWN)
		) {
			this.selectedIndex = (this.selectedIndex + 1) % OFFERS.length;
			this.notice = "";
		} else if (input.isKeyPressed(Input.KEYS.ENTER)) {
			this.buy(offer);
		} else if (input.isKeyPressed(Input.KEYS.ESCAPE)) {
			this.isClosed = true;
		}
	}

	/**
	 * Buys a row, or remembers why it could not.
	 *
	 * @param {ShopOffer} offer Row to buy.
	 * @returns {void}
	 */
	buy(offer) {
		const player = this.activeProps.player;
		const reason = offer.refuseReason(player);

		if (reason) {
			this.notice = reason;
			playCue(this.game.sounds, UI_REFUSE);
			return;
		}

		offer.apply(player);
		this.notice = "";
		playCue(this.game.sounds, SHOP_BUY);
	}

	/**
	 * Draws the dim panel, the four rows, and the wallet.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const player = this.activeProps.player;

		context.fillStyle = "rgba(8, 6, 5, 0.82)";
		context.fillRect(PANEL.x, PANEL.y, PANEL.width, PANEL.height);
		context.strokeStyle = "#f2d48a";
		context.strokeRect(PANEL.x + 0.5, PANEL.y + 0.5, PANEL.width, PANEL.height);

		context.textAlign = "center";
		context.fillStyle = "#f2d48a";
		context.font = uiFont(24);
		context.fillText("Soul Shrine", CANVAS_WIDTH / 2, 58);
		context.font = uiFont(14);
		context.fillText(`Souls ${player.souls}`, CANVAS_WIDTH / 2, 82);

		context.font = uiFont(18);
		OFFERS.forEach((offer, index) => {
			const marker = index === this.selectedIndex ? ">" : " ";
			context.fillStyle = index === this.selectedIndex ? "#f2d48a" : "white";
			context.fillText(
				`${marker} ${offer.label}   ${offer.detail(player)}   ${offer.price(player)}`,
				CANVAS_WIDTH / 2,
				118 + index * 36,
			);
		});

		context.font = uiFont(14);
		context.fillStyle = "#e07a7a";
		context.fillText(this.notice, CANVAS_WIDTH / 2, 268);

		context.fillStyle = "white";
		context.fillText(
			"W / S to choose    Enter to buy    Escape to leave",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 52,
		);
	}
}
