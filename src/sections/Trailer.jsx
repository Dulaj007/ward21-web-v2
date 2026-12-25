import { useState } from "react";
import { FaPlay } from "react-icons/fa6";
import gameplay from "../media/gameplay.mp4";
import { useSilentVideo } from "../lib/hooks";
import { photo } from "../lib/photos";
import { links } from "../lib/site";
import { useText } from "../lib/useText";

function Preview({ onPlay }) {
  const { t } = useText();
  const video = useSilentVideo();
  return (
    <button type="button" onClick={onPlay} className="group absolute inset-0 size-full cursor-pointer">
      <video ref={video} src={gameplay} loop muted playsInline preload="none" className="cover opacity-80" aria-hidden="true" />
      <span className="scanlines absolute inset-0" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="button pointer-events-none group-hover:bg-lamp group-hover:text-ink">
          <FaPlay aria-hidden="true" className="text-base" />
          {t.trailer.play}
        </span>
      </span>
    </button>
  );
}

/** The trailer runs on the old television from the game. */
export default function Trailer() {
  const { t } = useText();
  const [playing, setPlaying] = useState(false);
  const { small, large } = photo("tv");
  return (
    <section id="trailer" className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-x-16 gap-y-5 px-5 sm:px-10">
        <h2 className="heading">{t.trailer.title}</h2>
        <p className="max-w-lg text-lg sm:text-xl">{t.trailer.text}</p>
      </div>
      <div className="tv">
        <img src={large} srcSet={`${small} 640w, ${large} 1440w`} sizes="(min-width: 1400px) 1400px, 150vw" alt="" loading="lazy" className="size-full" />
        <div className="tv-screen">
          {playing ? (
            <iframe
              src={links.trailerPlayer}
              title={t.trailer.title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          ) : (
            <Preview onPlay={() => setPlaying(true)} />
          )}
        </div>
      </div>
      <p className="mx-auto max-w-7xl px-5 text-center text-bone/75 sm:px-10">
        {t.trailer.note}{" "}
        <a href={links.trailer} target="_blank" rel="noreferrer" className="link">
          {t.trailer.youtube}
        </a>
      </p>
    </section>
  );
}
