import { useEffect, useRef, useState } from "react";
import { FaPhone, FaPhoneSlash } from "react-icons/fa6";
import telephone from "../media/telephone.webp";
import { useOnScreen } from "../lib/hooks";
import { pickUp, ring } from "../lib/sound";
import { useText } from "../lib/useText";

const LINE_TIME = 3200;

export default function Story() {
  const { t } = useText();
  const { questions } = t.story;
  const picture = useRef(null);
  const visible = useOnScreen(picture);
  const [line, setLine] = useState(null); // null: not answered, otherwise the number of the question

  const answered = line !== null;
  const ringing = visible && !answered;

  useEffect(() => {
    if (!ringing) return;
    ring();
    const timer = setInterval(ring, 4000);
    return () => clearInterval(timer);
  }, [ringing]);

  useEffect(() => {
    if (!answered || line >= questions.length - 1) return;
    const timer = setTimeout(() => setLine(line + 1), LINE_TIME);
    return () => clearTimeout(timer);
  }, [answered, line, questions.length]);

  function toggle() {
    if (!answered) pickUp();
    setLine(answered ? null : 0);
  }

  return (
    <section id="story" className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-12 px-5 py-24 sm:px-10 sm:py-36 lg:grid-cols-[5fr_6fr]">
      <div>
        <div ref={picture} className={`relative ${ringing ? "ringing" : ""}`}>
          <img src={telephone} width="900" height="907" alt="" loading="lazy" className="w-full" />
          {/* Like the subtitles in the game */}
          <p aria-live="polite" className="absolute inset-x-0 bottom-[6%] px-4 text-center font-note text-xl text-balance text-bone sm:text-2xl">
            {answered && (
              <span key={line} className="subtitle">
                {questions[line]}
              </span>
            )}
          </p>
        </div>
        <div className="mt-2 text-center">
          <button type="button" onClick={toggle} className="button button-plain">
            {answered ? <FaPhoneSlash aria-hidden="true" /> : <FaPhone aria-hidden="true" />}
            {answered ? t.story.hangUp : t.story.answer}
          </button>
        </div>
      </div>
      <div>
        <h2 className="heading">{t.story.title}</h2>
        <div className="paper mt-9 grid gap-5 px-7 py-10 text-lg sm:px-12 sm:py-14 lg:-ml-8">
          {t.story.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
