import { describe, expect, it } from "vitest";
import { checkAge } from "../src/lib/age";
import { address, toComments } from "../src/lib/db";
import { HIM, newGame, step } from "../src/lib/hallway";
import { cleanName, judgeGraphics, judgePc } from "../src/lib/pc";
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

describe("can this computer run it", () => {
  it("reads the name of the graphics card", () => {
    expect(cleanName("ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F82) Direct3D11 vs_5_0 ps_5_0, D3D11)")).toBe("NVIDIA GeForce GTX 1650");
    expect(cleanName("ANGLE (Intel, Intel(R) UHD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11)")).toBe("Intel UHD Graphics 620");
    expect(cleanName("NVIDIA GeForce RTX 3060/PCIe/SSE2")).toBe("NVIDIA GeForce RTX 3060");
    expect(cleanName(undefined)).toBe("");
  });

  it("knows which cards are fast enough", () => {
    const results = {
      good: ["NVIDIA GeForce RTX 3060", "NVIDIA GeForce GTX 1060", "NVIDIA GeForce GTX 1650", "NVIDIA GeForce GTX 780", "AMD Radeon RX 580", "AMD Radeon RX 6600", "Intel Arc A750 Graphics"],
      enough: ["NVIDIA GeForce GTX 470", "NVIDIA GeForce GTX 1050 Ti", "NVIDIA GeForce GTX 960", "AMD Radeon RX 560"],
      weak: ["Intel UHD Graphics 620", "NVIDIA GeForce GT 710", "NVIDIA GeForce GTX 260", "AMD Radeon Vega 8 Graphics", "NVIDIA GeForce MX150"],
      unknown: ["Google SwiftShader", "", "Mali-G78"],
    };
    for (const [result, names] of Object.entries(results))
      for (const name of names) expect([name, judgeGraphics(name)]).toEqual([name, result]);
  });

  it("gives one answer", () => {
    const pc = { windows: true, graphicsResult: "good", memory: 8 };
    expect(judgePc(pc)).toBe("good");
    expect(judgePc({ ...pc, memory: null })).toBe("good");
    expect(judgePc({ ...pc, memory: 4 })).toBe("enough");
    expect(judgePc({ ...pc, memory: 2 })).toBe("weak");
    expect(judgePc({ ...pc, windows: false })).toBe("other");
    expect(judgePc({ ...pc, graphicsResult: "unknown" })).toBe("unknown");
  });
});

describe("database", () => {
  it("builds addresses, also for the local emulator", () => {
    expect(address("comments", { limitToLast: 5 }, "https://game.firebaseio.com/")).toBe("https://game.firebaseio.com/comments.json?limitToLast=5");
    expect(address("bugReports", {}, "http://127.0.0.1:9000/?ns=demo")).toBe("http://127.0.0.1:9000/bugReports.json?ns=demo");
  });

  it("shows the newest comments first and never an email address", () => {
    const comments = toComments({
      a: { name: "First", content: "Scary", email: "first@example.com", timestamp: 1 },
      b: { name: " ", content: "No name" },
      c: { name: "Second", content: " Good " },
      d: { content: 5, name: "Wrong" },
    });
    expect(comments).toEqual([{ id: "c", name: "Second", content: "Good" }, { id: "a", name: "First", content: "Scary" }]);
    expect(toComments(null)).toEqual([]);
  });
});

describe("languages", () => {
  it("translates every address there and back", () => {
    for (const path of pages) for (const lang of ["en", "si"]) expect(readPath(toPath(lang, path))).toEqual({ lang, path });
    expect(readPath("/si/news/")).toEqual({ lang: "si", path: "/news" });
    expect(readPath("/simple")).toEqual({ lang: "en", path: "/simple" });
  });
});
