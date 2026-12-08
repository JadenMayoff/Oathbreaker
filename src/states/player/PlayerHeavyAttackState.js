import PlayerAttackState from "./PlayerAttackState.js";

/**
 * The K heavy strike (Attack 3). Shares the light attack's frame windows,
 * hitbox, and lunge, but plays the class's heavy swing, never chains, and
 * starts the heavy cooldown.
 */
export default class PlayerHeavyAttackState extends PlayerAttackState {
	/**
	 * @returns {readonly AttackDefinition[]} Only the heavy swing.
	 */
	getAttacks() {
		return [this.player.attacks.heavy];
	}

	/**
	 * @param {AttackStateProps} _props Unused; there is only one heavy swing.
	 * @returns {AttackDefinition} The heavy swing.
	 */
	selectAttack(_props) {
		return this.player.attacks.heavy;
	}

	/** @returns {boolean} Always false: the heavy strike ends the combo. */
	canQueueCombo() {
		return false;
	}

	/**
	 * Starts the swing and the cooldown together.
	 *
	 * @param {AttackStateProps} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.player.startHeavyCooldown();
	}
}