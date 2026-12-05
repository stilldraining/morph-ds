import type { ComponentDocs } from "@/lib/docs";

export const installCommandDocs: ComponentDocs = {
  name: "Install command",
  summary: "The install command for every package manager, with the reader's choice remembered across the page.",
  aliases: ["package manager tabs", "install tabs", "npm command", "install snippet", "package install", "pnpm npm yarn bun"],
  jobs: ["show how to install a package", "let people pick their package manager", "show a setup command for every package manager"],
  changes: [
    {
      version: "0.1.1",
      date: "2026-12-05",
      note: "A switch crossfades the old command into the new one in place, so the card never changes height and the pill no longer dips below its row.",
    },
    { version: "0.1.0", date: "2026-11-19", note: "First version, before the first release: the Code block's commands, as a component of its own." },
  ],
  use: [
    "Installing a package, or any command written differently for pnpm, npm, yarn and bun.",
    "<InstallCommand commands={{ pnpm, npm, yarn, bun }} />: a Terminal card whose header switches between them, with copy.",
    "The choice is shared by every InstallCommand and CommandLine on the page, and remembered between visits: pick bun once and every command says bun.",
    'copiedNote="Paste it into your project\'s terminal." adds a toast after a copy, saying where to paste it.',
    'A server component: Shiki colours the commands on the server. With Next\'s cacheComponents on, render it inside a "use cache" scope, as CodeBlock.',
  ],
  instead: [
    { when: "One command the same for everyone", use: "Command line" },
    { when: "An install command on one line, such as in a header", use: "Command line" },
    { when: "Code to read, or a file", use: "Code block" },
    { when: "Views other than package managers to switch between", use: "Tabs" },
  ],
  motion: {
    feeling: "Quiet: the switch and copy answer; the command itself only fades to the new one.",
    moves: [
      {
        part: "package manager pill",
        trigger: "choosing a package manager",
        change: "the Segmented control's pill slides to the choice",
        role: "Segmented control's",
        audit: "choose another package manager",
      },
      { part: "command", trigger: "choosing a package manager", change: "the new command fades in", role: "fade", audit: "choose another package manager" },
      { part: "copy icon", trigger: "copying", change: "crossfades to a tick, and back after two seconds", role: "fade", audit: "copy" },
      { part: "toast", trigger: "copying, with copiedNote", change: "the Toast arrives, saying where to paste it", role: "Toast's", audit: "copy" },
    ],
    reduced: "The pill jumps; the crossfades stay.",
    donts: ["Don't slide the command sideways like a carousel: it's the same command, said another way."],
  },
  keyboard: [
    { keys: ["Tab"], does: "Reaches the package manager choice, then copy, then the command (so a long one can scroll sideways with the arrow keys)." },
    { keys: ["←", "→"], does: "In the package manager choice, moves between managers." },
    { keys: ["Enter"], does: "On copy, copies the command." },
  ],
  accessibility: [
    'The switch is a radio group named "Package manager".',
    'Copy is a named button, "Copy the command"; "Copied" is announced politely when it works.',
    "Every syntax colour is at least 4.5:1 on the card over the recess and surfaces 0 to 3 (the contrast check measures it).",
  ],
  rules: [
    { rule: "Give all four package managers; the switch always offers them all." },
    { rule: "Install commands use InstallCommand, so the reader's package manager is remembered across the page; never build tabs for them." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  preview: {
    controls: [],
    start: {},
    tools: {
      slow: "Motion at quarter speed. Pick a package manager to watch the highlight slide and the command change. Press copy to watch the tick.",
      reduced: "For people who ask for less movement: the highlight jumps instead of sliding. Fades still play.",
      taps: "Each package manager and the copy button are easy to tap, at least 44px.",
      narrow: "In a narrow space, the word Terminal is dropped so everything fits.",
    },
  },
  related: [
    { name: "Command line", when: "One command, or an install line that follows this choice" },
    { name: "Code block", when: "Code to read" },
    { name: "Segmented control", when: "The package manager switch" },
    { name: "Steps", when: "Install as the first of several steps" },
  ],
  morph: ["Switch in the header or above the card", "Terminal label"],
  usage: `import { InstallCommand } from "@/components/ui/install-command"

<InstallCommand commands={{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }} />`,
  notLike: [
    "Don't build Tabs, or a Segmented control over a CodeBlock, for package managers: this is that, and it remembers the reader's choice across the page.",
    "It replaces CodeBlock's commands prop: there is no <CodeBlock commands>.",
    "commands takes all four managers, pnpm, npm, yarn and bun, one string each; there's no packages shortcut.",
    'An async server component, as CodeBlock: under Next\'s cacheComponents, render it inside a "use cache" scope.',
  ],
  examples: [
    {
      title: "Install a package, then use it",
      code: `import { Code } from "@/components/ui/code";
import { InstallCommand } from "@/components/ui/install-command";

export async function InstallZod() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <InstallCommand
        commands={{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }}
        copiedNote="Paste it into your project's terminal."
      />
      <p className="text-body-md text-fg-secondary">
        Then import <Code>z</Code> where you check input.
      </p>
    </div>
  );
}`,
    },
    {
      title: "A command to run with the package manager's runner",
      code: `import { InstallCommand } from "@/components/ui/install-command";

export async function CreateApp() {
  return (
    <InstallCommand
      commands={{ pnpm: "pnpm create acme-app", npm: "npm create acme-app", yarn: "yarn create acme-app", bun: "bun create acme-app" }}
    />
  );
}`,
    },
  ],
};
