"use client";

import { Code } from "@/components/ui/code";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * Code's own code branches on its tone: that's the dock. Nothing else about it changes, and
 * nothing moves, so the stage has no rail. The sentence it usually sits in is a scene, so the
 * stage shows the lozenge alone, with what each tone is for: a prop in text, a type, a default.
 */
const shown: Record<string, string> = { default: "formatBytes()", brand: '"sm" | "md"', secondary: '"md"' };

function render(s: PreviewState) {
  return <Code tone={s.tone as "default" | "brand" | "secondary"}>{shown[s.tone]}</Code>;
}

/** The example code: the Code, with its tone when it isn't the default. */
function code(s: PreviewState): Token[][] {
  const tone: Token[] =
    s.tone === "default"
      ? []
      : [
          [" ", "plain"],
          ["tone", "function"],
          ["=", "keyword"],
          [`"${s.tone}"`, "string"],
        ];
  return [
    [
      ["import", "keyword"],
      [" { Code } ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"@/components/ui/code"', "string"],
    ],
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["Example", "function"],
      ["() {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" <", "plain"],
      ["Code", "constant"],
      ...tone,
      [">", "plain"],
      [shown[s.tone], "plain"],
      ["</", "plain"],
      ["Code", "constant"],
      [">;", "plain"],
    ],
    [["}", "plain"]],
  ];
}

export const codePreview: ComponentPreview = {
  render,
  code,
  file: "example.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [{ key: "tone", kind: "letters", letters: { default: "Default", brand: "Brand", secondary: "Secondary" } }],
};
