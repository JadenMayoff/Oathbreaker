import Animation from "@lib/Animation.js";
import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import Timer from "@lib/Timer.js";
import { Direction, PlayerStateName } from "@src/enums.js";

/**
 * Base state for one knight behavior, its animation, and its timer. It is
 * also the combat contract PlayState reads each frame: most states have no
 * hitbox, and attack states override what applies to them.
 *
 * @template [Props=unknown] Transition data type.
 * @extends {State<Props>}
 */
export default class PlayerState extends State {
	/** @type {Player} */
	player;

	/** @type {Animation<Sprite> | undefined} */
	animation;

	/** @type {Timer} */
	timer = new Timer();

	/**
	 * Enemies the current swing window already hit, so each is hit once.
	 *
	 * @type {Set<Enemy>}
	 */
	hitEnemies = new Set();

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game);
		this.player = player;
	}

	/**
	 * Starts each visit with nothing hit yet.
	 *
	 * @param {Props} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.hitEnemies.clear();
	}

	/**
	 * Advances this state's animation and scheduled work.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.animation?.update(dt);
		this.timer.update(dt);
	}

	/** Cancels scheduled work so it cannot fire after leaving this state. @returns {void} */
	exit() {
		this.timer.cancelAll();
		super.exit();
	}

	/**
	 * Returns the live attack hitbox. Most states have none.
	 *
	 * @returns {CollisionRectangle | undefined} Active hitbox, if any.
	 */
	getHitbox() {
		return undefined;
	}

	/** @returns {AttackDefinition | undefined} Attack being swung, if any. */
	get currentAttack() {
		return undefined;
	}

	/**
	 * Returns whether the current swing window can still hit an enemy.
	 *
	 * @param {Enemy} enemy Enemy inside the hitbox.
	 * @returns {boolean} Whether it has not been hit by this window yet.
	 */
	canHit(enemy) {
		return !this.hitEnemies.has(enemy);
	}

	/**
	 * Records a hit so this swing window cannot hit that enemy again.
	 *
	 * @param {Enemy} enemy Enemy that was hit.
	 * @returns {void}
	 */
	confirmHit(enemy) {
		this.hitEnemies.add(enemy);
	}

	/**
	 * Raises the shield while L or Shift is held and there is stamina.
	 * Idle and Walk call this before attacking or moving.
	 *
	 * @returns {boolean} Whether the block started and the caller should stop.
	 */
	tryStartBlock() {
		if (!this.player.isBlockHeld() || !this.player.canBlock) {
			return false;
		}

		this.player.stateMachine.change(PlayerStateName.Block, {});
		return true;
	}

	/**
	 * Starts an attack for a pressed key. Idle and Walk call this before
	 * moving. K is read even on cooldown so the press is not saved for later.
	 * J does nothing during the golem fight.
	 *
	 * @returns {boolean} Whether an attack started and the caller should stop.
	 */
	tryStartAttack() {
		const { input } = this.game;

		if (!this.player.heavyOnly && input.isKeyPressed(Input.KEYS.J)) {
			this.player.stateMachine.change(PlayerStateName.Attack, {
				comboStep: 0,
			});
			return true;
		}

		if (input.isKeyPressed(Input.KEYS.K) && this.player.canHeavyAttack) {
			this.player.stateMachine.change(PlayerStateName.HeavyAttack, {});
			return true;
		}

		return false;
	}

	/**
	 * Draws the current frame, flipped when the knight faces left.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const sprite = this.animation?.getCurrentFrame();

		if (!sprite) {
			return;
		}

		this.player.renderFrame(context, {
			sprite,
			isMirrored: this.player.facing === Direction.Left,
		});
	}
}
