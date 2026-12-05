// The motion checks, so the way the system's components move can't drift back to hand-built code.
//
//   1. Every move a component declares (motion.moves in its .docs.ts) names the motion audit's step
//      that plays it (tests/motion/live.mjs), and that step exists. (A move may have more steps: its
//      other ways in, interruptions, and where it meets other components.)
//   2. The components move only through Motion's declarative tools and the CSS roles: no animate()
//      on an element (on a motion value is fine), no useAnimate, no requestAnimationFrame, nothing
//      started after an animation ends (.then, onComplete), no holding Base UI's unmount, no style
//      written by hand, no state set when an animation completes or a motion value changes, and
//      timers only on the timing roles (timing.*).
//
// Anything else needs an entry in tests/motion/exceptions.mjs that the owner has approved.
//
//   node scripts/check-motion.mjs
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import ts from "typescript";

import { handBuilt, untested } from "../tests/motion/exceptions.mjs";
import { live } from "../tests/motion/live.mjs";

const base = fileURLToPath(new URL("..", import.meta.url));
const problems = [];
const pending = [];

/* ---------- 1. Declared moves and the audit's steps ---------- */

const stepNames = (slug) => [...(live[slug]?.steps ?? []), ...(live[slug]?.phone ?? [])].map((s) => s.name);
// Every allowance names what it covers, in which changes, and why, so none applies everywhere.
for (const [stage, cfg] of Object.entries(live))
  for (const a of cfg.allow ?? [])
    if (!a.what || !a.change || !a.because)
      problems.push(`tests/motion/live.mjs: ${stage} allows "${a.rule}" without ${!a.what ? "what" : !a.change ? "change" : "because"}`);
for (const file of readdirSync(join(base, "components/ui")).filter((f) => f.endsWith(".docs.ts"))) {
  const slug = file.replace(/\.docs\.ts$/, "");
  const docs = Object.values(await import(pathToFileURL(join(base, "components/ui", file)).href))[0];
  // Every component is in the audit; one with nothing to play says why.
  if (!live[slug]) problems.push(`${slug} has no entry in tests/motion/live.mjs`);
  else if (!stepNames(slug).length && !live[slug].because) problems.push(`tests/motion/live.mjs: ${slug} has no steps and doesn't say why (because)`);
  const controls = new Set((docs.preview?.controls ?? []).map((c) => c.name));
  for (const move of docs.motion?.moves ?? []) {
    const where = `${slug}: "${move.part}" (${move.trigger})`;
    const audit = move.audit;
    if (!audit) {
      problems.push(`${where} names no audit step`);
      continue;
    }
    if (audit === "none") {
      const excuse = untested.find((u) => u.component === slug && u.part === move.part);
      if (!excuse) problems.push(`${where} has no audit step and no exception in tests/motion/exceptions.mjs`);
      else if (!excuse.approved) pending.push(`${where} isn't played by the audit: ${excuse.because}`);
      continue;
    }
    if (audit.startsWith("dock: ")) {
      if (!controls.has(audit.slice(6))) problems.push(`${where} names the stage control "${audit.slice(6)}", which its stage doesn't have`);
      continue;
    }
    const [stage, step] = audit.includes(" / ") ? audit.split(" / ") : [slug, audit];
    if (!stepNames(stage).includes(step)) problems.push(`${where} names the step "${audit}", which tests/motion/live.mjs doesn't have`);
  }
}

/* ---------- 2. Hand-built motion in the components ---------- */

/** The named function a node is in (`Sidebar`, `useScrollLock`), for tying an exception to its place. */
function fnOf(node) {
  for (let p = node.parent; p; p = p.parent) {
    if ((ts.isFunctionDeclaration(p) || ts.isMethodDeclaration(p)) && p.name) return p.name.getText();
    if ((ts.isArrowFunction(p) || ts.isFunctionExpression(p)) && ts.isVariableDeclaration(p.parent)) return p.parent.name.getText();
  }
  return "";
}

/** What one file does that the check rejects: [{ kind, fn, line, text }]. */
function handBuiltIn(path) {
  const source = ts.createSourceFile(path, readFileSync(path, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found = [];
  const at = (node, kind) =>
    found.push({
      kind,
      fn: fnOf(node),
      line: source.getLineAndCharacterOfPosition(node.getStart()).line + 1,
      text: node.getText().split("\n")[0].slice(0, 80),
    });
  // Motion's names as this file imports them, so a renamed import (animate as go) is still seen.
  const motionNames = new Map();
  for (const st of source.statements)
    if (ts.isImportDeclaration(st) && /^["'](motion|motion\/react|framer-motion)["']$/.test(st.moduleSpecifier.getText()))
      for (const el of st.importClause?.namedBindings?.elements ?? []) motionNames.set(el.name.text, (el.propertyName ?? el.name).text);
  const motionName = (callee) => motionNames.get(callee) ?? callee;
  // Names that hold motion values: const x = useMotionValue(…), useSpring(…), useTransform(…).
  const motionValues = new Set();
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer && ts.isCallExpression(node.initializer)) {
      const callee = motionName(node.initializer.expression.getText());
      if (/^(useMotionValue|useSpring|useTransform|useVelocity|motionValue)$/.test(callee)) motionValues.add(node.name.text);
    }
    if (ts.isCallExpression(node)) {
      const raw = node.expression.getText();
      const callee = motionName(raw);
      if (callee === "animate") {
        const first = node.arguments[0];
        if (!first || !ts.isIdentifier(first) || !motionValues.has(first.text)) at(node, "animate() on an element");
        if (node.arguments[2] && /onComplete|onUpdate/.test(node.arguments[2].getText())) at(node, "after an animation");
      }
      // The browser's own animation API on an element: el.animate(…).
      if (/\.animate$/.test(raw)) at(node, "animate() on an element");
      if (callee === "useAnimate") at(node, "useAnimate");
      if (/(^|\.)requestAnimationFrame$/.test(callee) || callee === "useAnimationFrame") at(node, "requestAnimationFrame");
      if (/\.addEventListener$/.test(raw) && /^["'](transitionend|animationend|transitionstart|animationstart)["']$/.test(node.arguments[0]?.getText() ?? ""))
        at(node, "after an animation");
      if (/\.then$/.test(callee)) at(node, "after an animation");
      if (/(^|\.)(preventUnmountOnClose|unmount)$/.test(callee)) at(node, "holding the unmount");
      if (/(^|\.)style\.(setProperty|removeProperty)$/.test(callee)) at(node, "style write");
      if (callee === "Object.assign" && /\.style$/.test(node.arguments[0]?.getText() ?? "")) at(node, "style write");
      if (/(^|\.)set(Timeout|Interval)$/.test(callee) && !/\btiming\./.test(node.arguments[1]?.getText() ?? "")) at(node, "timer off the timing roles");
      if (callee === "useMotionValueEvent" && /\bset[A-Z]\w*\(/.test(node.arguments[2]?.getText() ?? "")) at(node, "state set when a motion value changes");
    }
    if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken && /\.style(\.\w+|\[)/.test(node.left.getText()))
      at(node, "style write");
    // Anything done when an animation starts or ends sequences motion by hand, named handler or not.
    if (ts.isJsxAttribute(node) && /^(onAnimationComplete|onAnimationStart|onAnimationEnd|onTransitionEnd|onTransitionStart)$/.test(node.name.getText()))
      at(node, "state after an animation");
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

// An exception covers one kind, in one function, so many times: a new one beside it still fails.
const key = (file, kind, fn) => `${file} · ${kind} · ${fn}`;
const seen = new Map();
// The components and their helpers in lib/ (not the generated files, nor the docs write-ups).
const sources = [
  ...readdirSync(join(base, "components/ui"))
    .filter((f) => /\.tsx?$/.test(f) && !f.endsWith(".docs.ts"))
    .map((f) => `components/ui/${f}`),
  ...readdirSync(join(base, "lib"))
    .filter((f) => /\.tsx?$/.test(f) && f !== "motion-tokens.ts")
    .map((f) => `lib/${f}`),
];
for (const rel of sources) {
  for (const f of handBuiltIn(join(base, rel))) {
    const k = key(rel, f.kind, f.fn);
    seen.set(k, (seen.get(k) ?? 0) + 1);
    const excuse = handBuilt.find((h) => key(h.file, h.kind, h.fn) === k);
    if (!excuse) problems.push(`${rel}:${f.line} ${f.kind} (in ${f.fn || "the file"}): ${f.text}`);
    else if (!excuse.approved) pending.push(`${rel}:${f.line} ${f.kind}: ${excuse.because}`);
  }
}
for (const h of handBuilt) {
  const n = seen.get(key(h.file, h.kind, h.fn)) ?? 0;
  if (n === 0) problems.push(`tests/motion/exceptions.mjs excuses ${h.file}'s "${h.kind}" in ${h.fn}, which it no longer has: take the entry out`);
  else if (n !== h.count) problems.push(`${h.file}: ${n} of "${h.kind}" in ${h.fn}, but tests/motion/exceptions.mjs excuses ${h.count}`);
}

/* ---------- Report ---------- */

if (pending.length) {
  console.error(`Waiting for the owner's approval in tests/motion/exceptions.mjs (${pending.length}):`);
  for (const p of [...new Set(pending)]) console.error(`  ${p}`);
}
if (problems.length) {
  console.error(`Motion check: ${problems.length} problems.`);
  for (const p of problems) console.error(`  ${p}`);
}
if (problems.length || pending.length) process.exit(1);
console.log("Motion check: every declared move has its audit step, and the components move only through Motion's tools and the CSS roles.");
