import { useEffect, useRef, useState } from "react";
import { DownloadButton } from "../components/Download";
import KeyIcon from "../components/KeyIcon";
import Light from "../components/Light";
import face from "../media/face.webp";
import figure from "../media/figure.webp";
import hallwaySmall from "../media/hallway-s.webp";
import hallway from "../media/hallway.webp";
import { HIM, newGame, step } from "../lib/hallway";
import { caught, foundKey, heartbeat } from "../lib/sound";
import { useText } from "../lib/useText";

const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const ARROW_SPEED = 0.75;

/** Plays while it is on the page. The rules are in lib/hallway.js, this part moves the pictures. */
function Play({ onEnd }) {
  const { t } = useText();
  const scene = useRef(null);
  const him = useRef(null);
  const [found, setFound] = useState([]);

  useEffect(() => {
    const box = scene.current;
    const light = { ...HIM };
    const pressed = new Set();
    let game = newGame();
    let last = performance.now();
    let beat = 0;
    let frame = 0;

    const point = (event) => {
      const area = box.getBoundingClientRect();
      // The finger would hide what is in the light, so the light is a little above it
      const lift = event.pointerType === "mouse" ? 0 : 70;
      light.x = (event.clientX - area.left) / area.width;
      light.y = (event.clientY - area.top - lift) / area.height;
    };
    const press = (event) => {
      if (!(event.key in ARROWS)) return;
      event.preventDefault();
      if (event.type === "keydown") pressed.add(event.key);
      else pressed.delete(event.key);
    };

    const draw = (time) => {
      const seconds = Math.min(0.1, (time - last) / 1000);
      last = time;
      const { clientWidth: width, clientHeight: height } = box;
      for (const key of pressed) {
        light.x += (ARROWS[key][0] * ARROW_SPEED * seconds * height) / width;
        light.y += ARROWS[key][1] * ARROW_SPEED * seconds;
      }
      light.x = Math.min(1, Math.max(0, light.x));
      light.y = Math.min(1, Math.max(0, light.y));

      const before = game;
      game = step(game, light, seconds, width / height);

      box.style.setProperty("--x", `${light.x * width}px`);
      box.style.setProperty("--y", `${light.y * height}px`);
      him.current.style.setProperty("--near", game.near.toFixed(3));

      if (game.keys.some((key, i) => key.found !== before.keys[i].found)) {
        foundKey();
        setFound(game.keys.map((key) => key.found));
      }
      beat -= seconds;
      if (game.near > 0.15 && beat < 0) {
        heartbeat(game.near);
        beat = 1.15 - game.near * 0.7;
      }
      if (game.phase === "play") {
        frame = requestAnimationFrame(draw);
        return;
      }
      if (game.phase === "caught") {
        caught();
        navigator.vibrate?.(300);
      }
      onEnd(game.phase);
    };

    // Leaving the hallway ends the game
    const observer = new IntersectionObserver((entries) => !entries.at(-1).isIntersecting && onEnd("ready"));
    observer.observe(box);

    box.focus({ preventScroll: true });
    frame = requestAnimationFrame(draw);
    // The whole window, so that the light also follows over the header
    addEventListener("pointermove", point);
    addEventListener("pointerdown", point);
    addEventListener("keydown", press);
    addEventListener("keyup", press);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("pointermove", point);
      removeEventListener("pointerdown", point);
      removeEventListener("keydown", press);
      removeEventListener("keyup", press);
    };
  }, [onEnd]);

  const count = found.filter(Boolean).length;
  return (
    <div ref={scene} tabIndex={-1} className="absolute inset-0 cursor-none touch-none outline-none" style={{ "--r": "26vh", "--beam": 1.75 }}>
      <img ref={him} src={figure} alt="" className="him" />
      {newGame().keys.map((key, i) => (
        <span
          key={key.x}
          className={`absolute w-6 -translate-1/2 rotate-35 text-lamp transition-opacity ${found[i] ? "opacity-0" : ""}`}
          style={{ left: `${key.x * 100}%`, top: `${key.y * 100}%` }}
        >
          <KeyIcon />
        </span>
      ))}
      <div className="light" style={{ "--depth": 0.93 }}>
        <i className="light-beam" />
        <i className="light-dark" />
      </div>
      <p className="absolute right-5 bottom-6 left-5 text-center text-bone/90 sm:right-10 sm:left-10" aria-live="polite">
        <span className="mb-3 flex justify-center gap-3" aria-label={`${t.hallway.keys}: ${count} / 3`} role="img">
          {[0, 1, 2].map((i) => (
            <KeyIcon key={i} className={`h-10 ${i < count ? "text-lamp" : "text-bone/30"}`} />
          ))}
        </span>
        <span aria-hidden={count > 0}>{t.hallway.help}</span>
      </p>
    </div>
  );
}

export default function Hallway() {
  const { t } = useText();
  const words = t.hallway;
  const section = useRef(null);
  const [state, setState] = useState("ready"); // ready | play | caught | won

  const start = () => {
    // The hallway fills the whole window, also behind the header
    scrollTo({ top: section.current.getBoundingClientRect().top + scrollY });
    setState("play");
  };
  const over = state === "caught" || state === "won";

  return (
    <section ref={section} className="relative flex h-svh min-h-130 items-end overflow-hidden">
      <img src={hallway} srcSet={`${hallwaySmall} 800w, ${hallway} 1536w`} sizes="150vh" alt="" loading="lazy" className="cover" />
      {state === "play" && <Play onEnd={setState} />}
      {state === "ready" && (
        <>
          <Light depth={0.66} radius="clamp(15rem, 30vw, 34rem)" />
          <div className="absolute inset-0 bg-linear-to-t from-night via-night/10 via-45% to-night/70" />
          <div className="relative w-full px-5 pb-16 sm:px-10 sm:pb-20">
            <h2 className="heading max-w-4xl">{words.title}</h2>
            <p className="mt-5 max-w-xl text-lg sm:text-xl">{words.text}</p>
            <button type="button" className="button mt-7" onClick={start}>
              {words.start}
            </button>
          </div>
        </>
      )}
      {over && (
        <div className={`absolute inset-0 grid place-items-center overflow-hidden ${state === "caught" ? "bg-black" : "bg-night/85"}`}>
          {state === "caught" && (
            <>
              <img src={face} alt="" className="face" />
              <div className="absolute inset-0 bg-radial-[ellipse_50%_30%_at_50%_58%] from-night/85 to-transparent" />
            </>
          )}
          <div className="relative px-5 text-center" role="status">
            <h2 className={state === "caught" ? "scrawl" : "heading"}>{words[state]}</h2>
            <p className="mt-4 text-lg sm:text-xl">{words[`${state}Text`]}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <DownloadButton />
              <button type="button" className="button button-plain" onClick={start}>
                {words.again}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
