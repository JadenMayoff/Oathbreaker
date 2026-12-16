import { loadStrip } from "@src/sprites.js";
import EnemyAttackState from "@src/states/enemy/EnemyAttackState.js";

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
	}

	/** @returns {AttackDefinition} The swing chosen when this attack started. */
	get attack() {
		return this.chosenAttack ?? super.attack;
	}
}
