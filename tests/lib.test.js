import { describe, expect, it } from "vitest";
import { pages, readPath, toPath } from "../src/lib/site";

describe("languages", () => {
  it("translates every address there and back", () => {
    for (const path of pages) for (const lang of ["en", "si"]) expect(readPath(toPath(lang, path))).toEqual({ lang, path });
    expect(readPath("/si/news/")).toEqual({ lang: "si", path: "/news" });
    expect(readPath("/simple")).toEqual({ lang: "en", path: "/simple" });
  });
});
