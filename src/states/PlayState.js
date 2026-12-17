import { isAABBCollision } from "@lib/Collision.js";
import Input from "@lib/Input.js";
import State from "@lib/State.js";
import Vector from "@lib/Vector.js";
import { playCue } from "@src/audio.js";
import {
	DEBUG_HIT_DAMAGE,
	DEMON_BOSS_ADD_CAP,
	DEMON_BOSS_ADD_INTERVAL,
	DEMON_BOSS_SPAWN_X,
	DEMON_BOSS_SPAWN_Y,
	FRAME_SIZE,
	PLAYER_SPAWN_X,
	PLAYER_SPAWN_Y,
	ROUND_END_DELAY,
} from "@src/config/combat.js";
import {
	BLOCK_SHAKE,
	BLOCK_SPARKS,
	GUARD_BREAK_SHAKE,
	HEAVY_HIT_SHAKE,
	HEAVY_HIT_SPARKS,
	HEAVY_HIT_STOP,
	LIGHT_HIT_SPARKS,
	PARRY_HIT_STOP,
	PARRY_SHAKE,
	PARRY_SPARKS,
	PLAYER_HURT_SHAKE,
	PLAYER_HURT_SPARKS,
} from "@src/config/juice.js";
import {
	BLOCK,
	BOSS_TRACK,
	COMBAT_TRACK,
	ENEMY_DEATH,
	GUARD_BREAK,
	HIT_FLESH,
	HIT_HEAVY,
	PARRY,
	PLAYER_DEATH,
	PLAYER_HURT,
	SOUL_PICKUP,
} from "@src/config/sounds.js";
import { SHRINE_X, SHRINE_Y } from "@src/config/upgrades.js";
import {
	BOSS_ADD_IDS,
	createWaveEnemy,
	WAVE_BREAK_SECONDS,
	WAVE_SPAWN_INTERVAL,
	WAVE_SPAWN_SECONDS,
	WAVE_SPAWN_SLOTS,
	WAVES,
} from "@src/config/waves.js";
import {
	BOSS_CAMERA_ZOOM,
	CAMERA_ZOOM,
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	DEBUG_BOSS_KEY,
	DEBUG_HURT_KEY,
	DEBUG_TOGGLE_KEY,
} from "@src/config.js";
import ActorEntity from "@src/entities/Actor.js";
import DemonBoss from "@src/entities/DemonBoss.js";
import Knight from "@src/entities/Knight.js";
import KnightTemplar from "@src/entities/KnightTemplar.js";
import {
	CharacterName,
	Direction,
	HitResult,
	ImageName,
	StateName,
	WavePhase,
} from "@src/enums.js";
import CourtyardMap from "@src/map/CourtyardMap.js";
import { getImpactPoint, spawnSparks } from "@src/objects/ImpactSparks.js";
import SoulDrop from "@src/objects/SoulDrop.js";
import SoulShrine from "@src/objects/SoulShrine.js";
import UpgradeShopState from "@src/states/UpgradeShopState.js";
import HUD from "@src/ui/HUD.js";
import { Colour, drawText } from "@src/ui/style.js";

/**
 * Builds the knight chosen on the select screen.
 *
 * @param {GameServices} services Browser and game services
 * @param {string} character CharacterName value
 * @returns {Player} The spawned knight
 */
function createPlayer(services, character) {
	if (character === CharacterName.KnightTemplar) {
		return new KnightTemplar(services, PLAYER_SPAWN_X, PLAYER_SPAWN_Y);
	}

	return new Knight(services, PLAYER_SPAWN_X, PLAYER_SPAWN_Y);
}

/** Keeps the arrow off the health pips and the soul count. */
const POINTER_INSET_X = 28;
const POINTER_INSET_TOP = 52;

/** Keeps the arrow off the wave line at the bottom of the screen. */
const POINTER_INSET_BOTTOM = 44;

/** Pixels the on-screen arrow sits above the roof. */
const POINTER_LIFT = 16;

/** Pixels the on-screen arrow rises and falls. */
const POINTER_BOB = 3;

/** Radians per second of that bob. */
const POINTER_BOB_SPEED = 4;

/**
 * Draws a gold chevron aimed along angle, with a one-pixel ink outline.
 * Angle 0 points right.
 *
 * @param {CanvasRenderingContext2D} context Rendering context.
 * @param {number} x Center of the chevron.
 * @param {number} y Center of the chevron.
 * @param {number} angle Radians, canvas y-down.
 * @returns {void}
 */
function drawShopChevron(context, x, y, angle) {
	context.save();
	context.translate(x, y);
	context.rotate(angle);
	context.beginPath();
	context.moveTo(11, 0);
	context.lineTo(-7, -7);
	context.lineTo(-2, 0);
	context.lineTo(-7, 7);
	context.closePath();
	context.lineJoin = "round";
	context.lineWidth = 2;
	context.strokeStyle = Colour.Ink;
	context.stroke();
	context.fillStyle = Colour.Gold;
	context.fill();
	context.restore();
}

/**
 * Returns the first point where the segment from the knight to the shrine
 * crosses the inset. Undefined when that segment misses the inset.
 *
 * @param {number} fromX Knight screen x.
 * @param {number} fromY Knight screen y.
 * @param {number} toX Shrine screen x.
 * @param {number} toY Shrine screen y.
 * @param {{ left: number, top: number, right: number, bottom: number }} rect Inset.
 * @returns {{ x: number, y: number } | undefined} Point on the inset edge.
 */
function clipPointerToInset(fromX, fromY, toX, toY, rect) {
	const dx = toX - fromX;
	const dy = toY - fromY;

	/** @type {{ x: number, y: number, t: number } | undefined} */
	let best;

	/**
	 * @param {number} t Fraction of the segment.
	 * @param {number} x Intersection x.
	 * @param {number} y Intersection y.
	 * @param {boolean} horizontal True for the top and bottom edges.
	 * @returns {void}
	 */
	const consider = (t, x, y, horizontal) => {
		if (t <= 0 || t > 1) {
			return;
		}

		const onEdge = horizontal
			? x >= rect.left && x <= rect.right
			: y >= rect.top && y <= rect.bottom;

		if (!onEdge || (best && t >= best.t)) {
			return;
		}

		best = { x, y, t };
	};

	if (dx !== 0) {
		const tLeft = (rect.left - fromX) / dx;
		const tRight = (rect.right - fromX) / dx;

		consider(tLeft, rect.left, fromY + dy * tLeft, false);
		consider(tRight, rect.right, fromY + dy * tRight, false);
	}

	if (dy !== 0) {
		const tTop = (rect.top - fromY) / dy;
		const tBottom = (rect.bottom - fromY) / dy;

		consider(tTop, fromX + dx * tTop, rect.top, true);
		consider(tBottom, fromX + dx * tBottom, rect.bottom, true);
	}

	if (!best) {
		return undefined;
	}

	return { x: best.x, y: best.y };
}

/**
 * Runs the arena as a sequence of waves, with a break between each one.
 *
 * @extends {State<PlayStateProps>}
 */
export default class PlayState extends State {
	/** @type {Player | undefined} */
	player;

	/** @type {Enemy[]} */
	enemies = [];

	/** @type {SoulDrop[]} */
	souls = [];

	/** @type {SoulShrine | undefined} */
	shrine;

	/** @type {CourtyardMap | undefined} */
	courtyard;

	/** @type {UpgradeShopState | undefined} */
	shop;

	/** @type {number} Seconds since the round was won or lost */
	roundEndTimer = 0;

	/** @type {number} Seconds left of the impact freeze */
	hitStop = 0;

	/** @type {HUD} */
	hud = new HUD();

	/** @type {number} Index into WAVES. The first wave is 0. */
	waveIndex = 0;

	/** @type {string} WavePhase value. */
	wavePhase = WavePhase.Combat;

	/** @type {number} Seconds left before the next wave. */
	breakTimer = 0;

	/** @type {number} Seconds left in the current wave's spawn window. */
	spawnTimeLeft = 0;

	/** @type {number} Seconds until the next enemy in this wave. */
	spawnCooldown = 0;

	/** @type {number} Next index into the current wave's id list. */
	spawnListIndex = 0;

	/** @type {number} Next index into WAVE_SPAWN_SLOTS. */
	spawnSlotIndex = 0;

	/** @type {number} Next index into the phase 3 add list. */
	bossAddIndex = 0;

	/** @type {number} Seconds until the next phase 3 add. */
	bossAddCooldown = 0;

	/**
	 * Spawns the chosen knight and the first wave, and lists debug values
	 *
	 * @param {PlayStateProps} props Chosen character
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);

		this.roundEndTimer = 0;
		this.hitStop = 0;
		this.game.music.play(COMBAT_TRACK);
		this.souls = [];
		this.shop = undefined;
		this.waveIndex = 0;
		this.wavePhase = WavePhase.Combat;
		this.breakTimer = 0;
		this.spawnTimeLeft = 0;
		this.spawnCooldown = 0;
		this.spawnListIndex = 0;
		this.spawnSlotIndex = 0;
		this.bossAddIndex = 0;
		this.bossAddCooldown = 0;
		this.game.camera.zoom = CAMERA_ZOOM;
		this.courtyard = new CourtyardMap(
			this.game.images.get(ImageName.Courtyard),
		);
		this.shrine = new SoulShrine(this.game, SHRINE_X, SHRINE_Y);

		const player = createPlayer(this.game, props.character);

		this.player = player;
		player.map = this.courtyard;
		player.solids = [this.shrine];
		this.beginWave(0);

		this.game.debug.watch("Player", {
			state: () => player.state.constructor.name,
			health: () => `${player.health} / ${player.maxHealth}`,
			souls: () => player.souls,
			flasks: () => player.flasks,
			attackDamageBonus: () => player.attackDamageBonus,
			heavyCooldown: () =>
				`${player.heavyCooldown.toFixed(2)} / ${player.effectiveHeavyCooldown.toFixed(2)}`,
			facing: () => player.facing,
			stamina: () => `${Math.round(player.stamina)} / ${player.maxStamina}`,
			lastHit: () => player.lastHitResult,
			wave: () => `${this.waveIndex + 1} / ${WAVES.length}`,
			wavePhase: () => this.wavePhase,
		});
	}

	/**
	 * Turns the follow camera off so the next screen draws full frame.
	 *
	 * @returns {void}
	 */
	exit() {
		this.game.camera.zoom = CAMERA_ZOOM;
		this.game.camera.deactivate();
		super.exit();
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

		this.hud.update(dt);

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}

		if (input.isKeyPressed(DEBUG_BOSS_KEY)) {
			if (this.shop) {
				this.shop.exit();
				this.shop = undefined;
			}

			this.beginBoss();
		}

		this.tickBreak(dt);

		if (this.shop) {
			this.shop.update(dt);

			if (this.shop.isClosed) {
				this.shop.exit();
				this.shop = undefined;
			} else {
				return;
			}
		}

		if (this.hitStop > 0) {
			this.hitStop = Math.max(0, this.hitStop - dt);
			return;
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

		this.updateSpawns(dt);
		player.update(dt);

		for (const enemy of this.enemies) {
			enemy.update(dt);
		}

		this.checkPlayerAttack(player);
		this.checkEnemyAttacks(player);
		this.updateBoss(dt);
		this.spawnSoulDrops();
		this.updateSouls(dt);
		this.collectSouls(player);
		this.tryOpenShop(player);
		this.advanceWave(player);
		this.updateRoundEnd(player, dt);
	}

	/**
	 * Clears the previous cast and starts this wave with its first enemy.
	 * Souls already on the ground stay. The spawn window and the gap before
	 * the next enemy both start here.
	 *
	 * @param {number} index Index into WAVES.
	 * @returns {void}
	 */
	beginWave(index) {
		const wave = WAVES[index];

		if (!this.player || !this.courtyard || !this.shrine || !wave?.[0]) {
			throw new Error(`Wave ${index + 1} cannot start.`);
		}

		this.waveIndex = index;
		this.wavePhase = WavePhase.Combat;
		this.breakTimer = 0;
		this.spawnTimeLeft = WAVE_SPAWN_SECONDS;
		this.spawnCooldown = WAVE_SPAWN_INTERVAL;
		this.spawnListIndex = 0;
		this.spawnSlotIndex = 0;
		this.enemies = [];
		this.spawnNextEnemy();
	}

	/**
	 * Appends the next enemy from this wave's list at the next spawn slot.
	 *
	 * @returns {void}
	 */
	spawnNextEnemy() {
		const player = this.player;
		const courtyard = this.courtyard;
		const shrine = this.shrine;
		const wave = WAVES[this.waveIndex];

		if (!player || !courtyard || !shrine || !wave?.length) {
			throw new Error(`Wave ${this.waveIndex + 1} has no enemy to spawn.`);
		}

		const id = wave[this.spawnListIndex % wave.length];
		const point =
			WAVE_SPAWN_SLOTS[this.spawnSlotIndex % WAVE_SPAWN_SLOTS.length];

		if (!id || !point) {
			throw new Error(`Wave ${this.waveIndex + 1} has no enemy to spawn.`);
		}

		const enemy = createWaveEnemy(this.game, player, id, point.x, point.y);

		enemy.map = courtyard;
		enemy.solids = [shrine];
		this.enemies.push(enemy);
		this.spawnListIndex += 1;
		this.spawnSlotIndex += 1;
	}

	/**
	 * Counts down the spawn window and adds the next listed enemy every
	 * interval. The spawn that would land as the window hits zero does not
	 * happen. An empty field does not stop the window.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updateSpawns(dt) {
		const player = this.player;

		if (
			!player ||
			player.isDead ||
			this.wavePhase !== WavePhase.Combat ||
			this.spawnTimeLeft <= 0
		) {
			return;
		}

		this.spawnTimeLeft = Math.max(0, this.spawnTimeLeft - dt);
		this.spawnCooldown -= dt;

		while (this.spawnCooldown <= 0 && this.spawnTimeLeft > 0) {
			this.spawnNextEnemy();
			this.spawnCooldown += WAVE_SPAWN_INTERVAL;
		}
	}

	/**
	 * Starts the shop break after the spawn window has closed and every
	 * enemy has fallen. The break after the last wave leads to the golem.
	 * An empty field while enemies are still due does not start the break.
	 * Souls still on the ground do not hold the next wave.
	 *
	 * @param {Player} player Knight whose life decides whether the wave counts.
	 * @returns {void}
	 */
	advanceWave(player) {
		if (
			player.isDead ||
			this.wavePhase !== WavePhase.Combat ||
			this.spawnTimeLeft > 0
		) {
			return;
		}

		if (!this.enemies.every((enemy) => enemy.isDead)) {
			return;
		}

		this.wavePhase = WavePhase.Break;
		this.breakTimer = WAVE_BREAK_SECONDS;
	}

	/**
	 * Counts down the break. Enter starts the next wave early when the shop
	 * is closed. At zero the shop closes and the next wave starts.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	tickBreak(dt) {
		const player = this.player;

		if (this.wavePhase !== WavePhase.Break || !player || player.isDead) {
			return;
		}

		this.breakTimer -= dt;

		const skip = !this.shop && this.game.input.isKeyPressed(Input.KEYS.ENTER);
		if (this.breakTimer > 0 && !skip) {
			return;
		}

		if (this.shop) {
			this.shop.exit();
			this.shop = undefined;
		}

		if (this.waveIndex + 1 < WAVES.length) {
			this.beginWave(this.waveIndex + 1);
			return;
		}

		this.beginBoss();
	}

	/**
	 * Spawns the golem after the last shop break and pulls the camera back
	 * so the 3× sprite fits. The wave spawner stays closed.
	 *
	 * @returns {void}
	 */
	beginBoss() {
		const player = this.player;
		const courtyard = this.courtyard;
		const shrine = this.shrine;

		if (!player || !courtyard || !shrine) {
			throw new Error("The boss fight cannot start.");
		}

		player.enterBossLoadout();

		const boss = new DemonBoss(
			this.game,
			player,
			DEMON_BOSS_SPAWN_X,
			DEMON_BOSS_SPAWN_Y,
		);

		boss.map = courtyard;
		boss.solids = [shrine];
		this.enemies = [boss];
		this.wavePhase = WavePhase.Boss;
		this.breakTimer = 0;
		this.spawnTimeLeft = 0;
		this.bossAddIndex = 0;
		this.bossAddCooldown = DEMON_BOSS_ADD_INTERVAL;
		this.spawnSlotIndex = 0;
		this.game.camera.zoom = BOSS_CAMERA_ZOOM;
		this.game.music.play(BOSS_TRACK);
	}

	/**
	 * During phase 3, adds one enemy from wave 4 then wave 5 every few
	 * seconds while fewer than the cap are alive. The golem's death removes
	 * the living adds and ends the fight.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updateBoss(dt) {
		const player = this.player;

		if (this.wavePhase !== WavePhase.Boss || !player || player.isDead) {
			return;
		}

		const boss = this.enemies.find((enemy) => enemy instanceof DemonBoss);

		if (!(boss instanceof DemonBoss)) {
			return;
		}

		if (boss.isDead) {
			this.finishBoss();
			return;
		}

		if (boss.phase < 3 || this.livingAdds() >= DEMON_BOSS_ADD_CAP) {
			return;
		}

		this.bossAddCooldown -= dt;

		while (
			this.bossAddCooldown <= 0 &&
			this.livingAdds() < DEMON_BOSS_ADD_CAP
		) {
			this.spawnBossAdd();
			this.bossAddCooldown += DEMON_BOSS_ADD_INTERVAL;
		}
	}

	/**
	 * Counts adds that are still fighting. Dead bodies and the golem do not.
	 *
	 * @returns {number} Living adds.
	 */
	livingAdds() {
		return this.enemies.filter(
			(enemy) => !(enemy instanceof DemonBoss) && !enemy.isDead,
		).length;
	}

	/**
	 * Appends the next phase 3 add at the next spawn slot.
	 *
	 * @returns {void}
	 */
	spawnBossAdd() {
		const player = this.player;
		const courtyard = this.courtyard;
		const shrine = this.shrine;
		const id = BOSS_ADD_IDS[this.bossAddIndex % BOSS_ADD_IDS.length];
		const point =
			WAVE_SPAWN_SLOTS[this.spawnSlotIndex % WAVE_SPAWN_SLOTS.length];

		if (!player || !courtyard || !shrine || !id || !point) {
			throw new Error("The boss fight has no add to spawn.");
		}

		const enemy = createWaveEnemy(this.game, player, id, point.x, point.y);

		enemy.map = courtyard;
		enemy.solids = [shrine];
		this.enemies.push(enemy);
		this.bossAddIndex += 1;
		this.spawnSlotIndex += 1;
	}

	/**
	 * Removes living adds without soul drops and opens the cleared courtyard.
	 * The dead golem stays so its souls can drop. The camera returns to the
	 * wave zoom.
	 *
	 * @returns {void}
	 */
	finishBoss() {
		this.player?.leaveBossLoadout();
		this.enemies = this.enemies.filter(
			(enemy) => enemy instanceof DemonBoss || enemy.isDead,
		);
		this.wavePhase = WavePhase.Cleared;
		this.game.camera.zoom = CAMERA_ZOOM;
		this.game.music.play(COMBAT_TRACK);
	}

	/**
	 * Damages every enemy whose feet are inside the knight's live lane band
	 * The band's height is the attack's Y-lane tolerance, so one AABB test
	 * checks both horizontal reach and lane alignment
	 * landed hits spark and heavy hits shake screen and freeze for a sec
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

		const isHeavy = attack === player.attacks.heavy;

		for (const enemy of this.enemies) {
			if (
				enemy.isDead ||
				!state.canHit(enemy) ||
				!isAABBCollision(hitbox, enemy.getFeetBox())
			) {
				continue;
			}

			const didHit = enemy.takeDamage(
				player.getAttackDamage(attack),
				player.position,
				attack.knockback,
			);

			state.confirmHit(enemy);

			if (!didHit) {
				continue;
			}

			playCue(this.game.sounds, HIT_FLESH);

			if (isHeavy) {
				playCue(this.game.sounds, HIT_HEAVY);
			}

			if (enemy.isDead) {
				playCue(this.game.sounds, ENEMY_DEATH);
			}

			this.burst(
				enemy,
				player.position,
				isHeavy ? HEAVY_HIT_SPARKS : LIGHT_HIT_SPARKS,
			);

			if (isHeavy) {
				this.shake(HEAVY_HIT_SHAKE);
				this.hitStop = HEAVY_HIT_STOP;
			}
		}
	}

	/**
	 * Damages the knight when its feet are inside a live enemy lane band.
	 * The knight's damage cooldown stops two enemies hitting at once.
	 *
	 * @param {Player} player Knight that can be hit.
	 * @returns {void}
	 */
	checkEnemyAttacks(player) {
		if (player.isDead) {
			return;
		}

		for (const enemy of this.enemies) {
			const state = enemy.state;
			const hitbox = state.getHitbox();
			const attack = state.currentAttack;

			if (
				enemy.isDead ||
				!hitbox ||
				!attack ||
				!state.canHit() ||
				!isAABBCollision(hitbox, player.getFeetBox())
			) {
				continue;
			}

			const result = player.takeDamage(attack.damage, enemy.position, enemy);

			state.confirmHit();
			this.playHitFeedback(result, player, enemy, attack);
		}
	}

	/** Sparks, shakes and freezes
	 *
	 * @param {string} result
	 * @param {Player} player
	 * @param {Enemy} enemy
	 * @param {AttackDefinition} attack
	 */
	playHitFeedback(result, player, enemy, attack) {
		const { sounds } = this.game;

		switch (result) {
			case HitResult.Parried:
				playCue(sounds, PARRY);
				this.burst(player, enemy.position, PARRY_SPARKS);
				this.shake(PARRY_SHAKE);
				this.hitStop = PARRY_HIT_STOP;
				break;
			case HitResult.Blocked:
				playCue(sounds, BLOCK);
				this.burst(player, enemy.position, BLOCK_SPARKS, true);
				this.shake(BLOCK_SHAKE);
				break;
			case HitResult.GuardBroken:
				playCue(sounds, GUARD_BREAK);
				playCue(sounds, PLAYER_HURT);
				this.burst(player, enemy.position, BLOCK_SPARKS, true);
				this.burst(player, enemy.position, PLAYER_HURT_SPARKS);
				this.shake(GUARD_BREAK_SHAKE);
				break;
			case HitResult.Hit:
				playCue(sounds, PLAYER_HURT);
				this.burst(player, enemy.position, PLAYER_HURT_SPARKS);
				this.shake(PLAYER_HURT_SHAKE, attack.damage);
				break;
			default:
				break;
		}

		if (player.isDead) {
			playCue(sounds, PLAYER_DEATH);
		}
	}

	/** Sparks from where hit landed
	 *
	 * @param {Actor} target
	 * @param {Vector} sourcePosition
	 * @param {SparkStyle} style
	 * @param {boolean} isBounce
	 */
	burst(target, sourcePosition, style, isBounce = false) {
		const awayFromAttacker = sourcePosition.x < target.position.x ? 1 : -1;

		spawnSparks(
			this.game.particles,
			getImpactPoint(target, sourcePosition),
			style,
			isBounce ? -awayFromAttacker : awayFromAttacker,
		);
	}

	/** Starts screen shake
	 *
	 * @param {ShakePreset} preset
	 * @param {number} scale
	 */
	shake(preset, scale = 1) {
		this.game.screenShake.start(preset.duration, preset.magnitude * scale);
	}

	/**
	 * Spawns one soul the first time an enemy is dead
	 *
	 * @returns {void}
	 */
	spawnSoulDrops() {
		for (const enemy of this.enemies) {
			if (!enemy.isDead || enemy.soulDropped || enemy.soulValue <= 0) {
				continue;
			}

			enemy.soulDropped = true;
			this.souls.push(
				new SoulDrop(
					this.game,
					enemy.position.x,
					enemy.position.y,
					enemy.soulValue,
				),
			);
		}
	}

	/**
	 * Advances every soul still on the ground.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updateSouls(dt) {
		for (const soul of this.souls) {
			soul.update(dt);
		}
	}

	/**
	 * Adds a soul to the knight when its body overlaps the sparkle.
	 *
	 * @param {Player} player Knight that can collect.
	 * @returns {void}
	 */
	collectSouls(player) {
		if (player.isDead) {
			return;
		}

		const hurtbox = player.getHurtbox();

		this.souls = this.souls.filter((soul) => {
			if (!isAABBCollision(hurtbox, soul.getPickupBox())) {
				return true;
			}

			player.addSouls(soul.value);
			playCue(this.game.sounds, SOUL_PICKUP);
			return false;
		});
	}

	/**
	 * The shrine opens during a break and after the golem falls. It stays
	 * closed while a wave or the boss fight is in progress.
	 *
	 * @returns {boolean} Whether E can open the shrine.
	 */
	canUseShrine() {
		return (
			this.wavePhase === WavePhase.Break || this.wavePhase === WavePhase.Cleared
		);
	}

	/**
	 * Opens the shrine when the knight is in front of it and presses E.
	 * A wave in progress ignores E. Only idle and walk can open it, so a
	 * swing is not frozen mid-attack.
	 *
	 * @param {Player} player Knight who may open the shop.
	 * @returns {void}
	 */
	tryOpenShop(player) {
		const shrine = this.shrine;

		if (
			!this.canUseShrine() ||
			!shrine ||
			!player.canOpenShop ||
			!shrine.overlaps(player.getHurtbox())
		) {
			return;
		}

		if (!this.game.input.isKeyPressed(Input.KEYS.E)) {
			return;
		}

		this.shop = new UpgradeShopState(this.game);
		this.shop.enter({ player });
	}

	/**
	 * Returns whether the last wave has fallen, every soul is collected, and
	 * the knight is still alive. The shrine can still be used until Enter.
	 *
	 * @param {Player} player Knight whose life decides the result.
	 * @returns {boolean} Whether the clear is waiting for Enter.
	 */
	canLeaveArena(player) {
		return (
			this.wavePhase === WavePhase.Cleared &&
			!player.isDead &&
			!this.shop &&
			this.souls.length === 0 &&
			this.enemies.every((enemy) => enemy.isDead)
		);
	}

	/**
	 * A dead knight still waits out the loss delay. A cleared arena stays
	 * open, so souls can be spent, until Enter.
	 *
	 * @param {Player} player Knight whose life decides the result.
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updateRoundEnd(player, dt) {
		if (player.isDead) {
			this.roundEndTimer += dt;

			if (this.roundEndTimer >= ROUND_END_DELAY) {
				this.game.stateMachine.change(StateName.GameOver, {
					isVictory: false,
				});
			}

			return;
		}

		if (!this.canLeaveArena(player)) {
			return;
		}

		if (this.game.input.isKeyPressed(Input.KEYS.ENTER)) {
			this.game.stateMachine.change(StateName.GameOver, {
				isVictory: true,
			});
		}
	}

	/**
	 * Draws the courtyard, then the cast from back to front.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const player = this.player;
		const courtyard = this.courtyard;

		if (!player || !courtyard) {
			return;
		}

		const zoom = this.game.camera.zoom;

		this.game.camera.follow(
			player.position.x + FRAME_SIZE / 2,
			player.position.y + FRAME_SIZE / 2,
			courtyard.width,
			courtyard.height,
			CANVAS_WIDTH / zoom,
			CANVAS_HEIGHT / zoom,
		);

		context.save();
		this.game.screenShake.apply(context);
		this.game.camera.apply(context);
		this.renderBackground(context);

		/** @type {Array<Actor | SoulShrine>} */
		const actors = [player, ...this.enemies];

		if (this.shrine) {
			actors.push(this.shrine);
		}

		actors.sort((a, b) => a.sortY - b.sortY);

		for (const actor of actors) {
			actor.render(context);
		}

		for (const soul of this.souls) {
			soul.render(context);
		}

		if (
			this.canUseShrine() &&
			this.shrine &&
			!this.shop &&
			!player.isDead &&
			this.shrine.overlaps(player.getHurtbox())
		) {
			this.shrine.renderPrompt(context);
		}

		if (this.game.debug.isVisible) {
			this.renderDebug(context, actors, player);
		}

		context.restore();
		this.hud.render(context, player);
		this.renderWaveStatus(context, player);

		if (this.wavePhase === WavePhase.Break) {
			this.renderShopPointer(context, player);
		}

		if (this.canLeaveArena(player)) {
			drawText(
				context,
				"Enter to continue",
				CANVAS_WIDTH / 2,
				CANVAS_HEIGHT - 18,
				{ size: 16, colour: Colour.Gold },
			);
		}

		this.shop?.render(context);
	}

	/**
	 * Draws the wave number during combat, with the spawn time while enemies
	 * are still due, the boss health and phase during the golem fight, and
	 * the break countdown with the skip hint while the next wave is waiting.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Player} player Knight whose clear leaves this line for the victory prompt.
	 * @returns {void}
	 */
	renderWaveStatus(context, player) {
		if (this.canLeaveArena(player)) {
			return;
		}

		const x = CANVAS_WIDTH / 2;
		const y = CANVAS_HEIGHT - 18;
		const style = { size: 16, colour: Colour.Gold };

		if (this.wavePhase === WavePhase.Combat) {
			const secondsLeft =
				this.spawnTimeLeft > 0 ? `   ${Math.ceil(this.spawnTimeLeft)}` : "";

			drawText(
				context,
				`Wave ${this.waveIndex + 1} of ${WAVES.length}${secondsLeft}`,
				x,
				y,
				style,
			);
			return;
		}

		if (this.wavePhase === WavePhase.Boss) {
			this.renderBossStatus(context, x, y, style);
			return;
		}

		if (this.wavePhase !== WavePhase.Break) {
			return;
		}

		const seconds = Math.max(0, Math.ceil(this.breakTimer));
		const skipHint = this.shop ? "" : "    Enter to start now";

		drawText(context, `Next wave in ${seconds}${skipHint}`, x, y, style);
	}

	/**
	 * Points at the shop during a break. The chevron sits above the roof
	 * when the building is on screen, and on the view edge when it is not.
	 * Hidden while the shop panel is open, the knight is dead, or the knight
	 * is already at the counter.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Player} player Knight the arrow leads from.
	 * @returns {void}
	 */
	renderShopPointer(context, player) {
		const shrine = this.shrine;

		if (
			this.wavePhase !== WavePhase.Break ||
			this.shop ||
			player.isDead ||
			!shrine ||
			shrine.overlaps(player.getHurtbox())
		) {
			return;
		}

		const footprint = shrine.getFootprint();
		const camera = this.game.camera;
		const zoom = camera.zoom;
		const shrineScreen = {
			x: (footprint.x + footprint.width / 2 - camera.x) * zoom,
			y: (footprint.y - camera.y) * zoom,
		};
		const playerScreen = {
			x: (player.position.x + FRAME_SIZE / 2 - camera.x) * zoom,
			y: (player.position.y + FRAME_SIZE / 2 - camera.y) * zoom,
		};
		const rect = {
			left: POINTER_INSET_X,
			top: POINTER_INSET_TOP,
			right: CANVAS_WIDTH - POINTER_INSET_X,
			bottom: CANVAS_HEIGHT - POINTER_INSET_BOTTOM,
		};
		const roofOnScreen =
			shrineScreen.x >= rect.left &&
			shrineScreen.x <= rect.right &&
			shrineScreen.y >= rect.top &&
			shrineScreen.y <= rect.bottom;
		const aboveRoof = Math.max(rect.top, shrineScreen.y - POINTER_LIFT);

		if (roofOnScreen && aboveRoof < shrineScreen.y) {
			const bob = Math.sin(this.breakTimer * POINTER_BOB_SPEED) * POINTER_BOB;

			drawShopChevron(context, shrineScreen.x, aboveRoof + bob, Math.PI / 2);
			return;
		}

		const dx = shrineScreen.x - playerScreen.x;
		const dy = shrineScreen.y - playerScreen.y;

		if (dx === 0 && dy === 0) {
			return;
		}

		const hit = clipPointerToInset(
			playerScreen.x,
			playerScreen.y,
			shrineScreen.x,
			shrineScreen.y,
			rect,
		);
		const x = hit
			? hit.x
			: Math.min(rect.right, Math.max(rect.left, shrineScreen.x));
		const y = hit
			? hit.y
			: Math.min(rect.bottom, Math.max(rect.top, shrineScreen.y));

		drawShopChevron(context, x, y, Math.atan2(dy, dx));
	}

	/**
	 * Draws the golem's health bar above "Boss Battle" and the current phase,
	 * with a note that only heavy attacks work. The bar fills from health
	 * over max health. Pips would not fit at 60 HP.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {number} x Center of the status line.
	 * @param {number} y Baseline of the status line.
	 * @param {TextStyle} style Colour and size of the status line.
	 * @returns {void}
	 */
	renderBossStatus(context, x, y, style) {
		const boss = this.enemies.find((enemy) => enemy instanceof DemonBoss);

		if (!(boss instanceof DemonBoss)) {
			return;
		}

		const barWidth = 168;
		const barHeight = 8;
		const barX = x - barWidth / 2;
		const barY = y - 28;
		const fraction = boss.maxHealth > 0 ? boss.health / boss.maxHealth : 0;
		const fill = Math.round(barWidth * fraction);

		context.fillStyle = Colour.Ink;
		context.fillRect(barX - 1, barY - 1, barWidth + 2, barHeight + 2);
		context.fillStyle = Colour.EmptyPip;
		context.fillRect(barX, barY, barWidth, barHeight);
		context.fillStyle = Colour.Blood;
		context.fillRect(barX, barY, fill, barHeight);

		if (fill > 0) {
			context.fillStyle = "rgba(255, 255, 255, 0.25)";
			context.fillRect(barX, barY, fill, 2);
		}

		drawText(context, "Heavy attacks only", x, barY - 6, {
			size: 12,
			colour: Colour.Gold,
		});
		drawText(context, `Boss Battle   Phase ${boss.phase}`, x, y, style);
	}

	/**
	 * Draws the castle painting at its real pixel size.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderBackground(context) {
		this.courtyard?.render(context);
	}

	/**
	 * Draws hurtboxes (blue), feet lines (yellow), and the knight's live
	 * hitbox (orange) for tuning reach and lane tolerance.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Array<Actor | SoulShrine>} actors Everyone in the arena.
	 * @param {Player} player Knight whose hitbox is drawn.
	 * @returns {void}
	 */
	renderDebug(context, actors, player) {
		context.save();
		context.lineWidth = 1;
		this.courtyard?.renderDebug(context);

		for (const actor of actors) {
			if (!(actor instanceof ActorEntity)) {
				continue;
			}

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

		if (this.shrine) {
			const interact = this.shrine.getInteractBox();

			this.shrine.renderCollision(context);
			context.strokeStyle = "rgba(242, 212, 138, 0.9)";
			context.strokeRect(
				Math.round(interact.x) + 0.5,
				Math.round(interact.y) + 0.5,
				interact.width,
				interact.height,
			);
		}

		for (const soul of this.souls) {
			const pickup = soul.getPickupBox();

			context.strokeStyle = "rgba(242, 212, 138, 0.9)";
			context.strokeRect(
				Math.round(pickup.x) + 0.5,
				Math.round(pickup.y) + 0.5,
				pickup.width,
				pickup.height,
			);
		}

		for (const enemy of this.enemies) {
			const enemyHitbox = enemy.state.getHitbox();

			if (enemyHitbox) {
				context.fillStyle = "rgba(255, 40, 40, 0.45)";
				context.fillRect(
					enemyHitbox.x,
					enemyHitbox.y,
					enemyHitbox.width,
					enemyHitbox.height,
				);
			}
		}

		context.restore();
	}
}
