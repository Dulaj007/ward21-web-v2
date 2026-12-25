import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { texts } from "../data";
import { readPath, toPath } from "./site";

/** The texts in the language of the current address, and a function for links in this language. */
export function useText() {
  const { pathname } = useLocation();
  return useMemo(() => {
    const { lang, path } = readPath(pathname);
    return { lang, path, t: texts[lang], to: (target) => toPath(lang, target) };
  }, [pathname]);
}
