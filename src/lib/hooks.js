import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** True while the element is on the screen. `margin` starts earlier, for example "400px". */
export function useOnScreen(ref, margin = "0px") {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    // A slow browser reports several changes at once, the last one is the current state
    const observer = new IntersectionObserver((entries) => setVisible(entries.at(-1).isIntersecting), { rootMargin: margin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, margin]);
  return visible;
}

const CALM = "(prefers-reduced-motion: reduce)";

/** True if the visitor asked for less motion. */
export function useCalm() {
  return useSyncExternalStore(
    (listener) => {
      const query = matchMedia(CALM);
      query.addEventListener("change", listener);
      return () => query.removeEventListener("change", listener);
    },
    () => matchMedia(CALM).matches,
    () => false,
  );
}

/** Loads a silent video shortly before it is visible, and pauses it when it is not. */
export function useSilentVideo() {
  const ref = useRef(null);
  const near = useOnScreen(ref, "300px");
  const calm = useCalm();
  useEffect(() => {
    const video = ref.current;
    video.muted = true;
    if (near && !calm) video.play().catch(() => {});
    else video.pause();
  }, [near, calm]);
  return ref;
}
