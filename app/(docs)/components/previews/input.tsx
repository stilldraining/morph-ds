"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, type InputSize } from "@/components/ui/input";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The stage changes the Input itself: its size, what's inside its frame, and its state. Each
 * thing inside is a field someone would really make, so every choice reads as real. At rest
 * it's live: type in it, and focus shows the ring. Invalid isn't here: an Input goes red only
 * inside a Field, which shows its error, so that's the Field's page.
 */
type Inside = "none" | "icon" | "prefix" | "suffix" | "action" | "password";
const fields: Record<Inside, { label: string; placeholder?: string; value?: string }> = {
  none: { label: "Name", placeholder: "Ada Lovelace" },
  icon: { label: "Search", placeholder: "Search" },
  prefix: { label: "Website", placeholder: "example.com" },
  suffix: { label: "Weight", placeholder: "0" },
  action: { label: "Search", value: "Quarterly report" },
  password: { label: "Password", value: "correct horse" },
};

/** Held states the stage shows still; read-only and disabled are props. */
const held: Record<string, string | undefined> = { hover: "hover", focus: "focus" };

function Example({ s }: { s: PreviewState }) {
  const inside = s.inside as Inside;
  const { label, placeholder, value } = fields[inside];
  const ref = React.useRef<HTMLInputElement>(null);
  // Each field starts with its own text: render keys it by what's inside.
  const [text, setText] = React.useState(value ?? "");
  // The Input takes no state of its own, so a held state goes onto its frame after it's drawn.
  React.useLayoutEffect(() => {
    const frame = ref.current?.parentElement;
    if (!frame) return;
    const force = held[s.state];
    if (force) frame.setAttribute("data-force", force);
    else frame.removeAttribute("data-force");
  });
  return (
    <div className="w-full max-w-inspector">
      <Input
        ref={ref}
        aria-label={label}
        size={s.size as InputSize}
        placeholder={placeholder}
        value={text}
        onChange={(event) => setText(event.target.value)}
        type={inside === "password" ? "password" : "text"}
        icon={inside === "icon" ? <Search /> : undefined}
        prefix={inside === "prefix" ? "https://" : undefined}
        suffix={inside === "suffix" ? "kg" : undefined}
        action={inside === "action" ? <Button variant="ghost" size="xs" icon={<X />} label="Clear" onClick={() => setText("")} /> : undefined}
        readOnly={s.state === "readonly"}
        disabled={s.state === "disabled"}
      />
    </div>
  );
}

const render = (s: PreviewState) => <Example key={s.inside} s={s} />;

/** The example code, as coloured tokens: the same colours a Code block gives. */
function code(s: PreviewState): Token[][] {
  const inside = s.inside as Inside;
  const { label, placeholder } = fields[inside];
  const attrs: Token[][] = [];
  const attr = (key: string, value?: Token[]) =>
    attrs.push([["      ", "plain"], [key, "function"], ...(value ? ([["=", "keyword"], ...value] as Token[]) : [])]);
  const text = (v: string): Token[] => [[`"${v}"`, "string"]];
  const jsx = (name: string, props = ""): Token[] => [
    ["{<", "plain"],
    [name, "constant"],
    [`${props} />}`, "plain"],
  ];
  attr("aria-label", text(label));
  if (s.size !== "md") attr("size", text(s.size));
  if (inside === "password") attr("type", text("password"));
  if (inside === "icon") attr("icon", jsx("Search"));
  if (inside === "prefix") attr("prefix", text("https://"));
  if (inside === "suffix") attr("suffix", text("kg"));
  if (inside === "action") attr("action", jsx("Button", ' variant="ghost" size="xs" icon={<X />} label="Clear" onClick={clear}'));
  if (placeholder) attr("placeholder", text(placeholder));
  if (s.state === "readonly") attr("readOnly");
  if (s.state === "disabled") attr("disabled");
  const importLine = (names: string, from: string): Token[] => [
    ["import", "keyword"],
    [` { ${names} } `, "plain"],
    ["from", "keyword"],
    [" ", "plain"],
    [`"${from}"`, "string"],
  ];
  return [
    ...(inside === "icon" ? [importLine("Search", "lucide-react")] : []),
    ...(inside === "action" ? [importLine("X", "lucide-react"), importLine("Button", "@/components/ui/button")] : []),
    importLine("Input", "@/components/ui/input"),
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["Example", "function"],
      [inside === "action" ? "({ clear }: { clear: () => void }) {" : "() {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    ...(held[s.state] ? [[[`    {/* ${s.state} is held still in the preview; it isn't a prop */}`, "comment"]] as Token[]] : []),
    [
      ["    <", "plain"],
      ["Input", "constant"],
    ],
    ...attrs,
    [["    />", "plain"]],
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const inputPreview: ComponentPreview = {
  render,
  code,
  file: "example.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [
    { key: "size", kind: "letters", letters: { sm: "S", md: "M", lg: "L" } },
    { key: "inside", kind: "stepper" },
    { key: "state", kind: "stepper" },
  ],
};
