import Vector from "@lib/Vector.js";
import {
	ARENA,
	HURTBOX_HEIGHT,
	HURTBOX_OFFSET_X,
	HURTBOX_OFFSET_Y,
	HURTBOX_WIDTH,
} from "@src/config/combat.js";
import { stepUntilBlocked } from "@src/directions.js";
import { Direction } from "@src/enums.js";
import { HIT_FLASH_DURATION } from "@src/config/juice.js";

/**
 * Shared position, hurtbox, movement, and mirrored drawing for fighters.
 */
export default class Actor {
	/** @type {Vector} */
	position;

	/** @type {Vector} */
	hurtboxOffset = new Vector(HURTBOX_OFFSET_X, HURTBOX_OFFSET_Y);

	/** @type {Vector} */
	hurtboxDimensions = new Vector(HURTBOX_WIDTH, HURTBOX_HEIGHT);

	/** @type {Facing} */
	facing = Direction.Right;

	/** @type {Solid[]} Obstacles this body cannot overlap, such as the shop. */
	solids = [];

	/** @type {number} Seconds left of the white hit flash. */
	hitFlash = 0;

	/**
	 * @param {number} x Initial horizontal position of the frame.
	 * @param {number} y Initial vertical position of the frame.
	 */
	constructor(x, y) {
		this.position = new Vector(x, y);
	}

	/**
	 * Returns the body box. Attacks and walls use this, not the empty frame.
	 *
	 * @param {Vector} [position=this.position] Position used to place the box.
	 * @returns {CollisionRectangle} Body box at that position.
	 */
	getHurtbox(position = this.position) {
		return {
			x: position.x + this.hurtboxOffset.x,
			y: position.y + this.hurtboxOffset.y,
			width: this.hurtboxDimensions.x,
			height: this.hurtboxDimensions.y,
		};
	}

	/** @returns {number} Bottom of the body box, used to draw nearer actors in front. */
	get sortY() {
		const hurtbox = this.getHurtbox();

		return hurtbox.y + hurtbox.height;
	}

	/**
	 * Returns a thin box along the bottom of the body. Attack hitboxes are
	 * lanes, so a target is hit when its feet are inside the lane.
	 *
	 * @returns {CollisionRectangle} Two-pixel-tall box at the feet.
	 */
	getFeetBox() {
		const hurtbox = this.getHurtbox();

		return {
			x: hurtbox.x,
			y: this.sortY - 1,
			width: hurtbox.width,
			height: 2,
		};
	}

	/**
	 * Returns the lane band an attack covers: `reach` pixels in front of the
	 * body's center, and `laneTolerance` pixels above and below the feet.
	 * Subclasses override this to reshape their own swings.
	 *
	 * @param {AttackDefinition} attack Attack being swung.
	 * @returns {CollisionRectangle} Area that hits targets whose feet are inside it.
	 */
	getAttackHitbox(attack) {
		const hurtbox = this.getHurtbox();
		const centerX = hurtbox.x + hurtbox.width / 2;
		const x =
			this.facing === Direction.Right ? centerX : centerX - attack.reach;

		return {
			x,
			y: this.sortY - attack.laneTolerance,
			width: attack.reach,
			height: attack.laneTolerance * 2,
		};
	}

	/**
	 * Returns whether the body box fits in the arena at a position and does
	 * not overlap a solid, such as the shop.
	 *
	 * @param {Vector} position Candidate frame position.
	 * @returns {boolean} Whether the body can stand there.
	 */
	canOccupy(position) {
		const hurtbox = this.getHurtbox(position);
		const insideArena =
			hurtbox.x >= ARENA.x &&
			hurtbox.y >= ARENA.y &&
			hurtbox.x + hurtbox.width <= ARENA.x + ARENA.width &&
			hurtbox.y + hurtbox.height <= ARENA.y + ARENA.height;

		if (!insideArena) {
			return false;
		}

		return !this.solids.some((solid) => solid.blocks(hurtbox));
	}

	/**
	 * Moves up to a distance in one direction, one pixel at a time, stopping
	 * flush against the arena wall.
	 *
	 * @param {DirectionName} direction Movement direction.
	 * @param {number} distance Requested pixel distance.
	 * @returns {number} Actual pixel distance moved.
	 */
	move(direction, distance) {
		const { position, moved } = stepUntilBlocked(
			this.position,
			direction,
			distance,
			(next) => this.canOccupy(next),
		);

		this.position = position;

		return moved;
	}

	/**
	 * Moves along both axes, X then y, each axis stops at the arena wall so a diagonal into a wall slides along it
	 *
	 * @param {number} dx
	 * @param {number} dy
	 */
	moveBy(dx, dy) {
		if (dx !== 0) {
			this.move(dx < 0 ? Direction.Left : Direction.Right, Math.abs(dx));
		}

		if (dy !== 0) {
			this.move(dy < 0 ? Direction.Up : Direction.Down, Math.abs(dy));
		}
	}

	/**
	 * Changes the horizontal facing used to flip the sprite.
	 *
	 * @param {Facing} direction New facing direction.
	 * @returns {boolean} Whether the facing direction changed.
	 */
	setFacing(direction) {
		if (this.facing === direction) {
			return false;
		}

		this.facing = direction;
		return true;
	}

	/** Starts the white hit flash.
	 * @returns {void}
	 */
	flash() {
		this.hitFlash = HIT_FLASH_DURATION;
	}

	/** Counts the hit flash down.
	 * @param {number} dt Elapsed seconds
	 * @returns {void}
	 */
	updateHitFlash(dt) {
		this.hitFlash = Math.max(0, this.hitFlash - dt);
	}


	/**
	 * Draws this actor. Subclasses draw their current state.
	 *
	 * @param {CanvasRenderingContext2D} _context Rendering context
	 * @returns {void}
	 */
	render(_context) {}

	/**
	 * Draws one frame. Left facing flips the right-facing strip.
	 * Fresh hit draws frame from white
	 * @param {CanvasRenderingContext2D} context Rendering context
	 * @param {ActorFrame} frame Frame to draw
	 * @returns {void}
	 */
	renderFrame(context, frame) {
		const x = Math.round(this.position.x);
		const y = Math.round(this.position.y);

		context.save();

		if (this.hitFlash > 0) {
			context.filter = "brightness(0) invert(1)";
		}

		if (frame.isMirrored) {
			context.translate(x + frame.sprite.width, y);
			context.scale(-1, 1);
			frame.sprite.render(context, 0, 0);
		} else {
			frame.sprite.render(context, x, y);
		}

		context.restore();
	}
}
