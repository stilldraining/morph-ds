"use client";

import { CodeBlockFrame } from "@/components/ui/code-block-frame";

import { toHtml, toText } from "./highlight";
import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The Code block's own code branches on lineNumbers: that's the dock. The rest is live: copy
 * (the icon crossfades to a tick) and Show all, since the file is long enough to fold to its
 * 12-line peek. CodeBlock colours on the server, so the stage draws its client half,
 * CodeBlockFrame, with the same HTML.
 */
const source: Token[][] = [
  [
    ["const", "keyword"],
    [" units ", "plain"],
    ["=", "keyword"],
    [" [", "plain"],
    ['"B"', "string"],
    [", ", "plain"],
    ['"KB"', "string"],
    [", ", "plain"],
    ['"MB"', "string"],
    [", ", "plain"],
    ['"GB"', "string"],
    ["];", "plain"],
  ],
  [],
  [["/** Bytes as a short size: 1536 is 1.5 KB. */", "comment"]],
  [
    ["export function", "keyword"],
    [" ", "plain"],
    ["formatBytes", "function"],
    ["(bytes", "plain"],
    [":", "keyword"],
    [" ", "plain"],
    ["number", "constant"],
    [") {", "plain"],
  ],
  [
    ["  let", "keyword"],
    [" size ", "plain"],
    ["=", "keyword"],
    [" bytes;", "plain"],
  ],
  [
    ["  let", "keyword"],
    [" unit ", "plain"],
    ["=", "keyword"],
    [" ", "plain"],
    ["0", "constant"],
    [";", "plain"],
  ],
  [
    ["  while", "keyword"],
    [" (size ", "plain"],
    [">=", "keyword"],
    [" ", "plain"],
    ["1024", "constant"],
    [" ", "plain"],
    ["&&", "keyword"],
    [" unit ", "plain"],
    ["<", "keyword"],
    [" units.", "plain"],
    ["length", "constant"],
    [" ", "plain"],
    ["-", "keyword"],
    [" ", "plain"],
    ["1", "constant"],
    [") {", "plain"],
  ],
  [
    ["    size ", "plain"],
    ["/=", "keyword"],
    [" ", "plain"],
    ["1024", "constant"],
    [";", "plain"],
  ],
  [
    ["    unit", "plain"],
    ["++", "keyword"],
    [";", "plain"],
  ],
  [["  }", "plain"]],
  [
    ["  return", "keyword"],
    [" ", "plain"],
    ["`${", "string"],
    ["size.", "plain"],
    ["toFixed", "function"],
    ["(unit ", "plain"],
    ["===", "keyword"],
    [" ", "plain"],
    ["0", "constant"],
    [" ", "plain"],
    ["?", "keyword"],
    [" ", "plain"],
    ["0", "constant"],
    [" ", "plain"],
    [":", "keyword"],
    [" ", "plain"],
    ["1", "constant"],
    [")", "plain"],
    ["} ${", "string"],
    ["units[unit]", "plain"],
    ["}`", "string"],
    [";", "plain"],
  ],
  [["}", "plain"]],
  [],
  [['/** A short size back to bytes: "1.5 KB" is 1536. */', "comment"]],
  [
    ["export function", "keyword"],
    [" ", "plain"],
    ["parseBytes", "function"],
    ["(text", "plain"],
    [":", "keyword"],
    [" ", "plain"],
    ["string", "constant"],
    [") {", "plain"],
  ],
  [
    ["  const", "keyword"],
    [" [amount, unit] ", "plain"],
    ["=", "keyword"],
    [" text.", "plain"],
    ["split", "function"],
    ["(", "plain"],
    ['" "', "string"],
    [");", "plain"],
  ],
  [
    ["  return", "keyword"],
    [" ", "plain"],
    ["Number", "function"],
    ["(amount) ", "plain"],
    ["*", "keyword"],
    [" ", "plain"],
    ["1024", "constant"],
    [" ", "plain"],
    ["**", "keyword"],
    [" units.", "plain"],
    ["indexOf", "function"],
    ["(unit);", "plain"],
  ],
  [["}", "plain"]],
];

const html = toHtml(source);
const text = toText(source);

function render(s: PreviewState) {
  return (
    <div className="w-full max-w-reading">
      <CodeBlockFrame title="lib/format.ts" html={html} text={text} lineNumbers={s.numbers === "on"} />
    </div>
  );
}

/** The example code: the CodeBlock, numbered or not. */
function code(s: PreviewState): Token[][] {
  return [
    [
      ["import", "keyword"],
      [" { CodeBlock } ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"@/components/ui/code-block"', "string"],
    ],
    [],
    [
      ["export async function", "keyword"],
      [" ", "plain"],
      ["FormatSource", "function"],
      ["({ source }: { source: string }) {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" <", "plain"],
      ["CodeBlock", "constant"],
      [" ", "plain"],
      ["code", "function"],
      ["=", "keyword"],
      ["{source}", "plain"],
      [" ", "plain"],
      ["lang", "function"],
      ["=", "keyword"],
      ['"ts"', "string"],
      [" ", "plain"],
      ["title", "function"],
      ["=", "keyword"],
      ['"lib/format.ts"', "string"],
      ...(s.numbers === "on"
        ? ([
            [" ", "plain"],
            ["lineNumbers", "function"],
          ] as Token[])
        : []),
      [" />;", "plain"],
    ],
    [["}", "plain"]],
  ];
}

export const codeBlockPreview: ComponentPreview = {
  render,
  code,
  file: "format-docs.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  // Eighteen lines: folded to 12 under the header, and room to open in full without the dock moving.
  tall: "extra",
  dock: [{ key: "numbers", kind: "letters", letters: { off: "Off", on: "On" } }],
};
