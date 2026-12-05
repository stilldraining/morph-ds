import type { ComponentDocs } from "@/lib/docs";

export const commandLineDocs: ComponentDocs = {
  name: "Command line",
  summary: "One command to paste into a terminal, on its own line, with copy.",
  aliases: ["terminal command", "copy command", "shell command", "one-line command", "command snippet", "cli command"],
  jobs: ["show a command to paste into a terminal", "show a command in a header, a card or an empty state", "show an install command on one line"],
  changes: [{ version: "0.1.0", date: "2026-11-19", note: "First version, before the first release: the Code block's line form, as a component of its own." }],
  use: [
    "A command standing on its own (in a header, a card, an empty state or a step) that people paste into a terminal.",
    '<CommandLine command="npm run db:migrate" />: a 32px box with "$", the command and copy, trimmed with an ellipsis when narrow (copy still copies all of it).',
    'label puts a word before it ("Install"); hint puts a tooltip on it, saying what running it does; copiedNote adds a toast after a copy, saying where to paste it.',
    "commands={{ pnpm, npm, yarn, bun }} shows the install command for the package manager the reader chose on any InstallCommand on the page, and follows a change. It has no switch of its own.",
  ],
  instead: [
    { when: "Install commands the reader switches between package managers", use: "Install command" },
    { when: "Several lines of code, or a file", use: "Code block" },
    { when: "A command inside a sentence", use: "Code" },
    { when: "A key to press", use: "Kbd" },
  ],
  motion: {
    feeling: "Still: only copy answers.",
    moves: [
      { part: "copy icon", trigger: "copying", change: "crossfades to a tick, and back after two seconds", role: "fade", audit: "copy" },
      { part: "toast", trigger: "copying, with copiedNote", change: "the Toast arrives, saying where to paste it", role: "Toast's", audit: "copy" },
      { part: "hint", trigger: "hovering or focusing the command", change: "the Tooltip's own entrance and timing", role: "Tooltip's", audit: "point at the command: its hint" },
    ],
    reduced: "The crossfade stays; the hint follows the Tooltip's own reduced motion.",
    donts: ["Don't animate the command when it follows a new package manager: it simply reads the new one."],
  },
  keyboard: [
    { keys: ["Tab"], does: "Reaches the command when it has a hint (showing the tooltip), then copy." },
    { keys: ["Enter"], does: "On copy, copies the command." },
  ],
  accessibility: [
    'Copy is a named button, "Copy the command"; "Copied" is announced politely when it works.',
    'The label and the "$" are interface, not the command: a hand-selected command copies without them, and copy copies the command alone.',
    "With a hint, the command takes focus, so the tooltip reaches keyboard users too.",
  ],
  rules: [
    { rule: "A command standing on its own is a CommandLine; never a hand-made box, or an Input with a copy button." },
    { rule: 'Give the command alone: the "$" is drawn for you.' },
    { rule: "Say what running it does in hint, and where to paste it in copiedNote, when the reader may not know." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  preview: {
    controls: [
      {
        key: "label",
        name: "Label",
        options: [
          { value: "none", label: "None", explain: "Just the command. Point at it to see a hint; the copy button copies the command." },
          { value: "install", label: "Install", explain: "A word before the command says what it's for. Only the command is copied." },
        ],
      },
    ],
    start: { label: "none" },
    tools: {
      slow: "Motion at quarter speed. Press copy to watch the icon turn into a tick and back.",
      reduced: "For people who ask for less movement: the copy icon still fades.",
      taps: "The copy button is easy to tap, at least 44px.",
    },
  },
  related: [
    { name: "Install command", when: "Install commands with the package manager switch" },
    { name: "Code block", when: "Several lines of code" },
    { name: "Code", when: "A command inside a sentence" },
    { name: "Tooltip", when: "The hint" },
  ],
  morph: ["Prompt sign", "Box or bare line"],
  usage: `import { CommandLine } from "@/components/ui/command-line"

<CommandLine command="npm run db:migrate" />`,
  notLike: [
    'Pass the command as command, a string, not as children: <CommandLine command="npm run db:migrate" />. There\'s no lang: it is always a shell command, with "$" drawn before it.',
    "It isn't shadcn's Command (a command palette). It is one line of shell to copy.",
    "It replaces CodeBlock's line form: there is no <CodeBlock line>.",
    "Don't build a box with a copy button, or an Input with one, for a command: this is that, with the copy, the tick and the announcement built in.",
    "For install commands the reader switches between package managers, use InstallCommand; CommandLine's commands only follows the choice made there.",
  ],
  examples: [
    {
      title: "A command saying what it does and where to paste it",
      code: `import { CommandLine } from "@/components/ui/command-line";

export function MigrateHint() {
  return (
    <div className="flex max-w-reading flex-col items-start gap-related">
      <p className="text-body-md text-fg-secondary">Your database is behind this version. Run the migrations, then reload.</p>
      <CommandLine
        command="npm run db:migrate"
        hint="Brings the database up to this version. Safe to run twice."
        copiedNote="Paste it into a terminal in the project's folder."
      />
    </div>
  );
}`,
    },
    {
      title: "An install line in a page header, following the reader's package manager",
      code: `import { CommandLine } from "@/components/ui/command-line";

export function PackageHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-related">
      <h1 className="text-title-md text-fg-default">@acme/storage</h1>
      <CommandLine
        label="Install"
        commands={{ pnpm: "pnpm add @acme/storage", npm: "npm install @acme/storage", yarn: "yarn add @acme/storage", bun: "bun add @acme/storage" }}
        copiedNote="Paste it into your project's terminal."
      />
    </header>
  );
}`,
    },
  ],
};
