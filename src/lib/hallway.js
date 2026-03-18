/**
 * The rules of the small game in the hallway, without anything visual.
 *
 * Three keys are hidden in the dark. To pick one up, the light has to stay on it for a moment.
 * But while the light is away from him, he comes closer. All positions go from 0 to 1.
 */
const KEYS = [
  { x: 0.13, y: 0.72 },
  { x: 0.86, y: 0.34 },
  { x: 0.7, y: 0.83 },
];

export const HIM = { x: 0.5, y: 0.45 };

const LIGHT = 0.2; // Radius of the light, in heights of the scene
const PICK_UP = 0.5; // Seconds the light has to stay on a key
const COMES = 0.13; // How fast he comes closer in the dark, per second
const HURRY = 0.04; // This much faster for every key you have
const LEAVES = 0.3; // How fast the light pushes him back

export function newGame() {
  return { phase: "play", near: 0, seen: true, keys: KEYS.map((key) => ({ ...key, held: 0, found: false })) };
}

/** The game after some seconds with the light at this place. `aspect` is width divided by height. */
export function step(game, light, seconds, aspect) {
  if (game.phase !== "play") return game;
  const distance = (thing) => Math.hypot((light.x - thing.x) * aspect, light.y - thing.y);

  const seen = distance(HIM) < LIGHT + game.near * 0.18;
  const count = game.keys.filter((key) => key.found).length;
  const speed = seen ? -LEAVES : COMES + HURRY * count;
  const near = Math.min(1, Math.max(0, game.near + speed * seconds));

  const keys = game.keys.map((key) => {
    if (key.found) return key;
    const held = distance(key) < LIGHT * 0.75 ? key.held + seconds : 0;
    return { ...key, held, found: held >= PICK_UP };
  });

  const phase = near >= 1 ? "caught" : keys.every((key) => key.found) ? "won" : "play";
  return { phase, near, seen, keys };
}
