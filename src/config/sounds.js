import { SoundName } from "@src/enums.js";

const FLESH = [SoundName.HitFlesh1, SoundName.HitFlesh2];
const BLOCKS = [
	SoundName.Block1,
	SoundName.Block2,
	SoundName.Block3,
	SoundName.Block4,
];

/** @type {SoundCue} */
export const SWING_LIGHT = {
	names: [SoundName.SwingLight],
	pitch: [0.95, 1.12],
};

/** @type {SoundCue} */
export const SWING_HEAVY = {
	names: [SoundName.SwingHeavy],
	pitch: [0.92, 1.02],
};

/** @type {SoundCue} */
export const HIT_FLESH = { names: FLESH, pitch: [0.9, 1.1] };

/** @type {SoundCue} */
export const HIT_HEAVY = { names: [SoundName.HitHeavy], pitch: [0.9, 1] };

/** @type {SoundCue} */
export const BLOCK = { names: BLOCKS, pitch: [0.95, 1.05] };

/** The shield giving way: the block, slowed down. */
/** @type {SoundCue} */
export const GUARD_BREAK = { names: BLOCKS, pitch: [0.65, 0.72] };

/** @type {SoundCue} */
export const PARRY = { names: [SoundName.Parry], pitch: [0.97, 1.03] };

/** A duller, heavier version of the hits the knight lands. */
/** @type {SoundCue} */
export const PLAYER_HURT = { names: FLESH, pitch: [0.72, 0.78] };

/** @type {SoundCue} */
export const PLAYER_DEATH = { names: [SoundName.HitHeavy], pitch: [0.45, 0.5] };

/** @type {SoundCue} */
export const ENEMY_DEATH = { names: [SoundName.HitHeavy], pitch: [0.58, 0.68] };

/** @type {SoundCue} */
export const SOUL_PICKUP = {
	names: [SoundName.SoulPickup],
	pitch: [0.95, 1.2],
};

/** @type {SoundCue} */
export const FLASK_OPEN = { names: [SoundName.FlaskOpen], pitch: [0.97, 1.03] };

/** @type {SoundCue} */
export const HEAL = { names: [SoundName.Heal], pitch: [1, 1] };

/** @type {SoundCue} */
export const SHOP_BUY = { names: [SoundName.SoulPickup], pitch: [0.78, 0.82] };

/** The parry clang, sped up into a small tick. */
/** @type {SoundCue} */
export const UI_MOVE = { names: [SoundName.UiTick], pitch: [1.9, 2.1] };

/** @type {SoundCue} */
export const UI_CONFIRM = { names: [SoundName.UiConfirm], pitch: [1.4, 1.5] };

/** The parry clang, slowed into a dull clunk. */
/** @type {SoundCue} */
export const UI_REFUSE = { names: [SoundName.UiTick], pitch: [0.6, 0.65] };

/** @type {MusicTrack} */
export const MENU_TRACK = { sound: SoundName.MusicMenu };

/** @type {MusicTrack} */
export const COMBAT_TRACK = { sound: SoundName.MusicCombat };

/** @type {MusicTrack} */
export const BOSS_TRACK = { sound: SoundName.MusicBoss };

/** @type {SoundCue} */
export const GOLEM_PUNCH = {
	names: [SoundName.GolemPunch],
	pitch: [0.97, 1.03],
};

/** @type {SoundCue} */
export const GOLEM_ERUPTION = {
	names: [SoundName.GolemEruption],
	pitch: [0.97, 1.03],
};

/** @type {SoundCue} */
export const GOLEM_FLAME_BURST = {
	names: [SoundName.GolemFlameBurst],
	pitch: [0.97, 1.03],
};
