// The note morph-ds writes into a project's AGENTS.md, the file AI coding tools read when they
// start (Claude Code, Codex, Cursor, Copilot and others). It tells them the project uses
// morph-ds and to read a component's guide, which sits beside it, before using it: in the agent
// tests (npm run evals:agents) agents with this note read the guide and got the job right in 60
// runs of 60, against 54 with the guides alone. One source for morph-ds, its install test and
// the agent tests, so what ships is what was measured.

/** The block's first and last lines: everything between them is morph-ds's, and is rewritten as a whole. */
export const start = "<!-- morph-ds:start (written by morph-ds, which updates this block) -->";
export const end = "<!-- morph-ds:end -->";
const block = /<!-- morph-ds:start[^\n]*-->[\s\S]*?<!-- morph-ds:end -->[^\S\n]*(\r?\n)?/;

/**
 * The note for one project: where its components are (from the folder AGENTS.md is in), the
 * kind of file they are, and its package manager's way to run morph-ds.
 */
export function agentsBlock({ ui = "components/ui", extension = "tsx", runner = "npx" } = {}) {
  return [
    start,
    "## UI: the morph-ds design system",
    "",
    `This project's interface is built with morph-ds. Its components are in \`${ui}\`, and each has a guide beside it: \`button.${extension}\` has \`button.md\`.`,
    "",
    "- Read a component's guide before you use or change it. Where it differs from what you remember, the guide is right.",
    '- morph-ds is not shadcn/ui, though some names match. Its props, variants and tokens are its own; don\'t bring shadcn\'s (`variant="destructive"`, `size="icon"`, `asChild`, `bg-primary`).',
    "- Style with the system's tokens and type roles, never raw colours or arbitrary values.",
    `- Add a component with \`${runner} morph-ds add <name>\`.`,
    `- Before you finish, run \`${runner} morph-ds check\`: it lists any code that breaks the system's rules, each with its fix.`,
    end,
    "",
  ].join("\n");
}

/**
 * Claude Code reads AGENTS.md only when the project has no CLAUDE.md: with one, it reads the
 * CLAUDE.md alone, and the note is never seen unless CLAUDE.md imports it (code.claude.com/docs/en/memory,
 * "When Claude Code reads AGENTS.md"). Where to put that import: the project's CLAUDE.md, or
 * .claude/CLAUDE.md, whichever is there; none means Claude Code reads AGENTS.md by itself.
 */
export const claudeFiles = [
  { path: "CLAUDE.md", line: "@AGENTS.md" },
  { path: ".claude/CLAUDE.md", line: "@../AGENTS.md" },
];

/** Whether a CLAUDE.md's text already imports AGENTS.md (an @ line naming it, however it's spelled). */
export function importsAgents(text) {
  return /^@\S*AGENTS\.md[^\S\n]*\r?$/m.test(text ?? "");
}

/** CLAUDE.md with the import of AGENTS.md added after its own text, which is never touched; in its own line endings. */
export function withAgentsImport(text, line) {
  if (importsAgents(text)) return text;
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  return `${text.replace(/\s+$/, "")}${eol}${eol}<!-- morph-ds: Claude Code reads AGENTS.md through this import, since this project has a CLAUDE.md -->${eol}${line}${eol}`;
}

/** Whether a file's text already holds the note. */
export function hasAgentsBlock(text) {
  return block.test(text ?? "");
}

/**
 * AGENTS.md with the note in it: the note replaced where it is, or added after the file's own
 * text, which is never touched; in the file's own line endings.
 */
export function withAgentsBlock(text, note) {
  if (!text) return note;
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const ours = note.replace(/\r?\n/g, eol);
  if (block.test(text)) return text.replace(block, () => ours);
  return `${text.replace(/\s+$/, "")}${eol}${eol}${ours}`;
}
