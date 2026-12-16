// The fixed logical resolution of the game. Pick it based on the size of your assets.
export const CANVAS_WIDTH = 640;
export const CANVAS_HEIGHT = 360;

// Arena follow camera. 2 keeps pixel art on a whole-pixel grid.
export const CAMERA_ZOOM = 2;

/** Zoom while the golem is alive, so the 3× sprite fits in the view. */
export const BOSS_CAMERA_ZOOM = 1;

// Set to true for pixel-art games so sprites stay crisp when the canvas scales.
export const PIXEL_ART = true;

// Press this key in game to show or hide the debug panel.
export const DEBUG_TOGGLE_KEY = "Q";

// Press this key in the arena to apply a test hit. Combat keys stay unused.
export const DEBUG_HURT_KEY = "F";

// Press this key in the arena to skip to the golem. Take it out before release.
export const DEBUG_BOSS_KEY = "B";
