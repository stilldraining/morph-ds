// Generates lib/motion-tokens.ts from the motion box in app/globals.css, so Motion
// (JavaScript) and CSS transitions run on the same numbers.
//
//   node scripts/sync-motion.mjs           rewrite lib/motion-tokens.ts
//   node scripts/sync-motion.mjs --check   fail if lib/motion-tokens.ts is out of date
//
// It also writes the springs the browser runs (CSS transitions on popups) into globals.css, between
// its springs markers: each Motion's own spring() for that duration with no bounce, as a CSS curve,
// so CSS and Motion move on the same spring.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

import { spring } from "motion";

import { readTokens, root } from "./lib/css.mjs";

const out = new URL("lib/motion-tokens.ts", root);
const { root: rootVars, themeVars } = readTokens();

const seconds = (value, name) => {
  const m = /^(\d+(?:\.\d+)?)ms$/.exec(value);
  if (!m) throw new Error(`${name} must be in ms, got "${value}"`);
  return +(+m[1] / 1000).toFixed(4);
};

const durations = Object.entries(rootVars)
  .map(([name, value]) => [/^--duration-(\d+)$/.exec(name)?.[1], value, name])
  .filter(([step]) => step !== undefined)
  .map(([step, value, name]) => {
    if (seconds(value, name) * 1000 !== +step) throw new Error(`${name} is named ${step} but is ${value}`);
    return [+step, seconds(value, name)];
  })
  .sort((a, b) => a[0] - b[0]);
if (!durations.length) throw new Error("no --duration-* tokens found in app/globals.css");

const curveNames = { "ease-out": "out", "ease-in": "in", "ease-in-out": "inOut" };
const curves = Object.entries(curveNames).map(([token, key]) => {
  const m = /^cubic-bezier\(([^)]+)\)$/.exec(themeVars[token] ?? "");
  if (!m) throw new Error(`--${token} must be a cubic-bezier() in @theme`);
  const points = m[1].split(",").map(Number);
  if (points.length !== 4 || points.some(Number.isNaN)) throw new Error(`--${token} is not a valid cubic-bezier`);
  return [key, points];
});

const staggerStep = seconds(rootVars["--stagger-step"] ?? "", "--stagger-step");

const ts = `// Generated from app/globals.css by \`npm run tokens:sync\`. Do not edit by hand:
// change the token in globals.css and re-run the sync.

// In TypeScript the types lead: shadcn's installer drops the comments above a file's first
// line of code, which would take the note on duration with it.
export type DurationStep = keyof typeof duration;
export type Curve = keyof typeof ease;

/** Durations in seconds, keyed by their name in milliseconds: duration[150] is --duration-150. */
export const duration = {
${durations.map(([step, s]) => `  ${step}: ${s},`).join("\n")}
} as const;

/** Curves as cubic-bezier points: ease.out is --ease-out. */
export const ease = {
${curves.map(([key, p]) => `  ${key}: [${p.join(", ")}],`).join("\n")}
} as const satisfies Record<string, readonly [number, number, number, number]>;

/** Seconds between siblings that arrive as a group. */
export const staggerStep = ${staggerStep};
`;

// The springs CSS uses: the steps of the motion roles that run on a spring.
const springSteps = [250, 300, 350, 400];
const globals = new URL("app/globals.css", root);
const css = readFileSync(globals, "utf8");
const eol = css.includes("\r\n") ? "\r\n" : "\n";
const springBlock = springSteps
  .map((step) => {
    const d = durations.find(([s]) => s === step);
    if (!d) throw new Error(`no --duration-${step} for the spring of that step`);
    return `  --spring-${step}: ${spring(d[1], 0).toString()};`;
  })
  .join(eol);
const markers = /(\/\* springs:start \*\/\r?\n)[\s\S]*?([ \t]*\/\* springs:end \*\/)/;
if (!markers.test(css)) throw new Error("app/globals.css has no /* springs:start */ … /* springs:end */ block");
const nextCss = css.replace(markers, (_, a, b) => a + springBlock + eol + b);

const current = existsSync(out) ? readFileSync(out, "utf8") : "";
if (process.argv.includes("--check")) {
  if (current !== ts) {
    console.error("lib/motion-tokens.ts is out of date with app/globals.css. Run: npm run tokens:sync");
    process.exit(1);
  }
  if (nextCss !== css) {
    console.error("The springs in app/globals.css are out of date with its durations. Run: npm run tokens:sync");
    process.exit(1);
  }
  console.log(`lib/motion-tokens.ts matches app/globals.css (${durations.length} durations, ${curves.length} curves).`);
} else {
  writeFileSync(out, ts);
  if (nextCss !== css) writeFileSync(globals, nextCss);
  console.log(current === ts ? "lib/motion-tokens.ts already up to date." : "lib/motion-tokens.ts regenerated from app/globals.css.");
}
