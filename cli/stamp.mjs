// The version stamp a component and its guide share. The stamp is the start of a hash of the
// component's code, so it changes whenever the code does. The guides build (scripts/build-guides.mjs)
// writes it into the comment at the top of each component, which also points to the guide, and
// into the guide itself, beside the component's version; `npx morph-ds check` compares the two in
// a project. A component opened weeks later, without AGENTS.md, still says where its guide is.
//
// morph-ds add also records, in that comment, a fingerprint of the file as it wrote it: the code
// arrives changed (the project's own import paths, or converted to JavaScript), so the stamp can't
// be checked against it, but the fingerprint can. The check then sees a component someone has
// edited since. The fingerprint ignores formatting (spaces, line breaks, quotes, semicolons,
// commas and brackets), so a project's formatter running over the file doesn't count as an edit.
// Only Node's own modules, like the rest of morph-ds.
import { createHash } from "node:crypto";

/** The comment at the top of a component: `// morph-ds <name> <stamp>[ (as installed: <fingerprint>)]. Its guide is <name>.md, ...` */
const headerPattern = /^\/\/ morph-ds ([\w-]+) ([0-9a-f]{8})\b[^\n]*\n/;
const installedPattern = /^\/\/ morph-ds [\w-]+ [0-9a-f]{8} \(as installed: ([0-9a-f]{8})\)/;
const guidePattern = /^Version [^\n`]*`([0-9a-f]{8})`/m;

const lf = (text) => text.replace(/\r\n/g, "\n");
const hash = (text) => createHash("sha256").update(text).digest("hex").slice(0, 8);

/** A component's code without its comment at the top, which carries the stamp and so can't be part of it. */
export const withoutHeader = (source) => lf(source).replace(headerPattern, "");

/** The stamp for a component's code. */
export const stampOf = (source) => hash(withoutHeader(source));

/** The comment at the top of a component, with its stamp, pointing to its guide. */
export const header = (name, stamp) => `// morph-ds ${name} ${stamp}. Its guide is ${name}.md, beside this file: read it before using or changing this component.\n`;

/** The line in a guide that carries its component's version and stamp. */
export const guideLine = (version, stamp) =>
  `Version ${version}, stamp \`${stamp}\`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.`;

/** The stamp in a component's comment at the top, or null. */
export const headerStamp = (text) => headerPattern.exec(lf(text))?.[2] ?? null;

/** The stamp in a guide, or null. */
export const guideStamp = (text) => guidePattern.exec(lf(text))?.[1] ?? null;

/** A component's code, as its fingerprint sees it: everything a formatter may change taken out. */
const essence = (source) => withoutHeader(source).replace(/[\s;,()'"`]/g, "");

/** The fingerprint of a component's code as it stands. */
export const fingerprintOf = (source) => hash(essence(source));

/** The fingerprint morph-ds add recorded in a component's comment, or null (added some other way). */
export const installedFingerprint = (text) => installedPattern.exec(lf(text))?.[1] ?? null;

/**
 * A component as morph-ds add writes it: its comment at the top gains the fingerprint of the code
 * as written, in the file's own line endings. A file without the comment is returned as it is.
 */
export function withFingerprint(text) {
  const source = lf(text);
  const match = headerPattern.exec(source);
  if (!match) return text;
  const line = match[0].replace(/^(\/\/ morph-ds [\w-]+ [0-9a-f]{8})(?: \(as installed: [0-9a-f]{8}\))?/, `$1 (as installed: ${fingerprintOf(source)})`);
  const stamped = line + source.slice(match[0].length);
  return text.includes("\r\n") ? stamped.replace(/\n/g, "\r\n") : stamped;
}
