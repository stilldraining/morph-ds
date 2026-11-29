"use client";

import * as React from "react";
import { CalendarDays, List, SquareKanban } from "lucide-react";

import { SegmentedControl, type SegmentedControlSize } from "@/components/ui/segmented-control";

import { IconBefore, IconOnly, NoIcon } from "./pictures";
import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The stage changes the control itself: its size, its icons, its track and its state.
 * (fullWidth only takes the width it's given, and a fifth control wouldn't fit a phone's dock.) At rest it's live: choose an option and the pill glides there, which is its motion.
 * A held state lands on an option: hover on one that isn't chosen, focus on the chosen one,
 * where Tab puts it.
 */
const views = [
  { value: "list", label: "List", Glyph: List, name: "List" },
  { value: "board", label: "Board", Glyph: SquareKanban, name: "SquareKanban" },
  { value: "calendar", label: "Calendar", Glyph: CalendarDays, name: "CalendarDays" },
] as const;
type View = (typeof views)[number]["value"];

/** Held states the stage shows still, and which option each lands on. */
const held: Record<string, string | undefined> = { hover: "hover", focus: "focus" };

function Views({ s }: { s: PreviewState }) {
  const [view, setView] = React.useState<View>("list");
  const ref = React.useRef<HTMLDivElement>(null);
  // The control takes no state of its own, so a held state goes onto an option after it's
  // drawn: hover on the first option that isn't chosen, focus on the chosen one.
  React.useLayoutEffect(() => {
    const options = [...(ref.current?.querySelectorAll<HTMLButtonElement>("[role=radio]") ?? [])];
    for (const option of options) option.removeAttribute("data-force");
    const force = held[s.state];
    const target =
      s.state === "focus" ? options.find((o) => o.getAttribute("aria-checked") === "true") : options.find((o) => o.getAttribute("aria-checked") !== "true");
    if (force && target) target.setAttribute("data-force", force);
  });
  const options = views.map(({ value, label, Glyph }) => ({
    value,
    label,
    ...(s.icon !== "none" ? { icon: <Glyph /> } : {}),
    ...(s.icon === "only" ? { iconOnly: true } : {}),
  }));
  return (
    <div ref={ref} className="flex justify-center">
      <SegmentedControl
        label="View"
        value={view}
        onValueChange={setView}
        options={options}
        size={s.size as SegmentedControlSize}
        plain={s.track === "off"}
        disabled={s.state === "disabled"}
      />
    </div>
  );
}

const render = (s: PreviewState) => <Views s={s} />;

/** The example code, as coloured tokens: the same colours a Code block gives. */
function code(s: PreviewState): Token[][] {
  const attrs: Token[][] = [];
  const attr = (key: string, value?: Token[]) =>
    attrs.push([["      ", "plain"], [key, "function"], ...(value ? ([["=", "keyword"], ...value] as Token[]) : [])]);
  attr("label", [['"View"', "string"]]);
  attr("value", [["{view}", "plain"]]);
  attr("onValueChange", [["{setView}", "plain"]]);
  attr("options", [["{views}", "plain"]]);
  if (s.size !== "sm") attr("size", [[`"${s.size}"`, "string"]]);
  if (s.track === "off") attr("plain");
  if (s.state === "disabled") attr("disabled");
  const option = ({ value, label, name }: (typeof views)[number]): Token[] => [
    ["  { ", "plain"],
    ["value", "function"],
    [": ", "plain"],
    [`"${value}"`, "string"],
    [", ", "plain"],
    ["label", "function"],
    [": ", "plain"],
    [`"${label}"`, "string"],
    ...(s.icon !== "none"
      ? ([
          [", ", "plain"],
          ["icon", "function"],
          [": <", "plain"],
          [name, "constant"],
          [" />", "plain"],
        ] as Token[])
      : []),
    ...(s.icon === "only"
      ? ([
          [", ", "plain"],
          ["iconOnly", "function"],
          [": ", "plain"],
          ["true", "keyword"],
        ] as Token[])
      : []),
    [" },", "plain"],
  ];
  const importLine = (names: string, from: string): Token[] => [
    ["import", "keyword"],
    [` { ${names} } `, "plain"],
    ["from", "keyword"],
    [" ", "plain"],
    [`"${from}"`, "string"],
  ];
  return [
    [
      ['"use client"', "string"],
      [";", "plain"],
    ],
    [],
    importLine("useState", "react"),
    ...(s.icon !== "none" ? [importLine(views.map((v) => v.name).join(", "), "lucide-react")] : []),
    importLine("SegmentedControl", "@/components/ui/segmented-control"),
    [],
    [
      ["const", "keyword"],
      [" views = [", "plain"],
    ],
    ...views.map(option),
    [
      ["] ", "plain"],
      ["as const", "keyword"],
      [";", "plain"],
    ],
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["ViewSwitch", "function"],
      ["() {", "plain"],
    ],
    [
      ["  const", "keyword"],
      [" [view, setView] = ", "plain"],
      ["useState", "function"],
      ['("list");', "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    ...(held[s.state] ? [[[`    {/* ${s.state} is held still in the preview; it isn't a prop */}`, "comment"]] as Token[]] : []),
    [
      ["    <", "plain"],
      ["SegmentedControl", "constant"],
    ],
    ...attrs,
    [["    />", "plain"]],
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const segmentedControlPreview: ComponentPreview = {
  render,
  code,
  file: "view-switch.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [
    { key: "size", kind: "letters", letters: { sm: "S", md: "M", lg: "L" } },
    { key: "icon", kind: "pictures", pictures: { none: NoIcon, before: IconBefore, only: IconOnly } },
    { key: "track", kind: "letters", letters: { on: "Track", off: "Plain" } },
    { key: "state", kind: "stepper" },
  ],
};
