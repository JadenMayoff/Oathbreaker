import { playCue } from "@src/audio.js";
import {
	FLAME_GOLEM_ERUPTION,
	FLAME_GOLEM_FLAME_BURST,
} from "@src/config/attacks.js";
import {
	GOLEM_ERUPTION,
	GOLEM_FLAME_BURST,
	GOLEM_PUNCH,
} from "@src/config/sounds.js";
import { loadStrip } from "@src/sprites.js";
import EnemyAttackState from "@src/states/enemy/EnemyAttackState.js";

/**
 * Sound for one golem swing. The punch is the fallback.
 *
 * @param {AttackDefinition} attack Swing that just started.
 * @returns {SoundCue} Cue to play.
 */
function cueForAttack(attack) {
	if (attack === FLAME_GOLEM_ERUPTION) {
		return GOLEM_ERUPTION;
	}

	if (attack === FLAME_GOLEM_FLAME_BURST) {
		return GOLEM_FLAME_BURST;
	}

	return GOLEM_PUNCH;
}

/** Seconds after the swing starts before the punch and eruption are heard. */
const IMPACT_SOUND_DELAY = 1;

/**
 * Plays whichever Flame Golem swing was chosen for this phase. The strip is
 * loaded on enter, because one golem uses more than one attack.
 */
export default class BossAttackState extends EnemyAttackState {
	/** @type {AttackDefinition | undefined} */
	chosenAttack;

	/**
	 * Loads the chosen strip, then plays it once with that swing's timing.
	 *
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		const attack = this.enemy.chooseAttack();
		this.chosenAttack = attack;
		this.attackFrames = loadStrip(this.game.images.get(attack.image));
		super.enter(props);
		this.playAttackSound(attack);
	}

	/**
	 * Plays this swing's clip. The punch and the eruption wait so the sound
	 * lands with the impact. The flame burst plays as the swing starts.
	 * Leaving the swing early cancels a waiting clip.
	 *
	 * @param {AttackDefinition} attack Swing that just started.
	 * @returns {void}
	 */
	playAttackSound(attack) {
		const cue = cueForAttack(attack);

		if (attack === FLAME_GOLEM_FLAME_BURST) {
			playCue(this.game.sounds, cue);
			return;
		}

		this.timer.after(IMPACT_SOUND_DELAY, () => {
			playCue(this.game.sounds, cue);
		});
	}

	/** @returns {AttackDefinition} The swing chosen when this attack started. */
	get attack() {
		return this.chosenAttack ?? super.attack;
	}
}
