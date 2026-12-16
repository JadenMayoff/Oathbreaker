import Input from "@lib/Input.js";
import StateMachine from "@lib/StateMachine.js";
import { playCue } from "@src/audio.js";
import { KNIGHT_ATTACKS } from "@src/config/attacks.js";
import {
	BLINK_INTERVAL,
	BLOCK_INVULNERABILITY,
	BLOCK_STAMINA_COST_PER_DAMAGE,
	BOSS_PLAYER_FLASKS,
	BOSS_PLAYER_HEALTH,
	DAMAGE_COOLDOWN,
	GUARD_BREAK_REGEN_DELAY,
	KNIGHT_BLOCK_PUSHBACK,
	KNIGHT_MAX_HEALTH,
	KNIGHT_MAX_STAMINA,
	KNIGHT_SPEED,
	STAMINA_BAR_HEIGHT,
	STAMINA_BAR_WIDTH,
	STAMINA_REGEN,
	STAMINA_REGEN_DELAY,
} from "@src/config/combat.js";
import { FLASK_OPEN, HEAL } from "@src/config/sounds.js";
import {
	ATTACK_COST,
	ATTACK_GAIN,
	FLASK_COST,
	FLASK_GAIN,
	FLASK_HEAL,
	HEAL_FLASH_DURATION,
	HEAVY_COOLDOWN_COST,
	HEAVY_COOLDOWN_MIN,
	HEAVY_COOLDOWN_REDUCTION,
	MAX_HP_COST,
	MAX_HP_GAIN,
	STARTING_FLASKS,
} from "@src/config/upgrades.js";
import {
	Direction,
	HitResult,
	ImageName,
	PlayerStateName,
} from "@src/enums.js";
import PlayerAttackState from "@src/states/player/PlayerAttackState.js";
import PlayerBlockState from "@src/states/player/PlayerBlockState.js";
import PlayerDeathState from "@src/states/player/PlayerDeathState.js";
import PlayerHeavyAttackState from "@src/states/player/PlayerHeavyAttackState.js";
import PlayerHurtState from "@src/states/player/PlayerHurtState.js";
import PlayerIdleState from "@src/states/player/PlayerIdleState.js";
import PlayerState from "@src/states/player/PlayerState.js";
import PlayerWalkState from "@src/states/player/PlayerWalkState.js";
import Actor from "./Actor.js";

/**
 * Shop combat stats set aside while the golem fight uses its own loadout.
 *
 * @typedef {Object} BossLoadout
 * @property {number} maxHealth
 * @property {number} health
 * @property {number} flasks
 * @property {number} attackDamageBonus
 * @property {number} heavyCooldownReduction
 * @property {number} heavyCooldown
 */

/**
 * Shared movement, health, and sprite flipping for both playable knights.
 * Subclasses override stats and which strips to play, then build the machine.
 */
export default class Player extends Actor {
	/** @type {GameServices} */
	services;

	/** @type {number} */
	speed = KNIGHT_SPEED;

	/** @type {number} */
	health = KNIGHT_MAX_HEALTH;

	/** @type {number} */
	maxHealth = KNIGHT_MAX_HEALTH;

	/** @type {number} Souls collected from defeated enemies. */
	souls = 0;

	/** @type {number} Healing drinks left. H spends one. */
	flasks = STARTING_FLASKS;

	/** @type {number} Health restored by one flask. */
	flaskHeal = FLASK_HEAL;

	/** @type {number} Seconds of green outline left after a drink. 0 means none. */
	healFlash = 0;

	/** @type {number} Extra damage added to every swing. */
	attackDamageBonus = 0;

	/** @type {number} Seconds removed from this class's heavy cooldown. */
	heavyCooldownReduction = 0;

	/**
	 * Shop combat stats set aside for the golem fight. Absent outside that fight.
	 * @type {BossLoadout | undefined}
	 */
	savedLoadout;

	/** @type {boolean} Whether J is ignored and only the heavy swing is allowed. */
	heavyOnly = false;

	/** @type {number} */
	damageCooldown = 0;

	/** @type {string} */
	idleImage = ImageName.KnightIdle;

	/** @type {string} */
	walkImage = ImageName.KnightWalk;

	/** @type {string} */
	hurtImage = ImageName.KnightHurt;

	/** @type {string} */
	deathImage = ImageName.KnightDeath;

	/** Light combo, heavy strike, and heavy cooldown.
	 * @type {AttackSet}
	 */
	attacks = KNIGHT_ATTACKS;

	/** @type {number} Seconds until K can be used again. 0 means ready. */
	heavyCooldown = 0;

	/** @type {number} Spent by blocking. Refills when not blocking. */
	stamina = KNIGHT_MAX_STAMINA;

	/** @type {number} */
	maxStamina = KNIGHT_MAX_STAMINA;

	/** @type {number} Seconds before stamina starts refilling. */
	staminaRegenDelay = 0;

	/** @type {number} Pixels a blocked hit slides this knight back. */
	blockPushback = KNIGHT_BLOCK_PUSHBACK;

	/** @type {string} */
	blockImage = ImageName.KnightBlock;

	/** @type {number} Pitch multiplier for this class's swing sounds. Below 1 sounds heavier. */
	swingPitch = 1;

	/** @type {boolean} Set by the block state while the shield is up. */
	isBlocking = false;

	/** @type {number} Seconds until a new block press gets a parry window. */
	parryLockout = 0;

	/** @type {string} HitResult of the last hit, shown in the debug panel. */
	lastHitResult = HitResult.None;

	/** @type {StateMachine} */
	stateMachine = new StateMachine();

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 */
	constructor(services, x, y) {
		super(x, y);
		this.services = services;
	}

	/**
	 * Registers Idle, Walk, Hurt, and Death, then starts idle.
	 * Call this after a subclass has set its stats and strip names.
	 *
	 * @returns {void}
	 */
	createStateMachine() {
		this.stateMachine.add(
			PlayerStateName.Idle,
			new PlayerIdleState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Walk,
			new PlayerWalkState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Attack,
			new PlayerAttackState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.HeavyAttack,
			new PlayerHeavyAttackState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Block,
			new PlayerBlockState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Hurt,
			new PlayerHurtState(this.services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Death,
			new PlayerDeathState(this.services, this),
		);
		this.stateMachine.change(PlayerStateName.Idle, {});
	}

	/**
	 * Updates the active state, the invulnerability timer, and a flask drink (heal).
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.damageCooldown = Math.max(0, this.damageCooldown - dt);
		this.heavyCooldown = Math.max(0, this.heavyCooldown - dt);
		this.healFlash = Math.max(0, this.healFlash - dt);
		this.parryLockout = Math.max(0, this.parryLockout - dt);
		this.updateHitFlash(dt);
		this.updateStamina(dt);
		this.tryDrinkFlask();
		this.stateMachine.update(dt);
	}

	/** Waits out the regen delay and then refills accordingly (not while shield is up)
	 *
	 * @param {number} dt
	 */
	updateStamina(dt) {
		if (this.staminaRegenDelay > 0) {
			this.staminaRegenDelay = Math.max(0, this.staminaRegenDelay - dt);
			return;
		}

		if (!this.isBlocking) {
			this.stamina = Math.min(
				this.maxStamina,
				this.stamina + STAMINA_REGEN * dt,
			);
		}
	}

	/**
	 * Spends stamina when there is enough
	 * @param {number} amount
	 * @returns {boolean} if the stamina was paid
	 */
	trySpendStamina(amount) {
		if (this.stamina < amount) {
			return false;
		}

		this.stamina -= amount;
		this.staminaRegenDelay = STAMINA_REGEN_DELAY;
		return true;
	}

	/**
	 * Returns what blocking a hit of this dmg costs
	 * @param {number} damage
	 * @returns {number} stamina cost
	 */
	getBlockCost(damage) {
		return damage * BLOCK_STAMINA_COST_PER_DAMAGE;
	}

	/** @returns {boolean} Whether L or Shift is held. */
	isBlockHeld() {
		const { input } = this.services;

		return input.isKeyHeld(Input.KEYS.L) || input.isKeyHeld(Input.KEYS.SHIFT);
	}

	/** @returns {boolean} Whether there is any stamina to raise the shield with. */
	get canBlock() {
		return this.stamina > 0;
	}

	/**
	 * Returns if a hit comes from the side the knight faces (below/above count as from the front)
	 * @param {Vector} sourcePosition
	 */
	isFacingToward(sourcePosition) {
		if (this.facing === Direction.Right) {
			return sourcePosition.x >= this.position.x;
		}

		return sourcePosition.x <= this.position.x;
	}

	/**
	 * Applies damage once per cooldown. At zero health the death strip holds.
	 * fresh press parries and staggers an attacker when raised shield is facing attacker
	 * otherwise it blocks attack and uses stamina
	 *
	 * @param {number} amount Damage amount
	 * @param {Vector} sourcePosition Position the hit came from
	 * @param {Enemy} [attacker] Enemy that swung, so parry can stagger it
	 * @returns {string} HitResult describing what happened
	 */
	takeDamage(amount, sourcePosition, attacker) {
		if (this.isDead || this.damageCooldown > 0) {
			return HitResult.None;
		}

		const state = this.state;
		let result = HitResult.Hit;

		if (
			state instanceof PlayerBlockState &&
			this.isFacingToward(sourcePosition)
		) {
			if (state.isInParryWindow) {
				attacker?.stagger(this.position);
				this.damageCooldown = BLOCK_INVULNERABILITY;
				this.lastHitResult = HitResult.Parried;
				return HitResult.Parried;
			}

			if (this.trySpendStamina(this.getBlockCost(amount))) {
				state.pushAwayFrom(sourcePosition, this.blockPushback);
				this.damageCooldown = BLOCK_INVULNERABILITY;
				this.lastHitResult = HitResult.Blocked;
				return HitResult.Blocked;
			}

			this.stamina = 0;
			this.staminaRegenDelay = GUARD_BREAK_REGEN_DELAY;
			result = HitResult.GuardBroken;
		}

		const nextHealth = Math.max(0, this.health - amount);

		this.lastHitResult = result;

		if (nextHealth === this.health) {
			return result;
		}

		this.health = nextHealth;
		this.damageCooldown = DAMAGE_COOLDOWN;
		this.flash();

		if (this.health === 0) {
			this.stateMachine.change(PlayerStateName.Death, {});
			return result;
		}

		this.stateMachine.change(PlayerStateName.Hurt, { sourcePosition });
		return result;
	}

	/**
	 * Adds souls from a collected drop
	 *
	 * @param {number} amount Souls to add
	 * @returns {void}
	 */
	addSouls(amount) {
		this.souls += amount;
	}

	/**
	 * Spends one flask to restore health. A press at full health, with no
	 * flasks, or after death is ignored and the flask is kept
	 *
	 * @returns {void}
	 */
	tryDrinkFlask() {
		if (!this.services.input.isKeyPressed(Input.KEYS.H)) {
			return;
		}

		if (this.isDead || this.flasks <= 0 || this.health >= this.maxHealth) {
			return;
		}

		this.flasks -= 1;
		this.health = Math.min(this.maxHealth, this.health + this.flaskHeal);
		this.healFlash = HEAL_FLASH_DURATION;
		playCue(this.services.sounds, FLASK_OPEN);
		playCue(this.services.sounds, HEAL);
	}

	/**
	 * Returns a swing's damage plus the bonus from upgrades.
	 *
	 * @param {AttackDefinition} attack Swing being resolved
	 * @returns {number} Damage dealt to an enemy
	 */
	getAttackDamage(attack) {
		return attack.damage + this.attackDamageBonus;
	}

	/**
	 * Removes souls when the wallet can cover a price
	 *
	 * @param {number} cost Souls to spend
	 * @returns {boolean} Whether the purchase was paid
	 */
	trySpendSouls(cost) {
		if (this.souls < cost) {
			return false;
		}

		this.souls -= cost;
		return true;
	}

	/**
	 * Raises max health and current health by one
	 *
	 * @returns {boolean} Whether the purchase was paid
	 */
	upgradeMaxHealth() {
		if (!this.trySpendSouls(MAX_HP_COST)) {
			return false;
		}

		this.maxHealth += MAX_HP_GAIN;
		this.health += MAX_HP_GAIN;
		return true;
	}

	/**
	 * Adds one point of damage to every swing
	 *
	 * @returns {boolean} Whether the purchase was paid
	 */
	upgradeAttack() {
		if (!this.trySpendSouls(ATTACK_COST)) {
			return false;
		}

		this.attackDamageBonus += ATTACK_GAIN;
		return true;
	}

	/**
	 * Shortens the heavy attack, and trims any cooldown already running
	 *
	 * @returns {boolean} Whether the purchase was paid
	 */
	upgradeHeavyCooldown() {
		if (
			!this.canReduceHeavyCooldown ||
			!this.trySpendSouls(HEAVY_COOLDOWN_COST)
		) {
			return false;
		}

		this.heavyCooldownReduction += HEAVY_COOLDOWN_REDUCTION;
		this.heavyCooldown = Math.min(
			this.heavyCooldown,
			this.effectiveHeavyCooldown,
		);
		return true;
	}

	/**
	 * Adds one flask.
	 *
	 * @returns {boolean} Whether the purchase was paid
	 */
	upgradeFlask() {
		if (!this.trySpendSouls(FLASK_COST)) {
			return false;
		}

		this.flasks += FLASK_GAIN;
		return true;
	}

	/**
	 * Saves shop combat stats once, then gives the golem-fight loadout.
	 * A second call during the same fight does not overwrite the save.
	 *
	 * @returns {void}
	 */
	enterBossLoadout() {
		if (!this.savedLoadout) {
			this.savedLoadout = {
				maxHealth: this.maxHealth,
				health: this.health,
				flasks: this.flasks,
				attackDamageBonus: this.attackDamageBonus,
				heavyCooldownReduction: this.heavyCooldownReduction,
				heavyCooldown: this.heavyCooldown,
			};
		}

		this.maxHealth = BOSS_PLAYER_HEALTH;
		this.health = BOSS_PLAYER_HEALTH;
		this.flasks = BOSS_PLAYER_FLASKS;
		this.attackDamageBonus = 0;
		this.heavyCooldownReduction = 0;
		this.heavyCooldown = 0;
		this.heavyOnly = true;
	}

	/**
	 * Puts the saved shop stats back. Does nothing if the fight never started.
	 *
	 * @returns {void}
	 */
	leaveBossLoadout() {
		const saved = this.savedLoadout;

		if (!saved) {
			return;
		}

		this.maxHealth = saved.maxHealth;
		this.health = saved.health;
		this.flasks = saved.flasks;
		this.attackDamageBonus = saved.attackDamageBonus;
		this.heavyCooldownReduction = saved.heavyCooldownReduction;
		this.heavyCooldown = saved.heavyCooldown;
		this.savedLoadout = undefined;
		this.heavyOnly = false;
	}

	/** @returns {boolean} Whether health has reached zero. */
	get isDead() {
		return this.health === 0;
	}

	/** @returns {PlayerState} The active state, which answers for hitboxes. */
	get state() {
		return /** @type {PlayerState} */ (this.stateMachine.currentState);
	}

	/** @returns {boolean} Whether the heavy attack is off cooldown. */
	get canHeavyAttack() {
		return this.heavyCooldown === 0;
	}

	/** @returns {boolean} Whether another purchase would still shorten the heavy attack. */
	get canReduceHeavyCooldown() {
		return (
			this.attacks.heavyCooldown - this.heavyCooldownReduction >
			HEAVY_COOLDOWN_MIN
		);
	}

	/** @returns {boolean} Whether the knight is idle or walking, so the shrine can open. */
	get canOpenShop() {
		return (
			!this.isDead &&
			(this.state instanceof PlayerIdleState ||
				this.state instanceof PlayerWalkState)
		);
	}

	/** @returns {number} Seconds K must wait, after any reduction, and never below the floor. */
	get effectiveHeavyCooldown() {
		return Math.max(
			HEAVY_COOLDOWN_MIN,
			this.attacks.heavyCooldown - this.heavyCooldownReduction,
		);
	}

	/** @returns {number} Heavy cooldown progress from 0 (just used) to 1 (ready), for the HUD. */
	get heavyCooldownProgress() {
		const remaining = this.heavyCooldown / this.effectiveHeavyCooldown;

		return Math.min(1, Math.max(0, 1 - remaining));
	}

	/**
	 * Starts this class's heavy cooldown, using the reduced duration.
	 *
	 * @returns {void}
	 */
	startHeavyCooldown() {
		this.heavyCooldown = this.effectiveHeavyCooldown;
	}

	/**
	 * Blinks while invulnerable. A dead knight stays visible on the last frame.
	 *
	 * @returns {boolean} Whether to draw the knight this frame.
	 */
	get isVisible() {
		if (this.damageCooldown === 0 || this.isDead) {
			return true;
		}

		const elapsed = DAMAGE_COOLDOWN - this.damageCooldown;

		return Math.floor(elapsed / BLINK_INTERVAL) % 2 === 0;
	}

	/**
	 * Reads WASD into a movement vector. Opposite keys cancel out, and a
	 * diagonal is scaled so it is not faster than a straight move.
	 *
	 * @returns {MovementInput} This frame's movement input.
	 */
	getMovementInput() {
		const { input } = this.services;
		let x = 0;
		let y = 0;

		if (input.isKeyHeld(Input.KEYS.A)) {
			x -= 1;
		}

		if (input.isKeyHeld(Input.KEYS.D)) {
			x += 1;
		}

		if (input.isKeyHeld(Input.KEYS.W)) {
			y -= 1;
		}

		if (input.isKeyHeld(Input.KEYS.S)) {
			y += 1;
		}

		if (x !== 0 && y !== 0) {
			x *= Math.SQRT1_2;
			y *= Math.SQRT1_2;
		}

		return { x, y };
	}

	/**
	 * Returns whether any movement is held.
	 *
	 * @param {MovementInput} movement Movement input to check.
	 * @returns {boolean} Whether the player is trying to move.
	 */
	isMoving(movement) {
		return movement.x !== 0 || movement.y !== 0;
	}

	/**
	 * Faces left or right when moving horizontally. Pure vertical movement
	 * keeps the current facing, since the sheets only face sideways.
	 *
	 * @param {MovementInput} movement Movement about to be applied.
	 * @returns {void}
	 */
	faceForMovement(movement) {
		if (movement.x < 0) {
			this.setFacing(Direction.Left);
		} else if (movement.x > 0) {
			this.setFacing(Direction.Right);
		}
	}

	/**
	 * Draws the active state when the knight is on a visible blink frame.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		if (!this.isVisible) {
			return;
		}

		this.renderHealOutline(context);
		this.stateMachine.render(context);
		this.renderStaminaBar(context);
	}

	/**Draws thing bar under feat while stamina is not full, turns to ren when sheild cant be raised cause of stamina
	 *
	 * @param {CanvasRenderingContext2D} context
	 */
	renderStaminaBar(context) {
		if (this.isDead || this.stamina >= this.maxStamina) {
			return;
		}

		const hurtbox = this.getHurtbox();
		const x = Math.round(hurtbox.x + (hurtbox.width - STAMINA_BAR_WIDTH) / 2);
		const y = Math.round(this.sortY + 3);
		const filled = Math.round(
			(this.stamina / this.maxStamina) * STAMINA_BAR_WIDTH,
		);

		context.fillStyle = "rgba(0, 0, 0, 0.6)";
		context.fillRect(
			x - 1,
			y - 1,
			STAMINA_BAR_WIDTH + 2,
			STAMINA_BAR_HEIGHT + 2,
		);
		context.fillStyle = this.canBlock ? "#e8c547" : "#c0392b";
		context.fillRect(x, y, filled, STAMINA_BAR_HEIGHT);
	}

	/**
	 * Draws a fading green ring on the current silhouette. The normal frame
	 * is drawn afterward, so only the edge stays green.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderHealOutline(context) {
		if (this.healFlash <= 0) {
			return;
		}

		const sprite = this.state.animation?.getCurrentFrame();

		if (!sprite) {
			return;
		}

		const alpha = Math.round((this.healFlash / HEAL_FLASH_DURATION) * 255);
		const green = `#5eff8c${alpha.toString(16).padStart(2, "0")}`;

		context.save();
		context.filter = [
			`drop-shadow(1px 0 0 ${green})`,
			`drop-shadow(-1px 0 0 ${green})`,
			`drop-shadow(0 1px 0 ${green})`,
			`drop-shadow(0 -1px 0 ${green})`,
		].join(" ");
		this.renderFrame(context, {
			sprite,
			isMirrored: this.facing === Direction.Left,
		});
		context.restore();
	}
}
