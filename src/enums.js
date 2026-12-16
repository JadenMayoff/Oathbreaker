// Stable keys shared by states, asset manifests, and game services.

export const StateName = {
	TitleScreen: "title-screen",
	Instructions: "instructions",
	CharacterSelect: "character-select",
	Play: "play",
	GameOver: "game-over",
};

export const FontName = {};

/** @type {Directions} */
export const Direction = {
	Up: "up",
	Down: "down",
	Left: "left",
	Right: "right",
};

export const CharacterName = {
	Knight: "knight",
	KnightTemplar: "knight-templar",
};

export const PlayerStateName = {
	Idle: "idle",
	Walk: "walk",
	Attack: "attack",
	HeavyAttack: "heavy-attack",
	Hurt: "hurt",
	Death: "death",
	Block: "block",
};

export const EnemyStateName = {
	Idle: "idle",
	Walk: "walk",
	Attack: "attack",
	Hurt: "hurt",
	Death: "death",
	Staggered: "staggered",
};

export const ImageName = {
	KnightIdle: "knight-idle",
	KnightWalk: "knight-walk",
	KnightHurt: "knight-hurt",
	KnightDeath: "knight-death",
	KnightTemplarIdle: "knight-templar-idle",
	KnightTemplarWalk: "knight-templar-walk",
	KnightTemplarHurt: "knight-templar-hurt",
	KnightTemplarDeath: "knight-templar-death",
	GreatswordSkeletonIdle: "greatsword-skeleton-idle",
	GreatswordSkeletonWalk: "greatsword-skeleton-walk",
	GreatswordSkeletonHurt: "greatsword-skeleton-hurt",
	GreatswordSkeletonDeath: "greatsword-skeleton-death",
	ArmoredOrcIdle: "armored-orc-idle",
	ArmoredOrcWalk: "armored-orc-walk",
	ArmoredOrcHurt: "armored-orc-hurt",
	ArmoredOrcDeath: "armored-orc-death",
	DemonBossIdle: "demon-boss-idle",
	DemonBossWalk: "demon-boss-walk",
	DemonBossHurt: "demon-boss-hurt",
	DemonBossDeath: "demon-boss-death",
	KnightAttack1: "knight-attack-1",
	KnightAttack2: "knight-attack-2",
	KnightAttack3: "knight-attack-3",
	KnightTemplarAttack1: "knight-templar-attack-1",
	KnightTemplarAttack2: "knight-templar-attack-2",
	KnightTemplarAttack3: "knight-templar-attack-3",
	GreatswordSkeletonAttack: "greatsword-skeleton-attack",
	ArmoredOrcAttack: "armored-orc-attack",
	DemonBossAttack: "demon-boss-attack",
	Soul: "soul",
	Shop: "shop",
	Courtyard: "courtyard",
	KnightBlock: "knight-block",
	KnightTemplarBlock: "knight-templar-block",
};

/** Rows in the soul shrine, in menu order. */
export const UpgradeName = {
	MaxHp: "max-hp",
	Attack: "attack",
	HeavyCooldown: "heavy-cooldown",
	Flask: "flask",
};

export const HitResult = {
	None: "none",
	Hit: "hit",
	Blocked: "blocked",
	Parried: "parried",
	GuardBroken: "guard-broken",
};

export const SoundName = {};
