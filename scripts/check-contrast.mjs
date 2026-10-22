// Measures every semantic color pair in app/globals.css on every surface it can sit
// on, for the neutral surfaces and the violet tint. Translucent fills are composited
// over each surface first. Fails below the threshold noted beside each group.
import { readTokens } from "./lib/css.mjs";

const { root: base, tint } = readTokens();

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const oklabL = ([r, g, b]) => {
  const [R, G, B] = [r, g, b].map(lin);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return (0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s) * 100;
};
const over = ({ rgb, alpha }, under) => rgb.map((c, i) => c * alpha + under[i] * (1 - alpha));

/** Resolves a token to { rgb, alpha }: a hex, a var() alias, or color-mix(in srgb, X N%, transparent). */
function resolver(overrides) {
  const vars = { ...base, ...overrides };
  const resolve = (name, depth = 0) => {
    if (depth > 12) throw new Error(`--${name}: alias chain too deep`);
    const value = vars[`--${name}`];
    if (value === undefined) throw new Error(`--${name} is not defined`);
    const alias = /^var\(--([\w-]+)\)$/.exec(value);
    if (alias) return resolve(alias[1], depth + 1);
    const mix = /^color-mix\(in srgb, var\(--([\w-]+)\) ([\d.]+)%, transparent\)$/.exec(value);
    if (mix) {
      const inner = resolve(mix[1], depth + 1);
      return { rgb: inner.rgb, alpha: inner.alpha * (parseFloat(mix[2]) / 100) };
    }
    if (/^#[0-9a-f]{6}$/i.test(value)) return { rgb: hexToRgb(value), alpha: 1 };
    throw new Error(`--${name} does not resolve to a color (got "${value}")`);
  };
  return resolve;
}

const failures = [];
const summary = [];

for (const [themeName, overrides] of [["neutral", {}], ["violet-tint", tint]]) {
  const get = resolver(overrides);
  const surfaces = [0, 1, 2, 3, 4].map((n) => get(`surface-${n}`).rgb);
  // "r" is the recess, one step below the canvas: quietened content sits on it.
  const recess = get("surface-recess").rgb;
  const on = (levels) => levels.map((n) => [n, n === "r" ? recess : surfaces[n]]);

  /** fg on each background; a background may be translucent, so composite per surface. */
  const group = (label, min, pairs) => {
    let worst = Infinity;
    for (const [fg, bg, levels] of pairs) {
      for (const [n, surface] of on(levels)) {
        const backdrop = bg ? over(get(bg), surface) : surface;
        const r = ratio(over(get(fg), backdrop), backdrop);
        worst = Math.min(worst, r);
        if (r < min) failures.push(`${themeName}: ${fg} on ${bg ?? "surface"} over level ${n} is ${r.toFixed(2)}:1, needs ${min}:1`);
      }
    }
    summary.push({ themeName, label, min, worst });
  };
  const all = ["r", 0, 1, 2, 3, 4];
  const lower = ["r", 0, 1, 2, 3];
  const intents = ["brand", "positive", "warning", "danger"];

  group("fg-default on recess and surfaces 0-4 (AAA)", 7, [["fg-default", null, all]]);
  group("fg-secondary on recess and surfaces 0-4", 4.5, [["fg-secondary", null, all]]);
  group("fg-tertiary on recess and surfaces 0-3", 4.5, [["fg-tertiary", null, lower]]);
  group("fg-tertiary on surface 4 (large text only)", 3, [["fg-tertiary", null, [4]]]);
  group("fg-disabled on recess and surfaces 0-4 (perceivable)", 3, [["fg-disabled", null, all]]);
  group("intent text on recess and surfaces 0-3", 4.5, intents.map((i) => [`fg-${i}`, null, lower]));
  // Toasts sit on surface 4 and say their kind with an intent-coloured icon: a graphic, so 3:1.
  group("intent icons on surface 4 (toasts)", 3, intents.map((i) => [`fg-${i}`, null, [4]]));
  // Code blocks are a lift card; every syntax colour must read on one over recess and surfaces 0-3.
  group("syntax colours on a code block (lift) over recess and surfaces 0-3", 4.5, ["fg", "keyword", "string", "function", "constant", "comment", "punctuation", "parameter"].map((t) => [`code-${t}`, "lift", lower]));
  group("fg-default on lift fills, all states, every surface (AAA)", 7, ["", "-hover", "-pressed"].map((s) => ["fg-default", `lift${s}`, all]));
  group("fg-secondary on lift fills, all states, every surface", 4.5, ["", "-hover", "-pressed"].map((s) => ["fg-secondary", `lift${s}`, all]));
  group("on-text on solid fills, all states", 4.5, intents.flatMap((i) =>
    ["", "-hover", "-pressed"].map((s) => [`fg-on-${i}`, `${i}${s}`, [0]])
  ));
  group("on-subtle text on subtle fills, all states, every surface", 4.5, intents.flatMap((i) =>
    ["", "-hover", "-pressed"].map((s) => [`fg-on-${i}-subtle`, `${i}-subtle${s}`, all])
  ));
  group("fg-disabled on the disabled fill", 3, [["fg-disabled", "disabled", [0]]]);
  group("line-strong on recess and surfaces 0-3 (input edge)", 3, [["line-strong", null, lower]]);
  group("line-focus on recess and surfaces 0-4 (focus ring)", 3, [["line-focus", null, all]]);
  group("intent lines on recess and surfaces 0-3", 3, intents.map((i) => [`line-${i}`, null, lower]));

  // Depth only reads if every step is visible, the recess included; pure black is never a surface.
  const ladder = [recess, ...surfaces];
  const steps = ladder.slice(1).map((s, i) => oklabL(s) - oklabL(ladder[i]));
  const names = ["recess", "surface 0", "surface 1", "surface 2", "surface 3", "surface 4"];
  steps.forEach((s, i) => {
    if (s < 2) failures.push(`${themeName}: ${names[i + 1]} is only ${s.toFixed(1)} OKLab points lighter than ${names[i]}, needs 2`);
  });
  summary.push({ themeName, label: "lightness step between surfaces, recess included (OKLab)", min: 2, worst: Math.min(...steps) });
  ladder.forEach((s, n) => {
    if (s.every((c) => c === 0)) failures.push(`${themeName}: ${names[n]} is pure black`);
  });
}

const width = Math.max(...summary.map((s) => s.label.length));
for (const s of summary) {
  console.log(`${s.worst >= s.min ? "ok  " : "FAIL"} ${s.themeName.padEnd(9)} ${s.label.padEnd(width)}  worst ${s.worst.toFixed(2)}  (min ${s.min})`);
}
if (failures.length) {
  console.error(`\n${failures.length} contrast problem${failures.length === 1 ? "" : "s"}:\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log("\nEvery pair meets its threshold on every surface.");
