/**
 * Compares this computer with the requirements of the game, as far as a browser may know it.
 * Nothing is sent anywhere.
 */

/** "ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 (0x1F82) Direct3D11 ...)" -> "NVIDIA GeForce GTX 1650" */
export function cleanName(renderer = "") {
  const inner = /^ANGLE \((.*)\)$/.exec(renderer)?.[1] ?? renderer;
  const parts = inner.split(", ");
  const name = parts.length > 1 ? parts[1] : parts[0];
  return name
    .replace(/\s*\(0x[0-9a-f]+\).*$/i, "")
    .replace(/\s*(Direct3D|OpenGL|Vulkan|vs_|Metal|\/PCIe|\/SSE).*$/i, "")
    .replace(/\((R|TM)\)/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * The game needs about a GeForce GTX 470 and runs best with a GTX 780.
 * @returns {"good" | "enough" | "weak" | "unknown"}
 */
export function judgeGraphics(name) {
  if (/swiftshader|basic render|llvmpipe|software/i.test(name)) return "unknown";
  if (/\bRTX\b|Quadro RTX|Intel.*\bArc\b.*[AB]\d{3}/i.test(name)) return "good";
  const gtx = Number(/\bGTX\s?(\d{3,4})/i.exec(name)?.[1]);
  if (gtx) {
    const generation = Math.floor(gtx / 100);
    const model = gtx % 100;
    if (gtx >= 1000) return model >= 60 || generation === 16 ? "good" : "enough";
    if (gtx === 780 || (generation === 9 && model >= 70)) return "good";
    return gtx >= 470 && model >= 50 ? "enough" : "weak";
  }
  const rx = Number(/\bRX\s?(\d{3,4})/i.exec(name)?.[1]);
  if (rx) return rx >= 1000 || rx % 100 >= 70 ? "good" : "enough";
  if (/\bIntel\b|Radeon.*Graphics|Vega \d\b|\bMX\d{3}|\bGT\s?\d{3}/i.test(name)) return "weak";
  return "unknown";
}

function readGraphics() {
  const gl = document.createElement("canvas").getContext("webgl");
  if (!gl) return "";
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return cleanName(name);
}

export function readPc() {
  const graphics = readGraphics();
  return {
    windows: /Windows NT/.test(navigator.userAgent),
    graphics,
    graphicsResult: judgeGraphics(graphics),
    // Browsers round this value and do not report more than a certain amount, so it means "at least"
    memory: navigator.deviceMemory ?? null,
  };
}

/** One answer for the whole computer: "good" | "enough" | "weak" | "unknown" | "other" */
export function judgePc({ windows, graphicsResult, memory }) {
  if (!windows) return "other";
  if (graphicsResult === "weak" || (memory && memory < 4)) return "weak";
  if (graphicsResult === "unknown") return "unknown";
  return graphicsResult === "good" && (!memory || memory >= 8) ? "good" : "enough";
}
