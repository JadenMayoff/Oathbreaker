import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { DEATH_FRAME_INTERVAL } from "@src/config/combat.js";
import { loadStrip } from "@src/sprites.js";
import EnemyState from "./EnemyState.js";

/** Plays the death strip once and holds the last frame. */
export default class EnemyDeathState extends EnemyState {
	/** @type {Sprite[]} */
	deathFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Enemy} enemy Enemy that owns this state.
	 */
	constructor(game, enemy) {
		super(game, enemy);
		this.deathFrames = loadStrip(game.images.get(enemy.deathImage));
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
