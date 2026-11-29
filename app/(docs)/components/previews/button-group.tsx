"use client";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The stage changes only the group itself: its variant, its size and one part's state. It's
 * always a row of three actions someone would really join, one row per colour, so the held
 * state lands on the middle part, between two neighbours. A split button's menu, or the parts
 * as icons, are what's put in a group, not the group: they're in its guide.
 */
const groups = {
  secondary: { label: "Message", parts: ["Archive", "Snooze", "Report"] },
  primary: { label: "Answer", parts: ["Reply", "Reply all", "Forward"] },
  danger: { label: "Member", parts: ["Remove", "Block", "Report"] },
};
type Variant = keyof typeof groups;

/** Held states land on the middle part, so the focus ring shows above both neighbours. Joined parts press with colour only. */
const held: Record<string, string | undefined> = { hover: "hover", pressed: "active", focus: "focus" };
const heldOn = (s: PreviewState, i: number) => (i === 1 ? { "data-force": held[s.state], disabled: s.state === "disabled" } : {});

function render(s: PreviewState) {
  const variant = s.variant as Variant;
  const size = s.size as "sm" | "md" | "lg";
  const { label, parts } = groups[variant];
  return (
    <ButtonGroup label={label}>
      {parts.map((text, i) => (
        <Button key={text} variant={variant} size={size} {...heldOn(s, i)}>
          {text}
        </Button>
      ))}
    </ButtonGroup>
  );
}

const importLine = (names: string, from: string): Token[] => [
  ["import", "keyword"],
  [` { ${names} } `, "plain"],
  ["from", "keyword"],
  [" ", "plain"],
  [`"${from}"`, "string"],
];
const attr = (key: string, value?: Token[]): Token[] => [[" ", "plain"], [key, "function"], ...(value ? ([["=", "keyword"], ...value] as Token[]) : [])];
const text = (value: string): Token[] => [[`"${value}"`, "string"]];
const open = (indent: number, name: string, attrs: Token[] = []): Token[] => [
  [`${" ".repeat(indent)}<`, "plain"],
  [name, "constant"],
  ...attrs,
  [">", "plain"],
];
const close = (indent: number, name: string): Token[] => [
  [`${" ".repeat(indent)}</`, "plain"],
  [name, "constant"],
  [">", "plain"],
];

/** The example code for a state, as coloured tokens: the same colours a Code block gives. */
function code(s: PreviewState): Token[][] {
  const variant = s.variant as Variant;
  // What every part shares: the variant and size, said once per part, as the code must.
  const look: Token[] = [...(variant !== "secondary" ? attr("variant", text(variant)) : []), ...(s.size !== "md" ? attr("size", text(s.size)) : [])];
  const second: Token[] = s.state === "disabled" ? attr("disabled") : [];
  const note: Token[][] = held[s.state] ? [[[`    {/* ${s.state} is held still on the middle part in the preview; it isn't a prop */}`, "comment"]]] : [];
  const top: Token[][] = [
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
    ...note,
  ];
  const end: Token[][] = [[["  )", "plain"]], [["}", "plain"]]];
  const { label, parts } = groups[variant];
  return [
    importLine("Button", "@/components/ui/button"),
    importLine("ButtonGroup", "@/components/ui/button-group"),
    [],
    ...top,
    open(4, "ButtonGroup", attr("label", text(label))),
    ...parts.map((p, i): Token[] => [...open(6, "Button", [...look, ...(i === 1 ? second : [])]), [p, "plain"], ...close(0, "Button")]),
    close(4, "ButtonGroup"),
    ...end,
  ];
}

export const buttonGroupPreview: ComponentPreview = {
  render,
  code,
  file: "example.tsx",
  // Every colour has its own real row, so no choice is ever greyed out.
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [
    {
      key: "variant",
      kind: "swatches",
      swatch: {
        secondary: "bg-lift-pressed border-line-default",
        primary: "bg-brand border-transparent",
        danger: "bg-danger border-transparent",
      },
    },
    { key: "size", kind: "letters", letters: { sm: "S", md: "M", lg: "L" } },
    { key: "state", kind: "stepper" },
  ],
};
