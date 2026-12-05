"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipPreview } from "@/components/ui/tooltip";
import { cn } from "@/lib/cn";

import { SideBottom, SideLeft, SideRight, SideTop } from "./pictures";
import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * A tooltip can't show without a trigger, so the stage gives it the smallest one it needs, a
 * fixed icon-only button, which is never a control. The stage changes the tooltip itself: its
 * side, its alignment and its shortcut. It's always drawn where it rests, the anchor gap from
 * its trigger, so every change shows at once. The trigger is live: point at it or tab to it and
 * the drawing steps aside for the real one, which waits, then rises in the same place.
 */
const content = "Copy";
const shortcut = ["mod", "C"] as const;

/**
 * Held open: the trigger stays put at the centre, as it does live, and the tooltip is placed
 * around it, the anchor gap (6px) away, on the side and at the end chosen. Tailwind needs each
 * class written out, so each placement has its own.
 */
const sides: Record<string, string> = {
  top: "[&>[role=tooltip]]:bottom-full [&>[role=tooltip]]:mb-1.5",
  right: "[&>[role=tooltip]]:left-full [&>[role=tooltip]]:ml-1.5",
  bottom: "[&>[role=tooltip]]:top-full [&>[role=tooltip]]:mt-1.5",
  left: "[&>[role=tooltip]]:right-full [&>[role=tooltip]]:mr-1.5",
};
const across: Record<string, string> = {
  start: "[&>[role=tooltip]]:left-0",
  center: "[&>[role=tooltip]]:left-1/2 [&>[role=tooltip]]:-translate-x-1/2",
  end: "[&>[role=tooltip]]:right-0",
};
const down: Record<string, string> = {
  start: "[&>[role=tooltip]]:top-0",
  center: "[&>[role=tooltip]]:top-1/2 [&>[role=tooltip]]:-translate-y-1/2",
  end: "[&>[role=tooltip]]:bottom-0",
};

function Example({ s }: { s: PreviewState }) {
  // While the pointer is on the trigger or focus is in it, the real tooltip has the spot.
  const [live, setLive] = React.useState(false);
  const keys = s.shortcut === "on" ? shortcut : undefined;
  const trigger = (
    <span
      className="inline-flex"
      onPointerEnter={() => setLive(true)}
      onPointerLeave={() => setLive(false)}
      onFocus={() => setLive(true)}
      onBlur={() => setLive(false)}
    >
      <Tooltip content={content} shortcut={keys} side={s.side as "top"} align={s.align as "center"}>
        <Button variant="ghost" icon={<Copy />} label={content} />
      </Tooltip>
    </span>
  );
  return (
    <span
      className={cn(
        "relative inline-flex [&>[role=tooltip]]:absolute [&>[role=tooltip]]:w-max",
        sides[s.side],
        s.side === "top" || s.side === "bottom" ? across[s.align] : down[s.align],
        // The drawing fades as the real one takes the spot, and back once it has gone (its 100ms fade).
        "[&>[role=tooltip]]:transition-opacity [&>[role=tooltip]]:duration-150 [&>[role=tooltip]]:ease-out",
        live ? "[&>[role=tooltip]]:opacity-0" : "[&>[role=tooltip]]:delay-100",
      )}
    >
      <TooltipPreview content={content} shortcut={keys}>
        {trigger}
      </TooltipPreview>
    </span>
  );
}

const render = (s: PreviewState) => <Example s={s} />;

/** The example code, as coloured tokens: the same colours a Code block gives. */
function code(s: PreviewState): Token[][] {
  const attrs: Token[] = [
    [" ", "plain"],
    ["content", "function"],
    ["=", "keyword"],
    [`"${content}"`, "string"],
  ];
  if (s.shortcut === "on")
    attrs.push(
      [" ", "plain"],
      ["shortcut", "function"],
      ["=", "keyword"],
      ["{[", "plain"],
      ['"mod"', "string"],
      [", ", "plain"],
      ['"C"', "string"],
      ["]}", "plain"],
    );
  if (s.side !== "top") attrs.push([" ", "plain"], ["side", "function"], ["=", "keyword"], [`"${s.side}"`, "string"]);
  if (s.align !== "center") attrs.push([" ", "plain"], ["align", "function"], ["=", "keyword"], [`"${s.align}"`, "string"]);
  const importLine = (names: string, from: string): Token[] => [
    ["import", "keyword"],
    [` { ${names} } `, "plain"],
    ["from", "keyword"],
    [" ", "plain"],
    [`"${from}"`, "string"],
  ];
  return [
    importLine("Copy", "lucide-react"),
    importLine("Button", "@/components/ui/button"),
    importLine("Tooltip", "@/components/ui/tooltip"),
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["CopyButton", "function"],
      ["() {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    [["    <", "plain"], ["Tooltip", "constant"], ...attrs, [">", "plain"]],
    [
      ["      <", "plain"],
      ["Button", "constant"],
      [" ", "plain"],
      ["variant", "function"],
      ["=", "keyword"],
      ['"ghost"', "string"],
      [" ", "plain"],
      ["icon", "function"],
      ["=", "keyword"],
      ["{<", "plain"],
      ["Copy", "constant"],
      [" />}", "plain"],
      [" ", "plain"],
      ["label", "function"],
      ["=", "keyword"],
      [`"${content}"`, "string"],
      [" />", "plain"],
    ],
    [
      ["    </", "plain"],
      ["Tooltip", "constant"],
      [">", "plain"],
    ],
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const tooltipPreview: ComponentPreview = {
  render,
  code,
  file: "copy-button.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [
    { key: "side", kind: "pictures", pictures: { top: SideTop, right: SideRight, bottom: SideBottom, left: SideLeft } },
    { key: "align", kind: "letters", letters: { start: "Start", center: "Centre", end: "End" } },
    { key: "shortcut", kind: "letters", letters: { on: "Keys", off: "No keys" } },
  ],
};
