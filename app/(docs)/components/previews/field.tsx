"use client";

import * as React from "react";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The stage changes the Field itself: its label (required or optional), its hint, and its
 * state. At rest it's live: type something that isn't an email and leave the field, and its
 * own check shows the error. Invalid is the invalid prop, stepped into, so the error makes its
 * whole arrival. The field sits at the top of a box of fixed height, so the error opens
 * downward, as in a form, and nothing above it moves.
 */
const label = "Email";
const hint = "We'll send the receipt here.";
/** One FieldError per way it can fail, each saying how to fix it; the last, with no match, is the server's. */
const errors = [
  { match: "valueMissing", text: "Enter your email address." },
  { match: "typeMismatch", text: "Enter an email address like name@example.com." },
  { match: undefined, text: "An account already uses this email." },
] as const;

/** Held states the stage shows still; invalid and disabled are props. */
const held: Record<string, string | undefined> = { focus: "focus" };

function Example({ s }: { s: PreviewState }) {
  const ref = React.useRef<HTMLInputElement>(null);
  // Focus goes onto the control's frame after it's drawn: the ring is the Input's.
  React.useLayoutEffect(() => {
    const frame = ref.current?.parentElement;
    if (!frame) return;
    const force = held[s.state];
    if (force) frame.setAttribute("data-force", force);
    else frame.removeAttribute("data-force");
  });
  return (
    <div className="flex h-40 w-full max-w-inspector flex-col">
      <Field invalid={s.state === "invalid"} disabled={s.state === "disabled"}>
        <FieldLabel optional={s.label === "optional"}>{label}</FieldLabel>
        {s.hint === "on" && <FieldDescription>{hint}</FieldDescription>}
        <Input ref={ref} type="email" required={s.label !== "optional"} placeholder="name@example.com" />
        {errors.map(({ match, text }) => (
          <FieldError key={text} match={match}>
            {text}
          </FieldError>
        ))}
      </Field>
    </div>
  );
}

const render = (s: PreviewState) => <Example s={s} />;

const open = (indent: number, name: string, attrs: Token[] = [], self = false): Token[] => [
  [`${" ".repeat(indent)}<`, "plain"],
  [name, "constant"],
  ...attrs,
  [self ? " />" : ">", "plain"],
];
const close = (name: string): Token[] => [
  ["</", "plain"],
  [name, "constant"],
  [">", "plain"],
];
const attr = (key: string, value?: string): Token[] => [
  [" ", "plain"],
  [key, "function"],
  ...(value === undefined
    ? []
    : ([
        ["=", "keyword"],
        [`"${value}"`, "string"],
      ] as Token[])),
];

const line = (indent: number, name: string, text: string, attrs: Token[] = []): Token[] => [...open(indent, name, attrs), [text, "plain"], ...close(name)];

/** The example code, as coloured tokens: the same colours a Code block gives. */
function code(s: PreviewState): Token[][] {
  const optional = s.label === "optional";
  const importLine = (names: string, from: string): Token[] => [
    ["import", "keyword"],
    [` { ${names} } `, "plain"],
    ["from", "keyword"],
    [" ", "plain"],
    [`"${from}"`, "string"],
  ];
  const fieldAttrs = [...(s.state === "invalid" ? attr("invalid") : []), ...(s.state === "disabled" ? attr("disabled") : [])];
  return [
    importLine(`Field${s.hint === "on" ? ", FieldDescription" : ""}, FieldError, FieldLabel`, "@/components/ui/field"),
    importLine("Input", "@/components/ui/input"),
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["EmailField", "function"],
      ["() {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    ...(held[s.state] ? [[[`    {/* ${s.state} is held still in the preview; it isn't a prop */}`, "comment"]] as Token[]] : []),
    open(4, "Field", fieldAttrs),
    line(6, "FieldLabel", label, optional ? attr("optional") : []),
    ...(s.hint === "on" ? [line(6, "FieldDescription", hint)] : []),
    open(6, "Input", [...attr("type", "email"), ...(optional ? [] : attr("required")), ...attr("placeholder", "name@example.com")], true),
    ...errors.map(({ match, text }) => line(6, "FieldError", text, match ? attr("match", match) : [])),
    [["    ", "plain"] as Token, ...close("Field")],
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const fieldPreview: ComponentPreview = {
  render,
  code,
  file: "email-field.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [
    { key: "label", kind: "letters", letters: { required: "Required", optional: "Optional" } },
    { key: "hint", kind: "letters", letters: { on: "Hint", off: "No hint" } },
    { key: "state", kind: "stepper" },
  ],
};
