import type { ComponentDocs } from "@/lib/docs";

export const codeBlockDocs: ComponentDocs = {
  name: "Code block",
  summary: "Code people read and copy, coloured with the system's syntax tokens.",
  aliases: ["code snippet", "pre", "syntax highlighting", "copy code", "snippet", "source code", "code sample"],
  jobs: ["show code people read and copy", "show a file with its changed lines marked", "show the code under a preview"],
  changes: [
    {
      version: "0.2.0",
      date: "2026-11-19",
      note: "Install commands moved to InstallCommand, the one-line form to CommandLine and Code to its own file (components/ui/code.tsx).",
    },
    { version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." },
  ],
  use: [
    "Code to read or copy: a usage example, a file, a change.",
    "<CodeBlock code lang title highlight lineNumbers peek />: the code is a string, coloured for you.",
    "A server component: Shiki colours the code on the server, so no highlighting code reaches the browser.",
    'Long code (more than peek + 4 lines; peek is 12) shows a peek that fades at its foot, with "Show all N lines" there; once open it stays open. peek={false} shows it all.',
    'copiedNote="Paste it into the file where it goes." adds a toast after a copy, saying where to paste it.',
    'attached puts it under a preview on a solid surface: no header, the copy button floats, and it folds to 128px behind a fade with "View code" in the middle.',
    "highlight={[3, 4]} highlights lines, from 1. In the code, // [!code ++] and // [!code --] mark added and removed lines.",
    'With Next\'s cacheComponents on, render it inside a "use cache" scope (the page or a component around it): Shiki reads the clock while it colours, which a prerender refuses outside a cache.',
  ],
  instead: [
    { when: "An install command for every package manager", use: "Install command" },
    { when: "One command to paste into a terminal, on its own line", use: "Command line" },
    { when: "A command, prop or file name inside a sentence", use: "Code" },
    { when: "A key to press", use: "Kbd" },
    { when: "Code people edit", use: "an editor (not part of the system)" },
  ],
  motion: {
    feeling: "Quiet: only the parts you touch answer, and the code itself never moves.",
    moves: [
      { part: "copy icon", trigger: "copying", change: "crossfades to a tick, and back after two seconds", role: "fade" },
      { part: "toast", trigger: "copying, with copiedNote", change: "the Toast arrives, saying where to paste it", role: "Toast's" },
      {
        part: "body",
        trigger: "Show all, or View code when attached",
        change: "opens to its full height and stays open; the fade goes; focus moves to copy",
        role: "layout",
      },
      { part: "fade over attached code", trigger: "View code", change: "fades out as the code opens", role: "fade" },
    ],
    reduced: "The height jumps; the crossfades stay.",
    donts: ["Don't animate the code in: it's there to be read.", "Don't make the tick a special case: it's the same crossfade as everywhere else."],
  },
  keyboard: [
    { keys: ["Tab"], does: "Reaches copy, the code itself (so a long line can scroll sideways with the arrow keys) and Show all (View code when attached)." },
    { keys: ["Enter"], does: "On copy, copies the code; on Show all or View code, opens the block and moves focus to copy." },
  ],
  accessibility: [
    'Copy is a named button; "Copied" is announced politely when it works.',
    "Show all says whether the block is open (aria-expanded).",
    "Every syntax colour is at least 4.5:1 on a code block over the recess and surfaces 0 to 3 (the contrast check measures it).",
    "The code is real text in a <pre>: it can be selected, searched and read by screen readers.",
  ],
  rules: [
    { rule: "Give a file's code its file name as title; leave it out for a snippet, and the language shows." },
    { rule: "Highlight only the lines the text around it talks about." },
    { rule: "Colours come from the --code-* tokens; never pass a Shiki theme." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  preview: {
    controls: [
      {
        key: "numbers",
        name: "Line numbers",
        options: [
          { value: "off", label: "Off", explain: "The code alone. Long code folds to a peek; Show all opens it." },
          { value: "on", label: "On", explain: "lineNumbers: each line numbered in tertiary text, for code the text around it refers to by line." },
        ],
      },
    ],
    start: { numbers: "off" },
    tools: {
      slow: "Quarter speed. Copy: the icon crossfades to a tick and back. Show all: the code opens to its full height.",
      reduced: "For people who ask for less movement: the code opens at once; the crossfades stay.",
      taps: "Copy and Show all each have a 44px tap area.",
    },
  },
  related: [
    { name: "Install command", when: "An install command for every package manager" },
    { name: "Command line", when: "One command on its own line" },
    { name: "Code", when: "Code inside a sentence" },
    { name: "Card", when: "The same see-through lift ground" },
  ],
  morph: ["Syntax palette: restrained or full colour", "Peek height", "Line numbers by default", "Header or no header"],
  usage: `import { CodeBlock } from "@/components/ui/code-block"

<CodeBlock code={source} lang="ts" title="lib/format.ts" />`,
  notLike: [
    "CodeBlock is an async server component that colours code with Shiki on the server. Don't add a highlighter, a theme, a copy button or <pre><code> of your own; never pass a Shiki theme.",
    'Pass the code as the code prop, a string, not as children. lang is a Shiki language ("tsx" by default); title is the file name in the header.',
    "There's no tabs or commands prop: an install command for every package manager is InstallCommand, from @/components/ui/install-command.",
    "There's no line form: one command on its own line is CommandLine, from @/components/ui/command-line.",
    "Code inside a sentence or a table cell is <Code>, from @/components/ui/code: a lozenge, not a CodeBlock and not a bare <code>. A key on the keyboard is Kbd.",
    'Under Next\'s cacheComponents, render it inside a "use cache" scope: Shiki reads the clock, which a prerender refuses outside a cache.',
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
      title: "Setup steps: install, then the file to add",
      code: `import { CodeBlock } from "@/components/ui/code-block";
import { InstallCommand } from "@/components/ui/install-command";

const config = \`import { defineConfig } from "@acme/storage";

export default defineConfig({ bucket: process.env.ACME_BUCKET });\`;

export async function StorageSetup() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <InstallCommand commands={{ pnpm: "pnpm add @acme/storage", npm: "npm install @acme/storage", yarn: "yarn add @acme/storage", bun: "bun add @acme/storage" }} />
      <CodeBlock code={config} lang="ts" title="storage.config.ts" highlight={[3]} copiedNote="Paste it into a new file at your project's root." />
    </div>
  );
}`,
    },
    {
      title: "A long file, numbered, folded to a short peek",
      code: `import { CodeBlock } from "@/components/ui/code-block";

export async function SchemaFile({ source }: { source: string }) {
  return <CodeBlock code={source} lang="sql" title="db/schema.sql" lineNumbers peek={8} />;
}`,
    },
  ],
};
