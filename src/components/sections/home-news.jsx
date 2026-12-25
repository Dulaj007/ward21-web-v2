// src/components/sections/home-news.jsx
import { Link } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import editor from "../../assets/img/gameplay/im29.png";
import letter from "../../assets/img/gameplay/im17.png";
import creature from "../../assets/img/gameplay/im12.png";

import english from "../../data/english/blog.json";
import sinhala from "../../data/sinhala/blog.json";

/* Photos on the wall: where they hang, and how far they are turned */
const PHOTOS = [
  { src: editor, className: "w-[78%] top-0 right-0", rotate: 4 },
  { src: letter, className: "w-[62%] top-[26%] left-0", rotate: -7 },
  { src: creature, className: "w-[70%] bottom-0 right-[4%]", rotate: -2 },
];

/**
 * HomeNews Component
 * ------------------
 * The latest update of the game: a few photos and a text with a link to all news.
 *
 * Props:
 *  - language: string ("english" | "sinhala") to select language-specific JSON content.
 */
const HomeNews = ({ language }) => {
  const [ref, show] = useInView({ threshold: 0.3, triggerOnce: true });
  const [item] = (language === "sinhala" ? sinhala : english).news;

  return (
    <section ref={ref} className="bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-20 md:py-30 grid md:grid-cols-2 gap-16 items-center">

        {/* ================= PHOTOS ================= */}
        <div className="relative aspect-[5/4] max-w-xl w-full mx-auto">
          {PHOTOS.map(({ src, className, rotate }, index) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`absolute aspect-video object-cover rounded border-y-3 border-x-7 border-white/70
                shadow-black/80 shadow-2xl transition-all duration-1000 ease-out ${className}
                ${show ? "opacity-100" : "opacity-0"}`}
              style={{
                transform: `rotate(${rotate}deg) translateY(${show ? 0 : 60}px)`,
                transitionDelay: `${index * 200}ms`,
              }}
            />
          ))}
        </div>

        {/* ================= TEXT ================= */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight text-balance theme-color">{item.title}</h2>
          <p className="font-semibold leading-loose">
            <span className="bg-white text-black text-sm md:text-lg p-1 tracking-wide box-decoration-clone">
              {item.description}
            </span>
          </p>
          <Link
            to={item.link}
            className="inline-flex items-center gap-2 font-semibold tracking-widest theme-color hover:drop-shadow-[0_0_12px_rgba(255,0,0,0.7)] transition"
          >
            [ <span className="w-3 h-3 rounded-full bg-[#d10000]" />
            <span className="text-sm text-white">{item.btn}</span> ]
          </Link>
        </div>

      </div>
    </section>
  );
};

export default HomeNews;
