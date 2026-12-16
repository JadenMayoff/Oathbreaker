// Every typedef used by more than one file goes in here, so the whole game
// shares one definition. A typedef only one file uses can stay in that file.

import type Sprite from "@lib/Sprite.js";
import type VectorValue from "@lib/Vector.js";
import type ActorEntity from "./entities/Actor.js";
import type EnemyEntity from "./entities/Enemy.js";
import type PlayerEntity from "./entities/Player.js";

declare global {
	/** One frame's rectangle on a sprite sheet, used by Sprite.loadByConfig(). */
	type SpriteFrameDefinition = {
		x: number;
		y: number;
		width: number;
		height: number;
	};

	type Vector = VectorValue;
	type Actor = ActorEntity;
	type Player = PlayerEntity;
	type Enemy = EnemyEntity;

	type Directions = {
		readonly Up: "up";
		readonly Down: "down";
		readonly Left: "left";
		readonly Right: "right";
	};

	/** One of the four directions an actor can move. */
	type DirectionName = Directions[keyof Directions];

	/** Horizontal facing. These sheets have no up or down row, so vertical movement keeps this. */
	type Facing = Directions["Left"] | Directions["Right"];

	type MovementInput = {
		readonly x: number;
		readonly y: number;
	};

	/** One drawn frame. Mirroring follows the actor's current facing. */
	type ActorFrame = {
		readonly sprite: Sprite;
		readonly isMirrored: boolean;
	};

	/** Data passed from character select into the arena. */
	type PlayStateProps = {
		readonly character: string;
	};

	/** Data passed into a hurt state: where the hit came from. */
	type HurtStateProps = {
		readonly sourcePosition: Vector;
		readonly knockback?: number;
	};

	/** An inclusive range of frame indexes, [first, last]. */
	type FrameRange = readonly [number, number];

	/** One swing: the strip it plays, when it can hit, and what a hit does. */
	type AttackDefinition = {
		/** ImageName of the right-facing strip. */
		readonly image: string;
		/** Seconds each frame is shown. */
		readonly frameInterval: number;
		/** Frame ranges where the hitbox is live. Each range can hit a target once. */
		readonly activeWindows: readonly FrameRange[];
		/** Pixels the hitbox reaches in front of the body's center. */
		readonly reach: number;
		/** Pixels above or below the attacker's feet that still count as the same lane. */
		readonly laneTolerance: number;
		readonly damage: number;
		/** Pixels the target slides away from the hit. */
		readonly knockback: number;
		/** Optional forward step during some frames, stopped by walls. */
		readonly lunge?: {
			readonly distance: number;
			readonly frames: FrameRange;
		};
	};

	/** Every attack one playable class can do. */
	type AttackSet = {
		/** The J combo, in order. */
		readonly light: readonly AttackDefinition[];
		/** The K strike. */
		readonly heavy: AttackDefinition;
		/** Seconds before K can be used again. */
		readonly heavyCooldown: number;
	};

	/** Data passed into an attack state: which hit of the combo to play. */
	type AttackStateProps = {
		readonly comboStep?: number;
	};

	/** Strips and stats for one roster enemy that uses the shared lane melee AI. */
	type EnemyRosterDefinition = {
		/** EnemyRosterId value. */
		readonly id: string;
		readonly maxHealth: number;
		/** Pixels per second. */
		readonly speed: number;
		readonly soulValue: number;
		/** ImageName of the idle strip. Flyers reuse their flying strip. */
		readonly idleImage: string;
		/** ImageName of the walk strip. Flyers reuse their flying strip. */
		readonly walkImage: string;
		readonly hurtImage: string;
		readonly deathImage: string;
		readonly attackProfile: EnemyAttackProfile;
	};

	/** The one attack an enemy uses and how long it waits between uses. */
	type EnemyAttackProfile = {
		readonly attack: AttackDefinition;
		/** Seconds from the start of one attack until the next can start. */
		readonly cooldown: number;
	};

	/** Data passed into the game over screen: how the round ended. */
	type GameOverProps = {
		readonly isVictory: boolean;
	};

	/** The knight whose wallet and stats the shrine menu edits. */
	type UpgradeShopStateProps = {
		readonly player: Player;
	};

	/** Something a body cannot overlap. The shop follows its visible pixels. */
	type Solid = {
		blocks: (box: CollisionRectangle) => boolean;
	};

	/** Pixel size of the courtyard painting and one collision cell. */
	type CourtyardMetrics = {
		readonly width: number;
		readonly height: number;
		readonly tileSize: number;
	};

	/** Walkable test for a body box against the courtyard grid. */
	type CourtyardCollision = {
		contains: (box: CollisionRectangle) => boolean;
		blocks: (box: CollisionRectangle) => boolean;
	};

	/** How one burst of impact sparks looks and moves. Very juicy stuff */
	type SparkStyle = {
		readonly count: number;
		readonly colours: readonly ParticleColour[];
		/** Pixels per second, [slowest, fastest]. */
		readonly speed: readonly [number, number];
		/** Largest vertical speed either way, for directional bursts. */
		readonly spread: number;
		/** Seconds each spark lives while fading out. */
		readonly lifetime: number;
		readonly radius: number;
		/** Downward pull in pixels per second squared. */
		readonly gravity: number;
		/** Whether sparks fly every way instead of away from the hit. */
		readonly isRadial?: boolean;
	};

	/** One screen shake: how long it lasts and how far it starts. Some good juice here */
	type ShakePreset = {
		readonly duration: number;
		readonly magnitude: number;
	};

	/** Optional look for one line of menu or HUD text */
	type TextStyle = {
		size?: number;
		colour?: string;
		align?: CanvasTextAlign;
	};

	/** A sound event: which files it picks from and how far its pitch wobbles */
	type SoundCue = {
		readonly names: readonly string[];
		/** Playback speed range, [lowest, highest]. Below 1 is deeper and slower */
		readonly pitch: readonly [number, number];
	};

	// Uncomment if you load lib/Matter.js in index.html.
	// // biome-ignore lint/suspicious/noExplicitAny: this copy of Matter ships without types.
	// const Matter: any;
}
