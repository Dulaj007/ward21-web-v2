import { useState, useEffect } from "react";

/**
 * useTypewriter Hook
 * ------------------
 * Simulates a typewriter effect by progressively revealing words of a given text.
 *
 * Parameters:
 *  - text: string to display with typewriter animation (default: "").
 *  - delay: number, delay in milliseconds between typing each word (default: 60).
 *  - trigger: boolean, when true starts the typewriter animation (default: true).
 *
 * Returns:
 *  - typedText: string containing the progressively typed text.
 *
 * Usage:
 *  const typed = useTypewriter("Hello world", 100, showText);
 */
const useTypewriter = (text = "", delay = 60, trigger = true) => {
  // The text is kept with the count, so a new language starts from the beginning
  const [typed, setTyped] = useState({ text: "", words: 0 });

  useEffect(() => {
    if (!trigger) return; // Do nothing if animation is not triggered

    const total = text.split(" ").length;
    let words = 0;

    const interval = setInterval(() => {
      words++;
      setTyped({ text, words });
      if (words >= total) clearInterval(interval);
    }, delay);

    // Cleanup interval on unmount or dependency change
    return () => clearInterval(interval);
  }, [trigger, text, delay]);

  return typed.text === text ? text.split(" ").slice(0, typed.words).join(" ") : "";
};

export default useTypewriter;
