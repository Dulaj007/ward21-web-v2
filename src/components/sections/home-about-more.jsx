import { useRef } from "react";
import { useInView } from "react-intersection-observer";
import Location from "../../assets/img/gameplay/im4.png";
import Gameplay from "../../assets/img/gameplay/im5.png";

import useTypewriter from "../hooks/useTypewriter";
import useParallax from "../hooks/useParallax";

import english from "../../data/english/about.json";
import sinhala from "../../data/sinhala/about.json";

/* Text that is typed word by word. The rest is already there but invisible,
   so the page below does not move while it is typed. */
const TypedText = ({ text, show, className = "" }) => {
  const typed = useTypewriter(text, 60, show);
  return (
    <p className={`text-lg leading-relaxed text-white/80 [word-spacing:0.3em] ${className}`}>
      {typed}
      <span className="opacity-0">{text.slice(typed.length)}</span>
    </p>
  );
};

/* Picture that slides in and moves a little while scrolling */
const Picture = ({ imageRef, src, alt, show }) => (
  <div className="relative h-[50vh] overflow-hidden">
    <img
      ref={imageRef}
      src={src}
      alt={alt}
      className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out scale-105
        ${show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-20"}
      `}
    />
  </div>
);

/**
 * AdditionalInfo Component
 * ------------------------
 * Gameplay and location, each with a picture and a text.
 * Every half appears and starts typing when it is scrolled into view.
 *
 * Props:
 *  - language: string ("english" | "sinhala") to select language-specific JSON content.
 */
const AdditionalInfo = ({ language }) => {
  const imageRef = useRef(null);   // Gameplay picture, for parallax
  const imageRef2 = useRef(null);  // Location picture, for parallax

  const [gameplayRef, showGameplay] = useInView({ threshold: 0.3, triggerOnce: true });
  const [locationRef, showLocation] = useInView({ threshold: 0.3, triggerOnce: true });

  /* 🌍 Language Data */
  const data = language === "sinhala" ? sinhala : english;
  const info = data.additionalInfo;

  /* 🌀 Parallax effect on images */
  useParallax([imageRef, imageRef2]);

  const title = "text-4xl md:text-5xl font-bold theme-color mb-6 transition-all duration-700";
  const reveal = (show) => (show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6");

  return (
    <section className="w-full py-30 px-6 md:px-16 bg-black text-white overflow-hidden">
      <div className="max-w-8xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* -------------------- GAMEPLAY IMAGE + TEXT -------------------- */}
        <div ref={gameplayRef} className="space-y-10">
          <Picture imageRef={imageRef} src={Gameplay} alt="Ward 21 Gameplay" show={showGameplay} />
          <div>
            <h2 className={`${title} text-right ${reveal(showGameplay)}`}>{info.gameplay.title}</h2>
            <TypedText text={info.gameplay.text} show={showGameplay} className="text-right" />
          </div>
        </div>

        {/* -------------------- LOCATION IMAGE + TEXT -------------------- */}
        <div ref={locationRef} className="space-y-10">
          <div>
            <h2 className={`${title} ${reveal(showLocation)}`}>{info.location.title}</h2>
            <TypedText text={info.location.text} show={showLocation} />
          </div>
          <Picture imageRef={imageRef2} src={Location} alt="Ward 21 Location" show={showLocation} />
        </div>

      </div>
    </section>
  );
};

export default AdditionalInfo;
