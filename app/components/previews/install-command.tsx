"use client";

import { InstallCommandFrame } from "@/components/ui/install-command-frame";
import type { PackageManager } from "@/lib/package-manager";

import { toHtml } from "./highlight";
import type { ComponentPreview, Token } from "./types";

/*
 * The Install command has no prop that changes how it looks: the stage is one card, with no
 * dock, and all of it is live. The switch moves its pill and fades the new command in, and the
 * choice is the page's (the Install line at the top follows it, as an app's would). Copy
 * crossfades to a tick. What its code reads of the reader's setup is its width: under 384px
 * "Terminal" gives way, which the rail's Narrow tool shows. InstallCommand colours on the
 * server, so the stage draws its client half with the same HTML.
 */
const install: Record<PackageManager, string> = {
  pnpm: "pnpm add @acme/storage",
  npm: "npm install @acme/storage",
  yarn: "yarn add @acme/storage",
  bun: "bun add @acme/storage",
};
/** A command coloured as Shiki colours bash: the program as a function, its words as strings. */
const shell = (command: string) => {
  const [program, ...words] = command.split(" ");
  return { html: toHtml([[[program, "function"], ...words.map((w): Token => [` ${w}`, "string"])]]), text: command };
};
const commands = Object.fromEntries(Object.entries(install).map(([manager, command]) => [manager, shell(command)])) as Record<
  PackageManager,
  { html: string; text: string }
>;

function render() {
  return (
    <div className="w-full max-w-form">
      <InstallCommandFrame commands={commands} />
    </div>
  );
}

/** The example code: the InstallCommand. Nothing on the stage changes it. */
function code(): Token[][] {
  return [
    [
      ["import", "keyword"],
      [" { InstallCommand } ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"@/components/ui/install-command"', "string"],
    ],
    [],
    [
      ["export async function", "keyword"],
      [" ", "plain"],
      ["InstallStorage", "function"],
      ["() {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    [
      ["    <", "plain"],
      ["InstallCommand", "constant"],
    ],
    [
      ["      ", "plain"],
      ["commands", "function"],
      ["=", "keyword"],
      ["{{", "plain"],
    ],
    ...(Object.entries(install) as [PackageManager, string][]).map(([manager, command]): Token[] => [
      [`        ${manager}: `, "plain"],
      [`"${command}"`, "string"],
      [",", "plain"],
    ]),
    [["      }}", "plain"]],
    [["    />", "plain"]],
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const installCommandPreview: ComponentPreview = {
  render,
  code,
  file: "install-storage.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [],
};
