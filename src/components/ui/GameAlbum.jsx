import { useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

/* ============================================================
   🔧 MANUAL IMAGE POSITIONS
   ============================================================
   Position of a photo by its distance to the current one:
   -1 is the photo before, 0 the one in the middle, 1 the next.
   The outer two are invisible, they only wait for their turn.
============================================================ */
const POSITIONS = {
  "-2": { x: -170, rotate: -7, scale: 0.8, opacity: 0, z: 1 },
  "-1": { x: -92, rotate: -4, scale: 0.9, opacity: 1, z: 3 },
  0: { x: 0, rotate: 0, scale: 1, opacity: 1, z: 5 },
  1: { x: 92, rotate: 4, scale: 0.9, opacity: 1, z: 3 },
  2: { x: 170, rotate: 7, scale: 0.8, opacity: 0, z: 1 },
};

/** So many pixels a finger has to move to turn to another photo. */
const SWIPE = 40;

/* ============================================================
   🧩 GameAlbum Component
   ============================================================
   All photos of the game, one after the other:
   - Smooth transitions between manual positions
   - Buttons, arrow keys and swiping
   - After the last photo it starts again
============================================================ */
const GameAlbum = ({ images }) => {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(0);

  const turn = (step) => setCurrent((prev) => (prev + step + images.length) % images.length);

  const button =
    "px-5 py-2 rounded-full bg-white/20 text-white hover:scale-110 duration-500 transition hover:drop-shadow-[0_0_8px_rgba(255,0,0,0.8)] cursor-pointer";

  return (
    <div
      role="group"
      aria-label="Photos from the game"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") turn(-1);
        if (e.key === "ArrowRight") turn(1);
      }}
      onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(moved) > SWIPE) turn(moved < 0 ? 1 : -1);
      }}
      className="relative z-10 py-20 md:py-28 overflow-hidden"
    >
      {/* ==================== PHOTOS ==================== */}
      <div className="relative w-[84%] md:w-[70%] max-w-6xl aspect-video mx-auto">
        {Object.keys(POSITIONS).map((offset) => {
          const index = (current + Number(offset) + images.length) % images.length;
          const { x, rotate, scale, opacity, z } = POSITIONS[offset];
          return (
            <img
              key={index}
              src={images[index]}
              alt={offset === "0" ? `Photo ${index + 1} of ${images.length} from the game` : ""}
              className="absolute inset-0 w-full h-full object-cover rounded pointer-events-none
                transition-all duration-700 ease-in-out
                border-y-3 border-x-7 border-white/70 shadow-black/80 shadow-2xl"
              style={{
                transform: `translateX(${x}%) rotate(${rotate}deg) scale(${scale})`,
                opacity,
                zIndex: z,
                filter: offset === "0" ? "none" : "brightness(0.5)",
              }}
            />
          );
        })}
      </div>

      {/* ==================== BUTTONS ==================== */}
      <div className="relative z-10 mt-8 md:mt-10 mx-auto w-fit flex items-center gap-4 px-6 py-2 md:py-3 bg-white/5 backdrop-blur-md rounded-full text-white">
        <button type="button" aria-label="Photo before" onClick={() => turn(-1)} className={button}>
          <FaArrowLeft size={20} />
        </button>
        <span aria-live="polite" className="w-20 text-center tracking-widest">
          <span className="theme-color">{current + 1}</span>
          <span className="text-white/60"> / {images.length}</span>
        </span>
        <button type="button" aria-label="Next photo" onClick={() => turn(1)} className={button}>
          <FaArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default GameAlbum;
