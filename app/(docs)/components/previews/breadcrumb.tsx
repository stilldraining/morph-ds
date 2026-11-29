"use client";

import * as React from "react";

import { Breadcrumb } from "@/components/ui/breadcrumb";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The breadcrumb alone, as wide as reading text. With the room it shows the whole trail; the
 * rail's Narrow tool gives it a narrow container, and it becomes one link back to the parent by
 * itself. Its links are live; a state can also be held on the parent's link, the one link both
 * forms share. A page title under it, or a panel around it, would be a scene: they're in its guide.
 */
const trail = [{ label: "Billing", href: "#billing" }, { label: "Invoices", href: "#invoices" }, { label: "INV-2041" }] as const;

/** Held states the stage shows still; the rest are the reader's own pointer and keyboard. */
const held: Record<string, string | undefined> = { hover: "hover", focus: "focus" };

function Trail({ s }: { s: PreviewState }) {
  const ref = React.useRef<HTMLDivElement>(null);
  // The breadcrumb takes no state of its own, so a held state goes onto the parent's link
  // after it's drawn: the trail's last link, or the narrow form's link back.
  React.useLayoutEffect(() => {
    for (const a of ref.current?.querySelectorAll<HTMLAnchorElement>(`a[href="${trail[1].href}"]`) ?? []) {
      const force = held[s.state];
      if (force) a.setAttribute("data-force", force);
      else a.removeAttribute("data-force");
    }
  }, [s.state]);
  return (
    <div
      ref={ref}
      // Links to nowhere on the stage: pointing, pressing and tabbing are what they're here for.
      onClickCapture={(event) => (event.target as Element).closest("a") && event.preventDefault()}
      className="w-full max-w-reading"
    >
      <Breadcrumb items={trail} />
    </div>
  );
}

const render = (s: PreviewState) => <Trail s={s} />;

/** The example code, as coloured tokens. Its width isn't in it: the breadcrumb measures its own container. */
function code(s: PreviewState): Token[][] {
  const item = (label: string, href?: string): Token[] => [
    ["        { ", "plain"],
    ["label", "function"],
    [": ", "plain"],
    [`"${label}"`, "string"],
    ...(href
      ? ([
          [", ", "plain"],
          ["href", "function"],
          [": ", "plain"],
          [`"${href}"`, "string"],
        ] as Token[])
      : []),
    [" },", "plain"],
  ];
  return [
    [
      ["import", "keyword"],
      [" { ", "plain"],
      ["Breadcrumb", "constant"],
      [" } ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"@/components/ui/breadcrumb"', "string"],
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
      [" (", "plain"],
    ],
    ...(held[s.state] ? [[[`    {/* ${s.state} is held still in the preview; it isn't a prop */}`, "comment"]] as Token[]] : []),
    [
      ["    <", "plain"],
      ["Breadcrumb", "constant"],
    ],
    [
      ["      ", "plain"],
      ["items", "function"],
      ["={[", "plain"],
    ],
    item("Billing", "/billing"),
    item("Invoices", "/billing/invoices"),
    item(trail[2].label),
    [["      ]}", "plain"]],
    [["    />", "plain"]],
    [["  )", "plain"]],
    [["}", "plain"]],
  ];
}

export const breadcrumbPreview: ComponentPreview = {
  render,
  code,
  file: "example.tsx",
  // Every state is on the parent's link, which the trail and the narrow form both show, so nothing is ever greyed out.
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [{ key: "state", kind: "stepper" }],
};
