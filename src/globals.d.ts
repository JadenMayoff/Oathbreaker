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
  };

  // Uncomment if you load lib/Matter.js in index.html.
  // // biome-ignore lint/suspicious/noExplicitAny: this copy of Matter ships without types.
  // const Matter: any;
}
