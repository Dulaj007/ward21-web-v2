import { describe, expect, it } from "vitest";
import { checkAge } from "../src/lib/age";
import { pages, readPath, toPath } from "../src/lib/site";

describe("age check", () => {
  const today = new Date(2026, 2, 12);

  it("counts the day, not only the year", () => {
    expect(checkAge(12, 3, 2008, today)).toBe("adult");
    expect(checkAge("13", "03", "2008", today)).toBe("young");
    expect(checkAge(1, 12, 2008, today)).toBe("young");
  });

  it("knows which dates do not exist", () => {
    for (const date of [[31, 2, 2000], [1, 13, 2000], ["", "", ""], [1, 1, 99], [1, 1, 2030]])
      expect(checkAge(...date, today)).toBe("invalid");
    expect(checkAge(29, 2, 2004, today)).toBe("adult");
  });
});

describe("languages", () => {
  it("translates every address there and back", () => {
    for (const path of pages) for (const lang of ["en", "si"]) expect(readPath(toPath(lang, path))).toEqual({ lang, path });
    expect(readPath("/si/news/")).toEqual({ lang: "si", path: "/news" });
    expect(readPath("/simple")).toEqual({ lang: "en", path: "/simple" });
  });
});
