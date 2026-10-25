import type { ComponentDocs } from "@/lib/docs";

export const codeBlockDocs: ComponentDocs = {
  name: "Code block",
  summary: "Code people read and copy, coloured with the system's syntax tokens.",
  use: [
    "Code to read or copy: a usage example, a file, a change, a command.",
    "One component: <CodeBlock code lang title highlight lineNumbers peek />, or <CodeBlock commands={{ pnpm, npm, yarn, bun }} /> for an install command. A piece of code in a sentence or a table cell is <Code>, a lozenge; tone brand for types and values, secondary for a default.",
    "A server component: Shiki colours the code on the server, so no highlighting code reaches the browser.",
    "Long code (more than peek + 4 lines; peek is 12) shows a peek that fades at its foot, with \"Show all N lines\" there; once open it stays open. peek={false} shows it all.",
    "attached puts it under a preview on a solid surface: no header, the copy button floats, and it folds to 128px behind a fade with \"View code\" in the middle.",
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
      { part: "body", trigger: "Show all, or View code when attached", change: "opens to its full height and stays open; the fade goes; focus moves to copy", role: "layout" },
      { part: "package manager pill", trigger: "choosing a package manager", change: "slides to the choice", role: "layout" },
      { part: "command", trigger: "choosing a package manager", change: "the new command fades in", role: "fade" },
    ],
    reduced: "The height jumps; the crossfades stay.",
    donts: ["Don't animate the code in: it's there to be read.", "Don't make the tick a special case: it's the same crossfade as everywhere else."],
  },
  keyboard: [
    { keys: ["Tab"], does: "Reaches copy, the package manager choice, the code itself (so a long line can scroll sideways with the arrow keys) and Show all (View code when attached)." },
    { keys: ["Enter"], does: "On copy, copies the code; on Show all or View code, opens the block and moves focus to copy." },
    { keys: ["←", "→"], does: "In the package manager choice, moves between managers." },
  ],
  accessibility: [
    "Copy is a named button; \"Copied\" is announced politely when it works.",
    "Show all says whether the block is open (aria-expanded).",
    "Every syntax colour is at least 4.5:1 on a code block over the recess and surfaces 0 to 3 (the contrast check measures it).",
    "The code is real text in a <pre>: it can be selected, searched and read by screen readers.",
  ],
  rules: [
    { rule: "Give a file's code its file name as title; leave it out for a snippet, and the language shows." },
    { rule: "Highlight only the lines the text around it talks about." },
    { rule: "Install commands use commands, so the reader's package manager is remembered across the page." },
    { rule: "Colours come from the --code-* tokens; never pass a Shiki theme." },
  ],
  related: [
    { name: "Kbd", when: "Keys, not code" },
    { name: "Segmented control", when: "The package manager choice" },
    { name: "Card", when: "The same see-through lift ground" },
  ],
  morph: ["Syntax palette: restrained or full colour", "Peek height", "Line numbers by default", "Header or no header"],
};
