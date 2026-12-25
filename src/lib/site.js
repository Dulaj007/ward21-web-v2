/** The languages of the site. English has no prefix, Sinhala pages start with /si. */
export const languages = { en: "English", si: "සිංහල" };

export const links = {
  discord: "https://discord.gg/GddycnXKb3",
  instagram: "https://www.instagram.com/itsdulaj/",
  github: "https://github.com/Dulaj007",
  linkedin: "https://www.linkedin.com/in/yasitha-dulaj/",
  trailer: "https://www.youtube.com/watch?v=PxYdlaEH0Ac",
  trailerPlayer: "https://www.youtube-nocookie.com/embed/PxYdlaEH0Ac?autoplay=1&rel=0",
};

/** Facts about the game that appear in several places. */
export const game = { version: "0.04", released: "2025-02-11", updated: "2025-06-11", size: "2 GB" };

export const pages = ["/", "/news", "/credits", "/report_bugs", "/dmca", "/terms"];

/** "/si/news" -> { lang: "si", path: "/news" } */
export function readPath(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const match = /^\/si(\/.*)?$/.exec(clean);
  return match ? { lang: "si", path: match[1] ?? "/" } : { lang: "en", path: clean };
}

/** ("si", "/news") -> "/si/news" */
export function toPath(lang, path) {
  if (lang === "en") return path;
  return path === "/" ? "/si" : `/si${path}`;
}
