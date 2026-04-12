/**
 * Runs after the build. Writes the finished HTML of every page, so that visitors see something
 * before any script is loaded, and search engines and link previews can read the pages.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { languages, pages, render, toPath } from "../.server/server.js";

// On Vercel the address is known. Set SITE_URL to use another one
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (process.env.SITE_URL ?? (host ? `https://${host}` : "")).replace(/\/$/, "");

const template = await readFile("dist/index.html", "utf8");
const write = async (file, content) => {
  await mkdir(dirname(`dist/${file}`), { recursive: true });
  await writeFile(`dist/${file}`, content);
};

const save = (url, file) => {
  const { lang, head, html } = render(url, site);
  return write(
    file,
    template
      .replace('<html lang="en">', `<html lang="${lang}">`)
      .replace("<!--head-->", () => head)
      .replace("<!--app-->", () => html),
  );
};

const addresses = Object.keys(languages).flatMap((lang) => pages.map((path) => toPath(lang, path)));
for (const url of addresses) await save(url, url === "/" ? "index.html" : `${url.slice(1)}.html`);
await save("/404", "404.html");

await write("robots.txt", `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`);
if (site) {
  const rows = addresses.map((url) => `  <url><loc>${site}${url}</loc></url>`).join("\n");
  await write(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`,
  );
}
await rm(".server", { recursive: true });
console.log(`${addresses.length + 1} pages written${site ? ` for ${site}` : ""}`);
