/**
 * The flashlight. All dark scenes share one light, which follows the mouse or a finger. If there
 * is no pointer it slowly moves around the middle of the screen, so phones light up what they
 * scroll past.
 */
const scenes = new Map();
const light = { x: 0, y: 0 };
let pointer = null;
let pointerEnds = 0;
let frame = 0;
let last = 0;

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function point(event) {
  pointer = { x: event.clientX, y: event.clientY };
  // A finger leaves the screen again, a mouse stays
  pointerEnds = event.pointerType === "mouse" ? Infinity : performance.now() + 1200;
}

function draw(time) {
  frame = requestAnimationFrame(draw);
  const seconds = Math.min(0.1, (time - last) / 1000);
  last = time;

  if (time > pointerEnds) pointer = null;
  const still = calm();
  const target = pointer ?? {
    x: innerWidth * (0.5 + (still ? 0 : 0.16 * Math.sin(time / 1900))),
    y: innerHeight * (0.46 + (still ? 0 : 0.07 * Math.sin(time / 1300))),
  };
  const ease = still ? 1 : 1 - Math.exp(-seconds * 9);
  light.x += (target.x - light.x) * ease;
  light.y += (target.y - light.y) * ease;

  for (const element of scenes.keys()) {
    if (!scenes.get(element)) continue;
    const box = element.getBoundingClientRect();
    element.style.setProperty("--x", `${(light.x - box.left).toFixed(1)}px`);
    element.style.setProperty("--y", `${(light.y - box.top).toFixed(1)}px`);
  }
}

function update() {
  const visible = [...scenes.values()].some(Boolean);
  if (visible && !frame) {
    last = performance.now();
    frame = requestAnimationFrame(draw);
  } else if (!visible && frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
}

let observer;

/** Keeps `--x` and `--y` of an element at the position of the light. Returns a function that stops it. */
export function followLight(element) {
  if (!scenes.size) {
    light.x = innerWidth / 2;
    light.y = innerHeight / 2;
    addEventListener("pointermove", point, { passive: true });
    addEventListener("pointerdown", point, { passive: true });
    observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) if (scenes.has(target)) scenes.set(target, isIntersecting);
      update();
    });
  }
  scenes.set(element, false);
  observer.observe(element);

  return () => {
    observer.unobserve(element);
    scenes.delete(element);
    update();
    if (!scenes.size) {
      removeEventListener("pointermove", point);
      removeEventListener("pointerdown", point);
      observer.disconnect();
    }
  };
}
