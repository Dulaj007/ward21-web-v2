import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { texts } from "./data";
import { readPath, toPath } from "./lib/site";

export { languages, pages, toPath } from "./lib/site";

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

/** The HTML of a page and what belongs into its head. `site` is the address of the site, if it is known. */
export function render(url, site) {
  const { lang, path } = readPath(url);
  const text = texts[lang];
  const found = path === "/" || path in text.pageTitles;
  const name = found ? text.pageTitles[path] : text.pageTitles[404];
  const title = name ? `${name} | WARD 21` : text.title;

  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(text.description)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(text.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="WARD 21" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    !found && `<meta name="robots" content="noindex" />`,
    ...(site && found
      ? [
          `<link rel="canonical" href="${site}${toPath(lang, path)}" />`,
          `<link rel="alternate" hreflang="en" href="${site}${toPath("en", path)}" />`,
          `<link rel="alternate" hreflang="si" href="${site}${toPath("si", path)}" />`,
          `<meta property="og:url" content="${site}${toPath(lang, path)}" />`,
          `<meta property="og:image" content="${site}/preview.jpg" />`,
          `<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />`,
        ]
      : []),
  ];

  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { lang, head: head.filter(Boolean).join("\n    "), html };
}
