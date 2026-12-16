// Central manifest passed to Game while it constructs image, font, and sound services.
// Add an entry here for every asset in assets/, using a name from enums.js.

import { ImageName } from "./enums.js";

const PACK_01 =
	"./assets/Tiny RPG Character Asset Pack 01 v2.0 -Full 22 Characters/Characters(100x100 split)";
const PACK_02 =
	"./assets/Tiny RPG Character Asset Pack 02 -Full 20 Characters/Characters(100x100 split)";

/**
 * Font assets loaded during game initialization.
 *
 * @type {readonly FontDefinition[]}
 */
export const fontDefinitions = [];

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
];

/**
 * Sound assets loaded during game initialization.
 *
 * @type {readonly SoundDefinition[]}
 */
export const soundDefinitions = [];
