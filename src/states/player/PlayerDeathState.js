import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { DEATH_FRAME_INTERVAL } from "@src/config/combat.js";
import { loadStrip } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

/** Plays the death strip once and holds the last frame. */
export default class PlayerDeathState extends PlayerState {
	/** @type {Sprite[]} */
	deathFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);
		this.deathFrames = loadStrip(game.images.get(player.deathImage));
	}

	/**
	 * Starts the death strip. It does not return to idle.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.animation = new Animation(this.deathFrames, DEATH_FRAME_INTERVAL, 1);
	}
}
