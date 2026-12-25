import { describe, expect, it } from "vitest";
import { texts } from "../src/data";
import { pages } from "../src/lib/site";

/** "gate.title", "news.entries.0.text", ... */
const keys = (value, path = "") =>
  value && typeof value === "object" ? Object.entries(value).flatMap(([key, inner]) => keys(inner, `${path}.${key}`)) : [path];

describe("texts", () => {
  it("has every text in both languages", () => {
    const skip = (key) => !key.startsWith(".credits.thanks");
    expect(keys(texts.si).filter(skip)).toEqual(keys(texts.en).filter(skip));
  });

  it("has no empty text", () => {
    for (const lang of Object.values(texts)) expect(JSON.stringify(lang)).not.toMatch(/""|undefined/);
  });

  it("has a title for every page", () => {
    for (const lang of Object.values(texts))
      for (const page of pages) if (page !== "/") expect(lang.pageTitles[page]).toBeTruthy();
  });
});
