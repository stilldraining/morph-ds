"use client";

import { Kbd, KbdPlatform, type Platform } from "@/components/ui/kbd";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * Kbd has no states and never moves. The one thing it decides by itself is how to write the
 * keys for the reader's computer, so that's the stage's only control. One shortcut with a
 * modifier and Shift shows the most: symbols on a Mac, words elsewhere. Where a key appears
 * (a tooltip, a menu) is the hosting component's to show.
 */
const keys = ["mod", "shift", "P"] as const;

/** This computer, as Kbd reads it: the stage starts on the reader's own. */
const own = (): Platform => {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /mac|iphone|ipad/i.test(nav.userAgentData?.platform ?? nav.userAgent) ? "mac" : "other";
};

function render(s: PreviewState) {
  return (
    <KbdPlatform platform={s.computer as Platform}>
      <Kbd keys={keys} />
    </KbdPlatform>
  );
}

/** The code is the same on every computer: "mod" is ⌘ on a Mac and Ctrl elsewhere. */
function code(): Token[][] {
  return [
    [
      ["import", "keyword"],
      [" { ", "plain"],
      ["Kbd", "constant"],
      [" } ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"@/components/ui/kbd"', "string"],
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
      [" ", "plain"],
      ["<", "plain"],
      ["Kbd", "constant"],
      [" ", "plain"],
      ["keys", "function"],
      ["=", "keyword"],
      ["{[", "plain"],
      ...keys.flatMap((k, i): Token[] => [...(i ? [[", ", "plain"] as Token] : []), [`"${k}"`, "string"]]),
      ["]}", "plain"],
      [" />", "plain"],
    ],
    [["}", "plain"]],
  ];
}

export const kbdPreview: ComponentPreview = {
  render,
  code,
  file: "example.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  initial: (s) => ({ ...s, computer: own() }),
  dock: [{ key: "computer", kind: "letters", letters: { mac: "Mac", other: "Windows" } }],
};
