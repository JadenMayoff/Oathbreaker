import Animation from "@lib/Animation.js";
import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import { playCue } from "@src/audio.js";
import { SWING_LIGHT } from "@src/config/sounds.js";
import { Direction, PlayerStateName } from "@src/enums.js";
import { loadStrip } from "@src/sprites.js";
import PlayerState from "./PlayerState.js";

/**
 * Returns the last frame that can hit, so a queued combo can cut the
 * recovery frames short.
 *
 * @param {AttackDefinition} attack Attack to read.
 * @returns {number} Last active frame index.
 */
function lastActiveFrame(attack) {
	const windows = attack.activeWindows;

	return windows[windows.length - 1][1];
}

/**
 * The J light combo. Plays one swing, keeps the hitbox live only on its
 * active frames, and chains into the next swing if J is pressed once the
 * swing has started hitting. Movement is locked while swinging.
 *
 * @extends {PlayerState<AttackStateProps>}
 */
export default class PlayerAttackState extends PlayerState {
	/** @type {Map<string, Sprite[]>} */
	framesByImage = new Map();

	/** @type {AttackDefinition | undefined} */
	attack;

	/** @type {number} Which hit of the combo is playing, starting at 0. */
	comboStep = 0;

	/** @type {boolean} Whether J was pressed in time to chain. */
	isComboQueued = false;

	/** @type {number} Index of the live window in attack.activeWindows, or -1. */
	activeWindow = -1;

	/**
	 * Slices every strip this state can play once, up front.
	 *
	 * @param {GameServices} game Browser and game services.
	 * @param {Player} player Player that owns this state.
	 */
	constructor(game, player) {
		super(game, player);

		for (const attack of this.getAttacks()) {
			this.framesByImage.set(
				attack.image,
				loadStrip(game.images.get(attack.image)),
			);
		}
	}

	/**
	 * Returns every attack this state can play. The heavy state overrides it.
	 *
	 * @returns {readonly AttackDefinition[]} Attacks to preload.
	 */
	getAttacks() {
		return this.player.attacks.light;
	}

	/**
	 * Picks the swing to play on entry. The heavy state overrides it.
	 *
	 * @param {AttackStateProps} props Transition data.
	 * @returns {AttackDefinition} Swing to play.
	 */
	selectAttack(props) {
		return this.player.attacks.light[props.comboStep ?? 0];
	}

	/**
	 * Returns whether another light swing follows this one.
	 *
	 * @returns {boolean} Whether J can queue a chain right now.
	 */
	canQueueCombo() {
		return this.comboStep < this.player.attacks.light.length - 1;
	}

	/**
	 * Starts the chosen swing from its first frame.
	 *
	 * @param {AttackStateProps} props Which combo step to play.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.comboStep = props.comboStep ?? 0;
		this.isComboQueued = false;
		this.activeWindow = -1;

		const attack = this.selectAttack(props);
		const frames = this.framesByImage.get(attack.image);

		if (!frames) {
			throw new Error(`No frames were loaded for ${attack.image}.`);
		}

		this.attack = attack;
		this.animation = new Animation(frames, attack.frameInterval, 1);

		this.playSwingSound();
	}

	/**
	 * Whooshes the light swing. The second combo hit is a little higher.
	 *
	 * @returns {void}
	 */
	playSwingSound() {
		playCue(
			this.game.sounds,
			SWING_LIGHT,
			this.player.swingPitch * (1 + this.comboStep * 0.08),
		);
	}

	/**
	 * Tracks the live window, lunges, buffers the combo, then chains or
	 * returns to idle.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		const { attack, animation } = this;

		if (!attack || !animation) {
			return;
		}

		const frame = animation.currentFrame;

		this.updateActiveWindow(attack, frame);
		this.updateLunge(attack, frame, dt);

		if (
			!this.player.heavyOnly &&
			this.canQueueCombo() &&
			frame >= attack.activeWindows[0][0] &&
			this.game.input.isKeyPressed(Input.KEYS.J)
		) {
			this.isComboQueued = true;
		}

		if (
			!this.player.heavyOnly &&
			this.isComboQueued &&
			frame > lastActiveFrame(attack)
		) {
			this.player.stateMachine.change(PlayerStateName.Attack, {
				comboStep: this.comboStep + 1,
			});
			return;
		}

		if (animation.isDone()) {
			this.player.stateMachine.change(PlayerStateName.Idle, {});
		}
	}

	/**
	 * Finds which active window the frame is in. Entering a new window
	 * forgets past hits, so a double swing can hit the same enemy twice.
	 *
	 * @param {AttackDefinition} attack Attack being swung.
	 * @param {number} frame Current frame index.
	 * @returns {void}
	 */
	updateActiveWindow(attack, frame) {
		const index = attack.activeWindows.findIndex(
			([first, last]) => frame >= first && frame <= last,
		);

		if (index !== -1 && index !== this.activeWindow) {
			this.hitEnemies.clear();
		}

		this.activeWindow = index;
	}

	/**
	 * Steps forward during the attack's lunge frames, stopping at walls.
	 *
	 * @param {AttackDefinition} attack Attack being swung.
	 * @param {number} frame Current frame index.
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updateLunge(attack, frame, dt) {
		const { lunge } = attack;

		if (!lunge || frame < lunge.frames[0] || frame > lunge.frames[1]) {
			return;
		}

		const frameCount = lunge.frames[1] - lunge.frames[0] + 1;
		const speed = lunge.distance / (frameCount * attack.frameInterval);
		const step = speed * dt;

		this.player.moveBy(
			this.player.facing === Direction.Right ? step : -step,
			0,
		);
	}

	/**
	 * Returns the swing's lane band while a window is live.
	 *
	 * @returns {CollisionRectangle | undefined} Active hitbox, if any.
	 */
	getHitbox() {
		if (!this.attack || this.activeWindow === -1) {
			return undefined;
		}

		return this.player.getAttackHitbox(this.attack);
	}

	/** @returns {AttackDefinition | undefined} Swing being played. */
	get currentAttack() {
		return this.attack;
	}
}
