import { pickRandomElement } from "@lib/Random.js";
import Vector from "@lib/Vector.js";
import {
	DEMON_BOSS_ATTACK,
	FLAME_GOLEM_ERUPTION,
	FLAME_GOLEM_FLAME_BURST,
	FLAME_GOLEM_PUNCH,
} from "@src/config/attacks.js";
import {
	DEMON_BOSS_MAX_HEALTH,
	DEMON_BOSS_PHASE_2_SPEED,
	DEMON_BOSS_SCALE,
	DEMON_BOSS_SPEED,
	ENEMY_STANDOFF_MARGIN,
	FRAME_SIZE,
	HURTBOX_HEIGHT,
	HURTBOX_OFFSET_X,
	HURTBOX_OFFSET_Y,
	HURTBOX_WIDTH,
} from "@src/config/combat.js";
import { DEMON_BOSS_SOULS } from "@src/config/upgrades.js";
import { EnemyStateName, ImageName } from "@src/enums.js";
import BossAttackState from "@src/states/boss/BossAttackState.js";
import Enemy from "./Enemy.js";

/** Body center and feet inside an unscaled 100px frame. */
const BODY_CENTER_X = HURTBOX_OFFSET_X + HURTBOX_WIDTH / 2;
const FEET_Y = HURTBOX_OFFSET_Y + HURTBOX_HEIGHT;

/** Swings available once the golem is in phase 2 or 3. */
const LATER_PHASE_ATTACKS = [
	FLAME_GOLEM_PUNCH,
	FLAME_GOLEM_ERUPTION,
	FLAME_GOLEM_FLAME_BURST,
];

/**
 * The arena boss. Phase 1 punches. At half health and below it walks faster
 * and can erupt or breathe flame. Hits during a swing do not cancel it.
 */
export default class DemonBoss extends Enemy {
	/** @type {1 | 2 | 3} */
	phase = 1;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {Player} player Knight the boss walks toward.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 */
	constructor(services, player, x, y) {
		super(services, player, x, y);
		this.maxHealth = DEMON_BOSS_MAX_HEALTH;
		this.health = this.maxHealth;
		this.speed = DEMON_BOSS_SPEED;
		this.idleImage = ImageName.DemonBossIdle;
		this.walkImage = ImageName.DemonBossWalk;
		this.hurtImage = ImageName.DemonBossHurt;
		this.deathImage = ImageName.DemonBossDeath;
		this.attackProfile = DEMON_BOSS_ATTACK;
		this.soulValue = DEMON_BOSS_SOULS;
		this.scaleBody();
		this.createStateMachine();
	}

	/**
	 * Grows the body by the draw scale, keeping its feet and center on the
	 * unscaled frame so it stays on the lane.
	 *
	 * @returns {void}
	 */
	scaleBody() {
		const scale = DEMON_BOSS_SCALE;

		this.hurtboxDimensions = new Vector(
			HURTBOX_WIDTH * scale,
			HURTBOX_HEIGHT * scale,
		);
		this.hurtboxOffset = new Vector(
			BODY_CENTER_X + (HURTBOX_OFFSET_X - BODY_CENTER_X) * scale,
			FEET_Y + (HURTBOX_OFFSET_Y - FEET_Y) * scale,
		);
	}

	/**
	 * Registers the shared enemy states, then swaps in the swing that can
	 * change strips. Idle is already running.
	 *
	 * @returns {void}
	 */
	createStateMachine() {
		super.createStateMachine();
		this.stateMachine.add(
			EnemyStateName.Attack,
			new BossAttackState(this.services, this),
		);
	}

	/**
	 * Phase 1 only punches. Later phases pick the punch, the eruption, or
	 * the flame burst.
	 *
	 * @returns {AttackDefinition} Swing to play.
	 */
	chooseAttack() {
		if (this.phase === 1) {
			return FLAME_GOLEM_PUNCH;
		}

		return pickRandomElement(LATER_PHASE_ATTACKS);
	}

	/**
	 * Moves to phase 2 at half health and phase 3 at a quarter, including a
	 * hit that crosses both lines. Phase 2 and 3 walk faster.
	 *
	 * @returns {void}
	 */
	onHealthChanged() {
		if (this.health * 4 <= this.maxHealth) {
			this.phase = 3;
		} else if (this.health * 2 <= this.maxHealth) {
			this.phase = 2;
		}

		if (this.phase > 1) {
			this.speed = DEMON_BOSS_PHASE_2_SPEED;
		}
	}

	/**
	 * A swing keeps playing through normal hits so the windup can finish.
	 * A parry still staggers, and death still interrupts.
	 *
	 * @returns {boolean} Whether this hit plays the hurt strip.
	 */
	flinchesFromHit() {
		return !(this.state instanceof BossAttackState);
	}

	/**
	 * Stands at the punch's scaled reach. Longer swings still connect from
	 * there. The added distance is half the knight's body, not the golem's.
	 *
	 * @returns {number} Horizontal distance in pixels.
	 */
	get standoffDistance() {
		return (
			this.attackProfile.attack.reach * DEMON_BOSS_SCALE +
			HURTBOX_WIDTH / 2 -
			ENEMY_STANDOFF_MARGIN
		);
	}

	/**
	 * Extends the swing by the draw scale. The body center is already scaled.
	 *
	 * @param {AttackDefinition} attack Attack being swung.
	 * @returns {CollisionRectangle} Area that hits targets whose feet are inside it.
	 */
	getAttackHitbox(attack) {
		return super.getAttackHitbox({
			...attack,
			reach: attack.reach * DEMON_BOSS_SCALE,
		});
	}

	/**
	 * Draws the frame at 3×, anchored so the feet stay on the unscaled lane.
	 * Left facing flips around the scaled width.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {ActorFrame} frame Frame to draw.
	 * @returns {void}
	 */
	renderFrame(context, frame) {
		const scale = DEMON_BOSS_SCALE;
		const drawWidth = frame.sprite.width * scale;
		const drawX = Math.round(this.position.x + FRAME_SIZE / 2 - drawWidth / 2);
		const drawY = Math.round(this.position.y + FEET_Y * (1 - scale));

		context.save();

		if (this.hitFlash > 0) {
			context.filter = "brightness(0) invert(1)";
		}

		if (frame.isMirrored) {
			context.translate(drawX + drawWidth, drawY);
			context.scale(-1, 1);
			frame.sprite.render(context, 0, 0, scale);
		} else {
			frame.sprite.render(context, drawX, drawY, scale);
		}

		context.restore();
	}
}
