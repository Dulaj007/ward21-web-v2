import { describe, expect, it } from "vitest";
import { checkAge } from "../src/lib/age";
import { HIM, newGame, step } from "../src/lib/hallway";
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

describe("the hallway", () => {
  const play = (game, light, seconds) => {
    for (let time = 0; time < seconds; time += 0.05) game = step(game, light, 0.05, 1.6);
    return game;
  };

  it("keeps him away as long as the light is on him", () => {
    expect(play(newGame(), HIM, 60)).toMatchObject({ phase: "play", near: 0, seen: true });
  });

  it("ends if you forget him", () => {
    expect(play(newGame(), { x: 0.02, y: 0.02 }, 20).phase).toBe("caught");
  });

  it("pushes him back with the light", () => {
    const close = play(newGame(), { x: 0.02, y: 0.02 }, 4);
    expect(close.near).toBeGreaterThan(0.4);
    expect(play(close, HIM, 3).near).toBe(0);
  });

  it("needs a moment to pick up a key", () => {
    const [key] = newGame().keys;
    expect(play(newGame(), key, 0.3).keys[0].found).toBe(false);
    expect(play(newGame(), key, 0.7).keys[0].found).toBe(true);
  });

  it("can be won, also on a phone", () => {
    for (const aspect of [0.46, 1.6, 2.4]) {
      let game = newGame();
      for (const key of game.keys) {
        for (let time = 0; time < 1.4; time += 0.05) game = step(game, key, 0.05, aspect);
        for (let time = 0; time < 1.4; time += 0.05) game = step(game, HIM, 0.05, aspect);
      }
      expect(game.phase).toBe("won");
    }
  });

  it("does not go on after the end", () => {
    const over = play(newGame(), { x: 0, y: 0 }, 20);
    expect(step(over, HIM, 1, 1.6)).toBe(over);
  });
});

describe("languages", () => {
  it("translates every address there and back", () => {
    for (const path of pages) for (const lang of ["en", "si"]) expect(readPath(toPath(lang, path))).toEqual({ lang, path });
    expect(readPath("/si/news/")).toEqual({ lang: "si", path: "/news" });
    expect(readPath("/simple")).toEqual({ lang: "en", path: "/simple" });
  });
});
