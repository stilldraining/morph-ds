"use client";

import { CommandLine } from "@/components/ui/command-line";
import { Step, Steps } from "@/components/ui/steps";

import type { ComponentPreview, Token } from "./types";

/*
 * Steps are still: no states, and no prop that changes how they look (titleAs changes only the
 * heading's level). What their own code responds to is the width of their space: from 448px each
 * number sits beside its title, narrower it stands above it. So the stage is one fixed list, as
 * wide as a form, with no dock, on a tall stage; the rail's Narrow tool puts it in a 320px
 * space. The first step has content, a command, to show it sharing the title's edge.
 */
const command = "pnpm add @acme/storage";

function render() {
  return (
    <div className="w-full max-w-form">
      <Steps>
        <Step title="Install the client" description="It talks to the bucket for you.">
          <CommandLine command={command} />
        </Step>
        <Step title="Add your key" description="Copy it from Settings, under Storage, into .env.local." />
        <Step title="Restart the server" description="It reads the key when it starts." />
      </Steps>
    </div>
  );
}

const open = (indent: number, name: string, attrs: string, end = ">"): Token[] => [
  [`${" ".repeat(indent)}<`, "plain"],
  [name, "constant"],
  [` ${attrs}`, "plain"],
  [end, "plain"],
];
const close = (indent: number, name: string): Token[] => [
  [`${" ".repeat(indent)}</`, "plain"],
  [name, "constant"],
  [">", "plain"],
];
const importLine = (names: string, from: string): Token[] => [
  ["import", "keyword"],
  [` { ${names} } `, "plain"],
  ["from", "keyword"],
  [" ", "plain"],
  [`"${from}"`, "string"],
];

/** The example code: the list written out. Nothing on the stage changes it. */
function code(): Token[][] {
  return [
    importLine("CommandLine", "@/components/ui/command-line"),
    importLine("Step, Steps", "@/components/ui/steps"),
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["ConnectStorage", "function"],
      ["() {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    [
      ["    <", "plain"],
      ["Steps", "constant"],
      [">", "plain"],
    ],
    open(6, "Step", 'title="Install the client" description="It talks to the bucket for you."'),
    open(8, "CommandLine", `command="${command}"`, " />"),
    close(6, "Step"),
    open(6, "Step", 'title="Add your key" description="Copy it from Settings, under Storage, into .env.local."', " />"),
    open(6, "Step", 'title="Restart the server" description="It reads the key when it starts."', " />"),
    close(4, "Steps"),
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const stepsPreview: ComponentPreview = {
  render,
  code,
  file: "connect-storage.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  // Narrowed, the numbers stand above their titles and the list grows taller.
  tall: true,
  dock: [],
};
