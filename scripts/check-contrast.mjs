// Measures the WCAG contrast of the token pairs in app/globals.css, for the neutral
// surfaces and the blue tint, and fails below the thresholds noted next to each.
import { readTokens } from "./lib/css.mjs";

const { root: base, tint } = readTokens();

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (h) => {
  const [r, g, b] = hexToRgb(h).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const oklabL = (h) => {
  const [r, g, b] = hexToRgb(h).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return (0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s) * 100;
};

function themeVars(overrides) {
  const vars = { ...base, ...overrides };
  const resolve = (name) => {
    let value = vars[`--${name}`];
    for (let guard = 0; guard < 10 && value?.startsWith("var("); guard++) {
      value = vars[value.match(/^var\(--([\w-]+)\)$/)?.[1] ? `--${value.match(/^var\(--([\w-]+)\)$/)[1]}` : ""];
    }
    if (!/^#[0-9a-f]{6}$/i.test(value ?? "")) throw new Error(`--${name} does not resolve to a hex colour (got "${value}")`);
    return value;
  };
  return resolve;
}

const failures = [];
const summary = [];

for (const [themeName, overrides] of [["neutral", {}], ["blue-tint", tint]]) {
  const get = themeVars(overrides);
  const level = (n) => get(`surface-level-${n}`);
  const check = (label, fg, bg, min) => {
    const r = ratio(get(fg), get(bg));
    if (r < min) failures.push(`${themeName}: ${label} is ${r.toFixed(2)}:1, needs ${min}:1`);
    return r;
  };
  const worst = (label, min, rs) => summary.push({ themeName, label, min, worst: Math.min(...rs) });

  const levels = [0, 1, 2, 3, 4];

  worst("primary text on levels 0-4 (AAA)", 7, levels.map((n) => check(`text-primary on level ${n}`, "text-primary", `surface-level-${n}`, 7)));
  worst("secondary text on levels 0-4", 4.5, levels.map((n) => check(`text-secondary on level ${n}`, "text-secondary", `surface-level-${n}`, 4.5)));
  worst("muted text on levels 0-3", 4.5, [0, 1, 2, 3].map((n) => check(`text-muted on level ${n}`, "text-muted", `surface-level-${n}`, 4.5)));
  worst("muted text on level 4 (non-essential only)", 3, [check("text-muted on level 4", "text-muted", "surface-level-4", 3)]);
  worst("focus ring on levels 0-4 (non-text)", 3, levels.map((n) => check(`interactive-focus on level ${n}`, "interactive-focus", `surface-level-${n}`, 3)));

  worst("level-0 text on action fills", 4.5, [
    check("action-fg on action", "action-fg", "action", 4.5),
    check("action-fg on action-hover", "action-fg", "action-hover", 4.5),
    check("action-fg on brand-500 (pressed)", "action-fg", "brand-500", 4.5),
    check("action-fg on danger", "action-fg", "danger", 4.5),
    check("action-fg on danger-hover", "action-fg", "danger-hover", 4.5),
  ]);

  for (const status of ["success", "warning", "danger", "info"]) {
    worst(`${status} text on its soft fill and levels 1-3`, 4.5, [
      check(`${status} on ${status}-soft`, status, `${status}-soft`, 4.5),
      ...[1, 2, 3].map((n) => check(`${status} on level ${n}`, status, `surface-level-${n}`, 4.5)),
    ]);
  }

  // Depth only reads if every step up is visibly lighter, and pure black is never a surface.
  const steps = levels.slice(1).map((n) => oklabL(level(n)) - oklabL(level(n - 1)));
  steps.forEach((s, i) => {
    if (s < 2) failures.push(`${themeName}: level ${i + 1} is only ${s.toFixed(1)} OKLab points lighter than level ${i}, needs 2`);
  });
  summary.push({ themeName, label: "lightness step between levels (OKLab points)", min: 2, worst: Math.min(...steps) });
  for (const n of [0, 1, 2, 3, 4, 5]) {
    if (/^#0{6}$/.test(get(`surface-level-${n}`))) failures.push(`${themeName}: level ${n} is pure black`);
  }
}

const width = Math.max(...summary.map((s) => s.label.length));
for (const s of summary) {
  const mark = s.worst >= s.min ? "ok  " : "FAIL";
  console.log(`${mark} ${s.themeName.padEnd(9)} ${s.label.padEnd(width)}  worst ${s.worst.toFixed(2)}  (min ${s.min})`);
}

if (failures.length) {
  console.error(`\n${failures.length} contrast problem${failures.length === 1 ? "" : "s"}:\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log("\nAll token pairs meet their contrast thresholds.");
