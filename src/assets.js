// Central manifest passed to Game while it constructs image, font, and sound services.
// Add an entry here for every asset in assets/, using a name from enums.js.

import { FontName, ImageName, SoundName } from "./enums.js";

const PACK_01 =
	"./assets/Tiny RPG Character Asset Pack 01 v2.0 -Full 22 Characters/Characters(100x100 split)";
const PACK_02 =
	"./assets/Tiny RPG Character Asset Pack 02 -Full 20 Characters/Characters(100x100 split)";

export const fontDefinitions = [
	{
		name: FontName.MedievalSharp,
		path: "./assets/fonts/MedievalSharp-Regular.ttf",
	},
];

/**
 * One right-facing action strip. The folder name is repeated because each
 * character keeps its no-shadow frames in a nested folder of the same name.
 *
 * @param {string} pack Pack root, relative to index.html.
 * @param {string} folder Character folder.
 * @param {string} file Strip file name.
 * @returns {string} URL-encoded path.
 */
function stripPath(pack, folder, file) {
	return encodeURI(`${pack}/${folder}/${folder}/${file}`);
}

/**
 * @param {string} name ImageName value.
 * @param {string} path Encoded path relative to index.html.
 * @param {number} width Sheet width in pixels.
 * @param {number} height Sheet height in pixels.
 * @returns {ImageDefinition}
 */
function image(name, path, width, height) {
	return { name, path, width, height };
}

/**
 * Right-facing action strips for one roster character. Every strip is one
 * row of 100px frames, so the height is always 100.
 *
 * @param {string} pack Pack root, relative to index.html.
 * @param {string} folder Character folder. The file prefix matches it.
 * @param {readonly (readonly [string, string, number])[]} strips Image name, file suffix, and width.
 * @returns {ImageDefinition[]}
 */
function characterStrips(pack, folder, strips) {
	return strips.map(([name, suffix, width]) =>
		image(name, stripPath(pack, folder, `${folder}_${suffix}.png`), width, 100),
	);
}

/**
 * Roster enemies. The bat and blood monster B have a Flying strip and no
 * Idle or Walk strip, so Flying fills both of those slots.
 *
 * @type {readonly ImageDefinition[]}
 */
const rosterImageDefinitions = [
	...characterStrips(PACK_01, "Bat", [
		[ImageName.BatFlying, "Flying", 600],
		[ImageName.BatHurt, "Hurt", 400],
		[ImageName.BatDeath, "Death", 400],
		[ImageName.BatAttack, "Attack01", 600],
	]),
	...characterStrips(PACK_01, "Skeleton", [
		[ImageName.SkeletonIdle, "Idle", 600],
		[ImageName.SkeletonWalk, "Walk", 800],
		[ImageName.SkeletonHurt, "Hurt", 400],
		[ImageName.SkeletonDeath, "Death", 400],
		[ImageName.SkeletonAttack, "Attack01", 600],
	]),
	...characterStrips(PACK_01, "Orc", [
		[ImageName.OrcIdle, "Idle", 600],
		[ImageName.OrcWalk, "Walk", 800],
		[ImageName.OrcHurt, "Hurt", 400],
		[ImageName.OrcDeath, "Death", 400],
		[ImageName.OrcAttack, "Attack01", 600],
	]),
	...characterStrips(PACK_01, "Armored Skeleton", [
		[ImageName.ArmoredSkeletonIdle, "Idle", 600],
		[ImageName.ArmoredSkeletonWalk, "Walk", 800],
		[ImageName.ArmoredSkeletonHurt, "Hurt", 400],
		[ImageName.ArmoredSkeletonDeath, "Death", 400],
		[ImageName.ArmoredSkeletonAttack, "Attack01", 800],
	]),
	...characterStrips(PACK_01, "Orc rider", [
		[ImageName.OrcRiderIdle, "Idle", 600],
		[ImageName.OrcRiderWalk, "Walk", 800],
		[ImageName.OrcRiderHurt, "Hurt", 400],
		[ImageName.OrcRiderDeath, "Death", 400],
		[ImageName.OrcRiderAttack, "Attack01", 800],
	]),
	...characterStrips(PACK_01, "Werewolf", [
		[ImageName.WerewolfIdle, "Idle", 600],
		[ImageName.WerewolfWalk, "Walk", 800],
		[ImageName.WerewolfHurt, "Hurt", 400],
		[ImageName.WerewolfDeath, "Death", 400],
		[ImageName.WerewolfAttack, "Attack01", 900],
	]),
	...characterStrips(PACK_01, "Necromancer", [
		[ImageName.NecromancerIdle, "Idle", 600],
		[ImageName.NecromancerWalk, "Walk", 600],
		[ImageName.NecromancerHurt, "Hurt", 400],
		[ImageName.NecromancerDeath, "Death", 900],
		[ImageName.NecromancerAttack, "Attack01", 900],
	]),
	...characterStrips(PACK_01, "Elite Orc", [
		[ImageName.EliteOrcIdle, "Idle", 600],
		[ImageName.EliteOrcWalk, "Walk", 800],
		[ImageName.EliteOrcHurt, "Hurt", 400],
		[ImageName.EliteOrcDeath, "Death", 400],
		[ImageName.EliteOrcAttack, "Attack01", 700],
	]),
	...characterStrips(PACK_01, "Werebear", [
		[ImageName.WerebearIdle, "Idle", 600],
		[ImageName.WerebearWalk, "Walk", 800],
		[ImageName.WerebearHurt, "Hurt", 400],
		[ImageName.WerebearDeath, "Death", 400],
		[ImageName.WerebearAttack, "Attack01", 900],
	]),
	...characterStrips(PACK_02, "Hellhound", [
		[ImageName.HellhoundIdle, "Idle", 600],
		[ImageName.HellhoundWalk, "Walk", 800],
		[ImageName.HellhoundHurt, "Hurt", 400],
		[ImageName.HellhoundDeath, "Death", 400],
		[ImageName.HellhoundAttack, "Attack01", 800],
	]),
	...characterStrips(PACK_02, "Demon_A", [
		[ImageName.DemonAIdle, "Idle", 600],
		[ImageName.DemonAWalk, "Walk", 800],
		[ImageName.DemonAHurt, "Hurt", 400],
		[ImageName.DemonADeath, "Death", 400],
		[ImageName.DemonAAttack, "Attack01", 700],
	]),
	...characterStrips(PACK_02, "Demon_B", [
		[ImageName.DemonBIdle, "Idle", 600],
		[ImageName.DemonBWalk, "Walk", 800],
		[ImageName.DemonBHurt, "Hurt", 400],
		[ImageName.DemonBDeath, "Death", 400],
		[ImageName.DemonBAttack, "Attack01", 900],
	]),
	...characterStrips(PACK_02, "Demon_C", [
		[ImageName.DemonCIdle, "Idle", 600],
		[ImageName.DemonCWalk, "Walk", 600],
		[ImageName.DemonCHurt, "Hurt", 400],
		[ImageName.DemonCDeath, "Death", 400],
		[ImageName.DemonCAttack, "Attack01", 600],
	]),
	...characterStrips(PACK_02, "Demon_D", [
		[ImageName.DemonDIdle, "Idle", 600],
		[ImageName.DemonDWalk, "Walk", 800],
		[ImageName.DemonDHurt, "Hurt", 400],
		[ImageName.DemonDDeath, "Death", 400],
		[ImageName.DemonDAttack, "Attack01", 1100],
	]),
	...characterStrips(PACK_02, "Demon_E", [
		[ImageName.DemonEIdle, "Idle", 600],
		[ImageName.DemonEWalk, "Walk", 800],
		[ImageName.DemonEHurt, "Hurt", 400],
		[ImageName.DemonEDeath, "Death", 400],
		[ImageName.DemonEAttack, "Attack01", 800],
	]),
	...characterStrips(PACK_02, "Demoness_A", [
		[ImageName.DemonessAIdle, "Idle", 600],
		[ImageName.DemonessAWalk, "Walk", 800],
		[ImageName.DemonessAHurt, "Hurt", 400],
		[ImageName.DemonessADeath, "Death", 400],
		[ImageName.DemonessAAttack, "Attack01", 900],
	]),
	...characterStrips(PACK_02, "Demoness_B", [
		[ImageName.DemonessBIdle, "Idle", 600],
		[ImageName.DemonessBWalk, "Walk", 600],
		[ImageName.DemonessBHurt, "Hurt", 400],
		[ImageName.DemonessBDeath, "Death", 400],
		[ImageName.DemonessBAttack, "Attack01", 800],
	]),
	...characterStrips(PACK_02, "Black Knight_A", [
		[ImageName.BlackKnightAIdle, "Idle", 600],
		[ImageName.BlackKnightAWalk, "Walk", 800],
		[ImageName.BlackKnightAHurt, "Hurt", 400],
		[ImageName.BlackKnightADeath, "Death", 400],
		[ImageName.BlackKnightAAttack, "Attack01", 1600],
	]),
	...characterStrips(PACK_02, "Blood Monster_A", [
		[ImageName.BloodMonsterAIdle, "Idle", 600],
		[ImageName.BloodMonsterAWalk, "Walk", 800],
		[ImageName.BloodMonsterAHurt, "Hurt", 400],
		[ImageName.BloodMonsterADeath, "Death", 400],
		[ImageName.BloodMonsterAAttack, "Attack01", 800],
	]),
	...characterStrips(PACK_02, "Blood Monster_B", [
		[ImageName.BloodMonsterBFlying, "Flying", 600],
		[ImageName.BloodMonsterBHurt, "Hurt", 400],
		[ImageName.BloodMonsterBDeath, "Death", 600],
		[ImageName.BloodMonsterBAttack, "Attack01", 800],
	]),
	...characterStrips(PACK_02, "Minotaur", [
		[ImageName.MinotaurIdle, "Idle", 600],
		[ImageName.MinotaurWalk, "Walk", 800],
		[ImageName.MinotaurHurt, "Hurt", 400],
		[ImageName.MinotaurDeath, "Death", 400],
		[ImageName.MinotaurAttack, "Attack01", 800],
	]),
];

/**
 * Image assets loaded during game initialization.
 * Attack and block strips stay on disk until the combat pass.
 *
 * @type {readonly ImageDefinition[]}
 */
export const imageDefinitions = [
	image(
		ImageName.KnightIdle,
		stripPath(PACK_01, "Knight", "Knight_Idle.png"),
		600,
		100,
	),
	image(
		ImageName.KnightWalk,
		stripPath(PACK_01, "Knight", "Knight_Walk.png"),
		800,
		100,
	),
	image(
		ImageName.KnightHurt,
		stripPath(PACK_01, "Knight", "Knight_Hurt.png"),
		400,
		100,
	),
	image(
		ImageName.KnightDeath,
		stripPath(PACK_01, "Knight", "Knight_Death.png"),
		400,
		100,
	),
	image(
		ImageName.KnightTemplarIdle,
		stripPath(PACK_01, "Knight Templar", "Knight Templar_Idle.png"),
		600,
		100,
	),
	image(
		ImageName.KnightTemplarWalk,
		stripPath(PACK_01, "Knight Templar", "Knight Templar_Walk01.png"),
		800,
		100,
	),
	image(
		ImageName.KnightTemplarHurt,
		stripPath(PACK_01, "Knight Templar", "Knight Templar_Hurt.png"),
		400,
		100,
	),
	image(
		ImageName.KnightTemplarDeath,
		stripPath(PACK_01, "Knight Templar", "Knight Templar_Death.png"),
		400,
		100,
	),
	image(
		ImageName.KnightAttack1,
		stripPath(PACK_01, "Knight", "Knight_Attack01.png"),
		700,
		100,
	),
	image(
		ImageName.KnightAttack2,
		stripPath(PACK_01, "Knight", "Knight_Attack02.png"),
		1000,
		100,
	),
	image(
		ImageName.KnightAttack3,
		stripPath(PACK_01, "Knight", "Knight_Attack03.png"),
		1100,
		100,
	),
	image(
		ImageName.KnightTemplarAttack1,
		stripPath(PACK_01, "Knight Templar", "Knight Templar_Attack01.png"),
		700,
		100,
	),
	image(
		ImageName.KnightTemplarAttack2,
		stripPath(PACK_01, "Knight Templar", "Knight Templar_Attack02.png"),
		800,
		100,
	),
	image(
		ImageName.KnightTemplarAttack3,
		stripPath(PACK_01, "Knight Templar", "Knight Templar_Attack03.png"),
		1100,
		100,
	),
	image(
		ImageName.GreatswordSkeletonIdle,
		stripPath(PACK_01, "Greatsword Skeleton", "Greatsword Skeleton_Idle.png"),
		600,
		100,
	),
	image(
		ImageName.GreatswordSkeletonWalk,
		stripPath(PACK_01, "Greatsword Skeleton", "Greatsword Skeleton_Walk.png"),
		900,
		100,
	),
	image(
		ImageName.GreatswordSkeletonHurt,
		stripPath(PACK_01, "Greatsword Skeleton", "Greatsword Skeleton_Hurt.png"),
		400,
		100,
	),
	image(
		ImageName.GreatswordSkeletonDeath,
		stripPath(PACK_01, "Greatsword Skeleton", "Greatsword Skeleton_Death.png"),
		400,
		100,
	),
	image(
		ImageName.ArmoredOrcIdle,
		stripPath(PACK_01, "Armored Orc", "Armored Orc_Idle.png"),
		600,
		100,
	),
	image(
		ImageName.ArmoredOrcWalk,
		stripPath(PACK_01, "Armored Orc", "Armored Orc_Walk.png"),
		800,
		100,
	),
	image(
		ImageName.ArmoredOrcHurt,
		stripPath(PACK_01, "Armored Orc", "Armored Orc_Hurt.png"),
		400,
		100,
	),
	image(
		ImageName.ArmoredOrcDeath,
		stripPath(PACK_01, "Armored Orc", "Armored Orc_Death.png"),
		400,
		100,
	),
	image(
		ImageName.DemonBossIdle,
		stripPath(PACK_02, "Flame Golem", "Flame Golem_Idle.png"),
		600,
		100,
	),
	image(
		ImageName.DemonBossWalk,
		stripPath(PACK_02, "Flame Golem", "Flame Golem_Walk.png"),
		1200,
		100,
	),
	image(
		ImageName.DemonBossHurt,
		stripPath(PACK_02, "Flame Golem", "Flame Golem_Hurt.png"),
		400,
		100,
	),
	image(
		ImageName.DemonBossDeath,
		stripPath(PACK_02, "Flame Golem", "Flame Golem_Death.png"),
		600,
		100,
	),
	image(
		ImageName.GreatswordSkeletonAttack,
		stripPath(
			PACK_01,
			"Greatsword Skeleton",
			"Greatsword Skeleton_Attack01.png",
		),
		900,
		100,
	),
	image(
		ImageName.ArmoredOrcAttack,
		stripPath(PACK_01, "Armored Orc", "Armored Orc_Attack01.png"),
		700,
		100,
	),
	image(
		ImageName.DemonBossAttack,
		stripPath(PACK_02, "Flame Golem", "Flame Golem_Attack01.png"),
		900,
		100,
	),
	image(
		ImageName.DemonBossEruption,
		stripPath(PACK_02, "Flame Golem", "Flame Golem_Attack02.png"),
		900,
		100,
	),
	image(
		ImageName.DemonBossFlame,
		stripPath(PACK_02, "Flame Golem", "Flame Golem_Attack03.png"),
		900,
		100,
	),
	image(
		ImageName.Soul,
		encodeURI(`${PACK_01}/Priest/Magic(projectile)/Priest_Heal_effect.png`),
		400,
		100,
	),
	image(ImageName.Shop, "./assets/shop.png", 1024, 819),
	image(ImageName.Courtyard, "./assets/map/background.png", 1152, 864),
	image(
		ImageName.KnightBlock,
		stripPath(PACK_01, "Knight", "Knight_Block.png"),
		400,
		100,
	),
	image(
		ImageName.KnightTemplarBlock,
		stripPath(PACK_01, "Knight Templar", "Knight Templar_Block.png"),
		400,
		100,
	),
	...rosterImageDefinitions,
];

const SOUNDS = "./assets/sounds";

/**
 * Sound assets loaded during game initialization.
 *
 * @type {readonly SoundDefinition[]}
 */
export const soundDefinitions = [
	{
		name: SoundName.SwingLight,
		path: `${SOUNDS}/swing_light_1.mp3`,
		volume: 0.45,
	},
	{
		name: SoundName.SwingHeavy,
		path: `${SOUNDS}/swing_heavy_1.mp3`,
		volume: 0.55,
	},
	{ name: SoundName.HitFlesh1, path: `${SOUNDS}/hit_flesh_1.mp3`, volume: 0.6 },
	{ name: SoundName.HitFlesh2, path: `${SOUNDS}/hit_flesh_2.mp3`, volume: 0.6 },
	{ name: SoundName.HitHeavy, path: `${SOUNDS}/hit_heavy_1.mp3`, volume: 0.7 },
	{ name: SoundName.Block1, path: `${SOUNDS}/block_1.mp3`, volume: 0.55 },
	{ name: SoundName.Block2, path: `${SOUNDS}/block_2.mp3`, volume: 0.55 },
	{ name: SoundName.Block3, path: `${SOUNDS}/block_3.mp3`, volume: 0.55 },
	{ name: SoundName.Block4, path: `${SOUNDS}/block_4.mp3`, volume: 0.55 },
	{ name: SoundName.Parry, path: `${SOUNDS}/parry_1.mp3`, volume: 0.75 },
	{
		name: SoundName.FlaskOpen,
		path: `${SOUNDS}/flask_open_1.mp3`,
		volume: 0.5,
	},
	{ name: SoundName.Heal, path: `${SOUNDS}/heal_1.mp3`, volume: 0.45 },
	{
		name: SoundName.SoulPickup,
		path: `${SOUNDS}/soul_pickup_1.mp3`,
		volume: 0.35,
		size: 3,
	},
	{ name: SoundName.UiTick, path: `${SOUNDS}/parry_1.mp3`, volume: 0.18 },
	{ name: SoundName.UiConfirm, path: `${SOUNDS}/parry_1.mp3`, volume: 0.3 },
	{
		name: SoundName.MusicMenu,
		path: `${SOUNDS}/menu_theme_loop_1.wav`,
		volume: 0.35,
		loop: true,
	},
	{
		name: SoundName.MusicCombat,
		path: `${SOUNDS}/main_theme_loop_1.wav`,
		volume: 0.3,
		loop: true,
	},
	{
		name: SoundName.MusicBoss,
		path: `${SOUNDS}/Boss_Battle_theme.mp3`,
		volume: 0.3,
		loop: true,
	},
	{
		name: SoundName.GolemPunch,
		path: `${SOUNDS}/Golem_Punch.mp3`,
		volume: 0.7,
	},
	{
		name: SoundName.GolemEruption,
		path: `${SOUNDS}/Golem_Eruption.mp3`,
		volume: 0.7,
	},
	{
		name: SoundName.GolemFlameBurst,
		path: `${SOUNDS}/Golem_FlameBurst.mp3`,
		volume: 0.7,
	},
];
