import State from "@lib/State.js";
import Vector from "@lib/Vector.js";
import {
	ARENA,
	ARMORED_ORC_SPAWN_X,
	ARMORED_ORC_SPAWN_Y,
	DEBUG_HIT_DAMAGE,
	DEMON_BOSS_SPAWN_X,
	DEMON_BOSS_SPAWN_Y,
	FRAME_SIZE,
	GREATSWORD_SKELETON_SPAWN_X,
	GREATSWORD_SKELETON_SPAWN_Y,
	PLAYER_SPAWN_X,
	PLAYER_SPAWN_Y,
} from "@src/config/combat.js";
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	DEBUG_HURT_KEY,
	DEBUG_TOGGLE_KEY,
} from "@src/config.js";
import ArmoredOrc from "@src/entities/ArmoredOrc.js";
import DemonBoss from "@src/entities/DemonBoss.js";
import GreatswordSkeleton from "@src/entities/GreatswordSkeleton.js";
import Knight from "@src/entities/Knight.js";
import KnightTemplar from "@src/entities/KnightTemplar.js";
import { CharacterName, Direction } from "@src/enums.js";

/**
 * Builds the knight chosen on the select screen.
 *
 * @param {GameServices} services Browser and game services.
 * @param {string} character CharacterName value.
 * @returns {Player} The spawned knight.
 */
function createPlayer(services, character) {
	if (character === CharacterName.KnightTemplar) {
		return new KnightTemplar(services, PLAYER_SPAWN_X, PLAYER_SPAWN_Y);
	}

	return new Knight(services, PLAYER_SPAWN_X, PLAYER_SPAWN_Y);
}

/**
 * Runs the arena: one knight, two lane enemies, and the Flame Golem boss.
 *
 * @extends {State<PlayStateProps>}
 */
export default class PlayState extends State {
	/** @type {Player | undefined} */
	player;

	/** @type {Enemy[]} */
	enemies = [];

	/**
	 * Spawns the chosen knight and the lane cast.
	 *
	 * @param {PlayStateProps} props Chosen character.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.player = createPlayer(this.game, props.character);
		this.enemies = [
			new GreatswordSkeleton(
				this.game,
				this.player,
				GREATSWORD_SKELETON_SPAWN_X,
				GREATSWORD_SKELETON_SPAWN_Y,
			),
			new ArmoredOrc(
				this.game,
				this.player,
				ARMORED_ORC_SPAWN_X,
				ARMORED_ORC_SPAWN_Y,
			),
			new DemonBoss(
				this.game,
				this.player,
				DEMON_BOSS_SPAWN_X,
				DEMON_BOSS_SPAWN_Y,
			),
		];
	}

	/**
	 * Updates the cast. F applies a test hit so hurt and death can be seen.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const { debug, input } = this.game;
		const player = this.player;

		if (!player) {
			return;
		}

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}

		if (input.isKeyPressed(DEBUG_HURT_KEY)) {
			const sourceX =
				player.facing === Direction.Left
					? player.position.x - FRAME_SIZE
					: player.position.x + FRAME_SIZE;

			player.takeDamage(
				DEBUG_HIT_DAMAGE,
				new Vector(sourceX, player.position.y),
			);
		}

		player.update(dt);

		for (const enemy of this.enemies) {
			enemy.update(dt);
		}
	}

	/**
	 * Draws the floor, the wall margin, and the cast from back to front.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const player = this.player;

		if (!player) {
			return;
		}

		context.fillStyle = "#14110f";
		context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
		context.fillStyle = "#3a332c";
		context.fillRect(ARENA.x, ARENA.y, ARENA.width, ARENA.height);

		/** @type {Actor[]} */
		const actors = [player, ...this.enemies];
		actors.sort((a, b) => a.sortY - b.sortY);

		for (const actor of actors) {
			actor.render(context);
		}

		context.fillStyle = "white";
		context.textAlign = "left";
		context.font = "12px sans-serif";
		context.fillText("WASD move    F test hit", 20, 14);
	}
}
