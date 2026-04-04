import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import Dialog from "../components/Dialog";
import Light from "../components/Light";
import { photo } from "../lib/photos";
import { useText } from "../lib/useText";

/** The photos on the wall in reading order. `big` ones take the space of four. */
const photos = [
  { name: "infected", big: true },
  { name: "telephone" },
  { name: "note" },
  { name: "corridor" },
  { name: "mortuary" },
  { name: "stairs" },
  { name: "died" },
  { name: "crawler", big: true, right: true },
  { name: "employee" },
  { name: "lockers" },
  { name: "the-end" },
  { name: "toilet" },
];

function Viewer({ index, onChange }) {
  const { t } = useText();
  const open = index !== null;
  const { name } = photos[index ?? 0];
  const { large } = photo(name);
  const text = t.inside.signs[name] ?? t.inside.rooms[name];

  useEffect(() => {
    if (!open) return;
    const move = (event) => {
      if (event.key === "ArrowRight") onChange((i) => (i + 1) % photos.length);
      if (event.key === "ArrowLeft") onChange((i) => (i + photos.length - 1) % photos.length);
    };
    addEventListener("keydown", move);
    return () => removeEventListener("keydown", move);
  }, [open, onChange]);

  return (
    <Dialog open={open} onClose={() => onChange(null)} label={t.inside.title} className="viewer">
      <img key={name} src={large} alt="" className="max-h-[78dvh] w-full object-contain" />
      <div className="flex items-center gap-4 p-4">
        <p className="mr-auto text-lg" aria-live="polite">
          {text}
        </p>
        <button type="button" className="icon-button" aria-label={t.inside.previous} onClick={() => onChange((index + photos.length - 1) % photos.length)}>
          <FaArrowLeft aria-hidden="true" />
        </button>
        <button type="button" className="icon-button" aria-label={t.inside.next} onClick={() => onChange((index + 1) % photos.length)}>
          <FaArrowRight aria-hidden="true" />
        </button>
      </div>
    </Dialog>
  );
}

export default function Inside() {
  const { t } = useText();
  const [index, setIndex] = useState(null);
  return (
    <section id="inside" className="plaster relative px-5 py-24 sm:px-10 sm:py-32">
      <Light depth={0.72} radius="clamp(17rem, 34vw, 38rem)" />
      <div className="relative z-2 mx-auto grid max-w-7xl gap-6 lg:grid-cols-[4fr_5fr] lg:items-end lg:gap-16">
        <h2 className="heading">{t.inside.title}</h2>
        <p className="text-lg text-shadow-lg text-shadow-night sm:text-xl">{t.inside.text}</p>
      </div>
      <ul className="mx-auto mt-14 grid max-w-7xl grid-flow-dense grid-cols-2 gap-3 sm:mt-20 sm:gap-6 lg:grid-cols-6">
        {photos.map(({ name, big, right }, i) => {
          const { small, large } = photo(name);
          const sign = t.inside.signs[name];
          return (
            <li key={name} className={big ? `col-span-2 lg:col-span-4 lg:row-span-2 ${right ? "lg:col-start-3" : ""}` : "lg:col-span-2"}>
              <button
                type="button"
                className={`print ${i % 3 === 1 ? "rotate-[.7deg]" : i % 3 === 2 ? "-rotate-[.6deg]" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`${t.inside.open}: ${sign ?? t.inside.rooms[name]}`}
              >
                <img
                  src={small}
                  srcSet={`${small} 640w, ${large} 1440w`}
                  sizes={big ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
                  alt=""
                  loading="lazy"
                  className="min-h-0 w-full flex-1 object-cover"
                />
                {sign && <span className={big ? "text-lg sm:text-2xl" : "text-sm sm:text-lg"}>{sign}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {/* The photos stay readable outside of the light */}
      <Light depth={0.38} radius="clamp(17rem, 34vw, 38rem)" />
      <Viewer index={index} onChange={setIndex} />
    </section>
  );
}
