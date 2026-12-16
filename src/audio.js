import { getRandomPositiveNumber, pickRandomElement } from "@lib/Random.js";
import Sounds from "@lib/Sounds.js";

/**
 * Plays one random variation of a cue at a slightly random pitch, so the
 * same event never sounds exactly the same twice.
 *
 * @param {Sounds} sounds Game sounds.
 * @param {SoundCue} cue Event to play.
 * @param {number} [pitchScale=1] Extra multiplier on the pitch. Below 1 is deeper.
 * @returns {void}
 */
export function playCue(sounds, cue, pitchScale = 1) {
	const copy = sounds.play(pickRandomElement(cue.names));

	if (!copy) {
		return;
	}

	copy.playbackRate.value =
		getRandomPositiveNumber(cue.pitch[0], cue.pitch[1]) * pitchScale;
}
