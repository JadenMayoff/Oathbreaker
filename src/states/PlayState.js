import { isAABBCollision } from "@lib/Collision.js";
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
	 * Spawns the chosen knight and the lane cast, and lists debug values.
	 *
	 * @param {PlayStateProps} props Chosen character.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);

		const player = createPlayer(this.game, props.character);

		this.player = player;
		this.enemies = [
			new GreatswordSkeleton(
				this.game,
				player,
				GREATSWORD_SKELETON_SPAWN_X,
				GREATSWORD_SKELETON_SPAWN_Y,
			),
			new ArmoredOrc(
				this.game,
				player,
				ARMORED_ORC_SPAWN_X,
				ARMORED_ORC_SPAWN_Y,
			),
			new DemonBoss(
				this.game,
				player,
				DEMON_BOSS_SPAWN_X,
				DEMON_BOSS_SPAWN_Y,
			),
		];

		this.game.debug.watch("Player", {
			state: () => player.state.constructor.name,
			health: () => `${player.health} / ${player.maxHealth}`,
			heavyCooldown: () => player.heavyCooldown.toFixed(2),
			facing: () => player.facing,
		});
	}

	/**
	 * Updates the cast, then lets the knight's swing hit enemies.
	 * F applies a test hit so hurt and death can be seen.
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

		this.checkPlayerAttack(player);
	}

	/**
	 * Damages every enemy whose feet are inside the knight's live lane band.
	 * The band's height is the attack's Y-lane tolerance, so one AABB test
	 * checks both horizontal reach and lane alignment.
	 *
	 * @param {Player} player Knight whose swing is checked.
	 * @returns {void}
	 */
	checkPlayerAttack(player) {
		const state = player.state;
		const hitbox = state.getHitbox();
		const attack = state.currentAttack;

		if (!hitbox || !attack) {
			return;
		}

		for (const enemy of this.enemies) {
			if (
				enemy.isDead ||
				!state.canHit(enemy) ||
				!isAABBCollision(hitbox, enemy.getFeetBox())
			) {
				continue;
			}

			enemy.takeDamage(attack.damage, player.position, attack.knockback);
			state.confirmHit(enemy);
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

		if (this.game.debug.isVisible) {
			this.renderDebug(context, actors, player);
		}

		context.fillStyle = "white";
		context.textAlign = "left";
		context.font = "12px sans-serif";
		context.fillText(
			"WASD move   J light   K heavy   F test hit   Q debug",
			20,
			14,
		);
	}

	/**
	 * Draws hurtboxes (blue), feet lines (yellow), and the knight's live
	 * hitbox (orange) for tuning reach and lane tolerance.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Actor[]} actors Everyone in the arena.
	 * @param {Player} player Knight whose hitbox is drawn.
	 * @returns {void}
	 */
	renderDebug(context, actors, player) {
		context.save();
		context.lineWidth = 1;

		for (const actor of actors) {
			const hurtbox = actor.getHurtbox();
			const feet = actor.getFeetBox();

			context.strokeStyle = "rgba(0, 160, 255, 0.9)";
			context.strokeRect(
				Math.round(hurtbox.x) + 0.5,
				Math.round(hurtbox.y) + 0.5,
				hurtbox.width,
				hurtbox.height,
			);
			context.fillStyle = "rgba(255, 230, 0, 0.9)";
			context.fillRect(feet.x, feet.y, feet.width, feet.height);
		}

		const hitbox = player.state.getHitbox();

		if (hitbox) {
			context.fillStyle = "rgba(255, 140, 0, 0.45)";
			context.fillRect(hitbox.x, hitbox.y, hitbox.width, hitbox.height);
		}

		context.restore();
	}
}