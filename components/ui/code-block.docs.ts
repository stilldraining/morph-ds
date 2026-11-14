import type { ComponentDocs } from "@/lib/docs";

export const codeBlockDocs: ComponentDocs = {
  name: "Code block",
  summary: "Code people read and copy, coloured with the system's syntax tokens.",
  aliases: ["code snippet", "pre", "syntax highlighting", "terminal command", "copy code", "snippet", "command line", "copy command"],
  jobs: ["show code people read and copy", "show an install command", "show a command to paste into a terminal"],
  changes: [{ version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." }],
  use: [
    "Code to read or copy: a usage example, a file, a change, a command.",
    "One component: <CodeBlock code lang title highlight lineNumbers peek />, or <CodeBlock commands={{ pnpm, npm, yarn, bun }} /> for an install command. A piece of code in a sentence or a table cell is <Code>, a lozenge; tone brand for types and values, secondary for a default.",
    "A server component: Shiki colours the code on the server, so no highlighting code reaches the browser.",
    'Long code (more than peek + 4 lines; peek is 12) shows a peek that fades at its foot, with "Show all N lines" there; once open it stays open. peek={false} shows it all.',
    'line makes it one line, for a command to paste into a terminal: a 32px box with the command and copy, trimmed with an ellipsis when narrow (copy still copies all of it). Shell commands show a "$"; label puts a word before it ("Install"), hint a tooltip on it. With commands it follows the package manager the reader chose on any block.',
    'copiedNote="Paste it into your terminal." adds a toast after a copy, saying where to paste it. Any form takes it.',
    'attached puts it under a preview on a solid surface: no header, the copy button floats, and it folds to 128px behind a fade with "View code" in the middle.',
    "highlight={[3, 4]} highlights lines, from 1. In the code, // [!code ++] and // [!code --] mark added and removed lines.",
    'With Next\'s cacheComponents on, render it inside a "use cache" scope (the page or a component around it): Shiki reads the clock while it colours, which a prerender refuses outside a cache.',
  ],
  instead: [
    { when: "A command, prop or file name inside a sentence", use: "Code" },
    { when: "A key to press", use: "Kbd" },
    { when: "Code people edit", use: "an editor (not part of the system)" },
  ],
  motion: {
    feeling: "Quiet: only the parts you touch answer, and the code itself never moves.",
    moves: [
      { part: "copy icon", trigger: "copying", change: "crossfades to a tick, and back after two seconds", role: "fade" },
      { part: "toast", trigger: "copying, with copiedNote", change: "the Toast arrives, saying where to paste it", role: "Toast's" },
      { part: "hint", trigger: "hovering or focusing a one-line command", change: "the Tooltip's own entrance and timing", role: "Tooltip's" },
      {
        part: "body",
        trigger: "Show all, or View code when attached",
        change: "opens to its full height and stays open; the fade goes; focus moves to copy",
        role: "layout",
      },
      { part: "package manager pill", trigger: "choosing a package manager", change: "slides to the choice", role: "layout" },
      { part: "command", trigger: "choosing a package manager", change: "the new command fades in", role: "fade" },
    ],
    reduced: "The height jumps; the crossfades stay.",
    donts: ["Don't animate the code in: it's there to be read.", "Don't make the tick a special case: it's the same crossfade as everywhere else."],
  },
  keyboard: [
    {
      keys: ["Tab"],
      does: "One line: reaches the command when it has a hint (showing the tooltip), then copy. Otherwise reaches copy, the package manager choice, the code itself (so a long line can scroll sideways with the arrow keys) and Show all (View code when attached).",
    },
    { keys: ["Enter"], does: "On copy, copies the code; on Show all or View code, opens the block and moves focus to copy." },
    { keys: ["←", "→"], does: "In the package manager choice, moves between managers." },
  ],
  accessibility: [
    'Copy is a named button; "Copied" is announced politely when it works.',
    "Show all says whether the block is open (aria-expanded).",
    'One line: the label and the "$" are interface, not the command. A hand-selected command copies without them, and copy copies the command alone.',
    "Every syntax colour is at least 4.5:1 on a code block over the recess and surfaces 0 to 3 (the contrast check measures it).",
    "The code is real text in a <pre>: it can be selected, searched and read by screen readers.",
  ],
  rules: [
    { rule: "Give a file's code its file name as title; leave it out for a snippet, and the language shows." },
    { rule: "Highlight only the lines the text around it talks about." },
    { rule: "Install commands use commands, so the reader's package manager is remembered across the page." },
    { rule: "A command standing on its own (in a header, a card or an empty state) is the one-line form, line; never a hand-made box with a copy button." },
    { rule: "Colours come from the --code-* tokens; never pass a Shiki theme." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  related: [
    { name: "Kbd", when: "Keys, not code" },
    { name: "Segmented control", when: "The package manager choice" },
    { name: "Card", when: "The same see-through lift ground" },
  ],
  morph: ["Syntax palette: restrained or full colour", "Peek height", "Line numbers by default", "Header or no header"],
  usage: `import { Code, CodeBlock } from "@/components/ui/code-block"

<div className="flex flex-col gap-related">
  <CodeBlock code={source} lang="ts" title="lib/format.ts" />
  <p>Call <Code>formatBytes()</Code> with a number of bytes.</p>
</div>`,
  notLike: [
    "CodeBlock is an async server component that colours code with Shiki on the server. Don't add a highlighter, a theme, a copy button or <pre><code> of your own; never pass a Shiki theme.",
    'Pass the code as the code prop, a string, not as children. lang is a Shiki language ("tsx" by default); title is the file name in the header.',
    "Install commands are commands={{ pnpm, npm, yarn, bun }}, one string each: the header switches between them. Don't build tabs for them.",
    "Code inside a sentence or a table cell is <Code>, a lozenge, not a CodeBlock and not a bare <code>. A key on the keyboard is Kbd.",
    'Under Next\'s cacheComponents, render it inside a "use cache" scope: Shiki reads the clock, which a prerender refuses outside a cache.',
    'A one-line command with copy is line, not a hand-made box or an Input with a button: <CodeBlock line code="npm run db:migrate" lang="bash" />. label is a word before it, hint a tooltip, copiedNote a toast after a copy.',
  ],
  examples: [
    {
      title: "A file with the changed lines marked",
      code: `import { CodeBlock } from "@/components/ui/code-block";

const source = \`export function total(items: { price: number; qty: number }[]) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0); // [!code --]
  return items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.qty, 0) / 100; // [!code ++]
}\`;

export async function RoundingFix() {
  return <CodeBlock code={source} lang="ts" title="lib/cart.ts" />;
}`,
    },
    {
      title: "Install steps: the command for every package manager, then code in a sentence",
      code: `import { Code, CodeBlock } from "@/components/ui/code-block";

export async function InstallSteps() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <CodeBlock commands={{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }} />
      <p className="text-body-md text-fg-secondary">
        Then import <Code>z</Code> from <Code>zod</Code> where you check input.
      </p>
    </div>
  );
}`,
    },
    {
      title: "A command on one line, saying where to paste it",
      code: `import { CodeBlock } from "@/components/ui/code-block";

export async function MigrateHint() {
  return (
    <div className="flex max-w-reading flex-col items-start gap-related">
      <p className="text-body-md text-fg-secondary">Your database is behind this version. Run the migrations, then reload.</p>
      <CodeBlock
        line
        code="npm run db:migrate"
        lang="bash"
        hint="Brings the database up to this version. Safe to run twice."
        copiedNote="Paste it into a terminal in the project's folder."
      />
    </div>
  );
}`,
    },
  ],
};
