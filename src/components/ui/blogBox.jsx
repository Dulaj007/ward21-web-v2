// src/components/ui/blogBox.jsx
import { useInView } from "react-intersection-observer";
import TrailerButton from "./TrailerButton"; // Reusable button component for trailer actions

/**
 * HeroMedia Component
 * -------------------
 * A wide video that grows when it is scrolled into view, with a title, a text and a button.
 * The text stands in the lower left corner, and on phones below the video, so the picture stays free.
 *
 * Props:
 * - mediaSrc: string — path to the video, only loaded when the section comes close
 * - title: string — title of the section
 * - description: string — highlighted text
 * - btnName: string — primary button text
 * - btnNameSecond: string — text of the button on hover
 * - trailerLink: string — link to the trailer
 */
const HeroMedia = ({ mediaSrc, title, description, btnName, btnNameSecond, trailerLink }) => {
  const [closeRef, close] = useInView({ rootMargin: "600px", triggerOnce: true });
  const [mediaRef, active] = useInView({ threshold: 0.5 });

  return (
    <div ref={closeRef} className="w-full py-10 md:py-0 md:h-[90vh] bg-black flex items-center justify-center">
      <div
        ref={mediaRef}
        className={`relative transition-all duration-700 ease-out ${active ? "w-[90%]" : "w-[90%] md:w-[60%]"}`}
      >
        {/* ================= VIDEO ================= */}
        <div className="relative w-full aspect-square sm:aspect-video md:aspect-auto md:h-[76vh] overflow-hidden rounded-xl bg-white/5">
          <video
            src={close ? mediaSrc : undefined}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent pointer-events-none" />
        </div>

        {/* ================= TITLE, TEXT, BUTTON ================= */}
        <div className="relative space-y-4 -mt-8 md:mt-0 md:absolute md:bottom-10 md:left-10 md:max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold theme-color">{title}</h2>
          <p className="font-semibold leading-loose">
            <span className="bg-white text-black text-sm md:text-base p-1 tracking-widest box-decoration-clone">
              {description}
            </span>
          </p>
          <TrailerButton btnName={btnName} btnNameSecond={btnNameSecond} trailerLink={trailerLink} />
        </div>
      </div>
    </div>
  );
};

export default HeroMedia;
