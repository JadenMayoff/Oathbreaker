import { GREATSWORD_SKELETON_ATTACK } from "@src/config/attacks.js";
import {
	GREATSWORD_SKELETON_MAX_HEALTH,
	GREATSWORD_SKELETON_SPEED,
} from "@src/config/combat.js";
import { GREATSWORD_SKELETON_SOULS } from "@src/config/upgrades.js";
import { ImageName } from "@src/enums.js";
import Enemy from "./Enemy.js";

/** A fast lane enemy that carries a greatsword. */
export default class GreatswordSkeleton extends Enemy {
	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {Player} player Knight this skeleton walks toward.
	 * @param {number} x Initial horizontal position.
	 * @param {number} y Initial vertical position.
	 */
	constructor(services, player, x, y) {
		super(services, player, x, y);
		this.maxHealth = GREATSWORD_SKELETON_MAX_HEALTH;
		this.health = this.maxHealth;
		this.speed = GREATSWORD_SKELETON_SPEED;
		this.idleImage = ImageName.GreatswordSkeletonIdle;
		this.walkImage = ImageName.GreatswordSkeletonWalk;
		this.hurtImage = ImageName.GreatswordSkeletonHurt;
		this.deathImage = ImageName.GreatswordSkeletonDeath;
		this.attackProfile = GREATSWORD_SKELETON_ATTACK;
		this.soulValue = GREATSWORD_SKELETON_SOULS;
		this.createStateMachine();
	}
}
