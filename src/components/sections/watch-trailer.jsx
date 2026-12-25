// src/components/sections/watch-trailer.jsx
import trailerVideo from "../../assets/vid/T1.mp4"; // Short loop from the trailer, without sound
import TrailerMedia from "../ui/blogBox";

import english from "../../data/english/blog.json"; // English language content
import sinhala from "../../data/sinhala/blog.json"; // Sinhala language content

/**
 * WatchTrailer Component
 * -----------------------
 * A loop from the gameplay trailer with a link to the full trailer on YouTube.
 *
 * Props:
 * - language: "english" or "sinhala" to determine which language content to display.
 */
const WatchTrailer = ({ language }) => {
  const trailer = (language === "sinhala" ? sinhala : english).Trailer;

  return (
    <TrailerMedia
      mediaSrc={trailerVideo}
      title={trailer.title}
      description={trailer.description}
      btnName={trailer.btnPrimary}
      btnNameSecond={trailer.btnSecondary}
      trailerLink={trailer.trailerLink}
    />
  );
};

export default WatchTrailer;
