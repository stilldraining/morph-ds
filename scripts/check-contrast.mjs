// Measures every semantic color pair in app/globals.css on every surface it can sit
// on, for the neutral surfaces and the violet tint. Translucent fills are composited
// over each surface first. Fails below the threshold noted beside each group.
import { readTokens } from "./lib/css.mjs";
import { oklabL, over, ratio, resolver } from "./lib/contrast.mjs";

const { root: base, tint } = readTokens();

const failures = [];
const summary = [];

for (const [themeName, overrides] of [["neutral", {}], ["violet-tint", tint]]) {
  const get = resolver(base, overrides);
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
  // Code is a lozenge on a lift-hover fill; its brand and secondary tones (types and defaults in an API table) must read.
  group("Code lozenge tones on lift-hover, recess and surfaces 0-3", 4.5, ["fg-brand", "fg-secondary"].map((t) => [t, "lift-hover", lower]));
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
  group("line-strong-hover on recess and surfaces 0-3 (input edge under the pointer)", 3, [["line-strong-hover", null, lower]]);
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
