"use client";

import { CommandLine } from "@/components/ui/command-line";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The Command line's own code branches on its label: that's the dock. The rest is live: the
 * hint is a real tooltip on the command (point at it, or Tab to it), and copy crossfades to a
 * tick. commands, which follows the package manager chosen on an Install command, changes only
 * which words it shows, so it stays in the guide.
 */
const command = "npm install @acme/storage";
const hint = "Adds the storage client to your project.";

function render(s: PreviewState) {
  return <CommandLine command={command} hint={hint} label={s.label === "install" ? "Install" : undefined} />;
}

const attr = (key: string, value: string): Token[] => [
  ["      ", "plain"],
  [key, "function"],
  ["=", "keyword"],
  [`"${value}"`, "string"],
];

/** The example code: the CommandLine, with its label when it has one. */
function code(s: PreviewState): Token[][] {
  return [
    [
      ["import", "keyword"],
      [" { CommandLine } ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"@/components/ui/command-line"', "string"],
    ],
    [],
    [
      ["export function", "keyword"],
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
      ["CommandLine", "constant"],
    ],
    ...(s.label === "install" ? [attr("label", "Install")] : []),
    attr("command", command),
    attr("hint", hint),
    [["    />", "plain"]],
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const commandLinePreview: ComponentPreview = {
  render,
  code,
  file: "install-storage.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [{ key: "label", kind: "letters", letters: { none: "None", install: "Install" } }],
};
