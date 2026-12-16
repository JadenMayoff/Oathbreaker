import Particle from "@lib/Particle.js";
import ParticleSystem from "@lib/ParticleSystem.js";
import {
	getRandomNumber,
	getRandomPositiveNumber,
	pickRandomElement,
} from "@lib/Random.js";
import Vector from "@lib/Vector.js";

/**
 * Returns where a hit lands: the edge of the target's body that faces the
 * attacker, halfway up.
 *
 * @param {Actor} target Actor being struck.
 * @param {Vector} sourcePosition Where the hit came from.
 * @returns {Vector} Point to spawn sparks at.
 */
export function getImpactPoint(target, sourcePosition) {
	const hurtbox = target.getHurtbox();
	const isFromLeft = sourcePosition.x < target.position.x;

	return new Vector(
		isFromLeft ? hurtbox.x : hurtbox.x + hurtbox.width,
		hurtbox.y + hurtbox.height / 2,
	);
}

/**
 * Sprays one burst of sparks into the shared particle system. A directional
 * burst flies one way with some vertical scatter; a radial burst flies
 * every way.
 *
 * @param {ParticleSystem} particles 
 * @param {Vector} point Where the sparks start.
 * @param {SparkStyle} style How many, what colour, and how they move.
 * @param {number} direction 1 to fly right, -1 to fly left. Radial bursts ignore it.
 * @returns {void}
 */
export function spawnSparks(particles, point, style, direction) {
	for (let index = 0; index < style.count; index += 1) {
		const speed = getRandomPositiveNumber(style.speed[0], style.speed[1]);
		const angle = getRandomPositiveNumber(0, Math.PI * 2);
		const velocity = style.isRadial
			? new Vector(Math.cos(angle) * speed, Math.sin(angle) * speed)
			: new Vector(direction * speed, getRandomNumber(0, style.spread));

		particles.add(
			new Particle(point.x, point.y, pickRandomElement(style.colours), {
				velocity,
				force: new Vector(0, style.gravity),
				lifetime: style.lifetime,
				radius: style.radius,
			}),
		);
	}
}