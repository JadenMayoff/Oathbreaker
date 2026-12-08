import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { WALK_FRAME_INTERVAL } from "@src/config/combat.js";
import { EnemyStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import EnemyState from "./EnemyState.js";

/** Waits beside the player, facing them, until the attack is ready. */
export default class EnemyIdleState extends EnemyState {
	/** @type {Sprite[]} */
	idleFrames;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Enemy} enemy Enemy that owns this state.
	 */
	constructor(game, enemy) {
		super(game, enemy);
		this.idleFrames = loadStrip(game.images.get(enemy.idleImage));
	}

	/**
	 * Starts the idle loop.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.animation = new Animation(this.idleFrames, WALK_FRAME_INTERVAL);
	}

	/**
	 * Attacks when lined up and off cooldown, or walks back to the slot if
	 * the player moved away.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		if (this.enemy.player.isDead) {
			return;
		}

		if (!this.enemy.isInAttackPosition()) {
			this.enemy.stateMachine.change(EnemyStateName.Walk, {});
			return;
		}

		this.enemy.facePlayer();

		if (this.enemy.canAttack) {
			this.enemy.stateMachine.change(EnemyStateName.Attack, {});
		}
	}
}
