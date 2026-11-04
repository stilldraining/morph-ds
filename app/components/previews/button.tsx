"use client";

import { ChevronDown, createLucideIcon, Download, Pencil, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The icon picker's pictures, round 5's: a line for the label, a small square for the
 * icon, a chevron for an icon after. No button outline, since at 16px it was too much detail.
 */
const NoIcon = createLucideIcon("PreviewNoIcon", [["path", { d: "M5 12h14", key: "a" }]]);
const IconBefore = createLucideIcon("PreviewIconBefore", [
  ["rect", { x: "2.5", y: "9", width: "6", height: "6", rx: "1.5", key: "a" }],
  ["path", { d: "M12 12h9.5", key: "b" }],
]);
const IconAfter = createLucideIcon("PreviewIconAfter", [
  ["path", { d: "M2.5 12h10", key: "a" }],
  ["path", { d: "m16 10.5 2.75 2.75 2.75-2.75", key: "b" }],
]);
const IconOnly = createLucideIcon("PreviewIconOnly", [
  ["rect", { x: "8.5", y: "8.5", width: "7", height: "7", rx: "1.5", key: "a" }],
]);

/** What each variant shows, so every choice reads as a real action. */
const content = {
  secondary: { text: "Download", Glyph: Download, name: "Download" },
  primary: { text: "New project", Glyph: Plus, name: "Plus" },
  ghost: { text: "Edit", Glyph: Pencil, name: "Pencil" },
  danger: { text: "Delete", Glyph: Trash2, name: "Trash2" },
} as const;
type Variant = keyof typeof content;

/** Held states the stage shows still; the rest are props. */
const held: Record<string, string | undefined> = { hover: "hover", pressed: "active", focus: "focus" };

const canSelect = (variant: string) => variant === "secondary" || variant === "ghost";

function render(s: PreviewState) {
  const variant = s.variant as Variant;
  const { text, Glyph } = content[variant];
  const only = s.icon === "only";
  // Only a secondary or ghost button can be a toggle (the type says so too), and only the
  // Selected state shows one.
  const look = canSelect(variant) && s.state === "selected" ? { variant: variant as "secondary" | "ghost", pressed: true } : { variant };
  const props = {
    ...look,
    size: s.size as "sm" | "md" | "lg",
    icon: s.icon === "before" || only ? <Glyph /> : undefined,
    loading: s.state === "loading",
    disabled: s.state === "disabled",
    "data-force": held[s.state],
    ...(s.icon === "after" ? { iconEnd: <ChevronDown /> } : {}),
  };
  const button = only ? <Button {...props} icon={<Glyph />} label={text} /> : <Button {...props}>{text}</Button>;
  // A held press shows the press's own 97%: the Button's shrink runs only under a real finger.
  return <span className={cn("inline-flex", s.state === "pressed" && "scale-97")}>{button}</span>;
}

/** The example code for a state, as coloured tokens: the same colours a Code block gives. */
function code(s: PreviewState): Token[][] {
  const variant = s.variant as Variant;
  const { text, name } = content[variant];
  const icons = [s.icon === "before" || s.icon === "only" ? name : null, s.icon === "after" ? "ChevronDown" : null].filter(Boolean) as string[];
  const attrs: Token[] = [];
  const attr = (key: string, value?: Token[]) => {
    attrs.push([" ", "plain"], [key, "function"]);
    if (value) attrs.push(["=", "keyword"], ...value);
  };
  if (variant !== "secondary") attr("variant", [[`"${variant}"`, "string"]]);
  if (s.size !== "md") attr("size", [[`"${s.size}"`, "string"]]);
  if (icons.includes(name)) attr("icon", [["{<", "plain"], [name, "constant"], [" />}", "plain"]]);
  if (s.icon === "after") attr("iconEnd", [["{<", "plain"], ["ChevronDown", "constant"], [" />}", "plain"]]);
  if (s.icon === "only") attr("label", [[`"${text}"`, "string"]]);
  if (s.state === "selected") attr("pressed");
  if (s.state === "loading") attr("loading");
  if (s.state === "disabled") attr("disabled");
  const lines: Token[][] = [[["import", "keyword"], [" { ", "plain"], ["Button", "constant"], [" } ", "plain"], ["from", "keyword"], [" ", "plain"], ['"@/components/ui/button"', "string"]]];
  if (icons.length) lines.push([["import", "keyword"], [` { ${icons.join(", ")} } `, "plain"], ["from", "keyword"], [" ", "plain"], ['"lucide-react"', "string"]]);
  lines.push([], [["export function", "keyword"], [" ", "plain"], ["Example", "function"], ["() {", "plain"]], [["  return", "keyword"], [" (", "plain"]]);
  if (held[s.state]) lines.push([[`    {/* ${s.state} is held still in the preview; it isn't a prop */}`, "comment"]]);
  if (s.icon === "only") lines.push([["    <", "plain"], ["Button", "constant"], ...attrs, [" />", "plain"]]);
  else lines.push([["    <", "plain"], ["Button", "constant"], ...attrs, [">", "plain"]], [[`      ${text}`, "plain"]], [["    </", "plain"], ["Button", "constant"], [">", "plain"]]);
  lines.push([["  )", "plain"]], [["}", "plain"]]);
  return lines;
}

export const buttonPreview: ComponentPreview = {
  render,
  code,
  file: "example.tsx",
  unavailable: (s, key, value) =>
    key === "state" && value === "selected" && !canSelect(s.variant) ? "Secondary and ghost only" : undefined,
  settle: (s) => (s.state === "selected" && !canSelect(s.variant) ? { ...s, state: "rest" } : s),
  dock: [
    {
      key: "variant",
      kind: "swatches",
      swatch: {
        secondary: "bg-lift-pressed border-line-default",
        primary: "bg-brand border-transparent",
        ghost: "bg-transparent border-line-default border-dashed",
        danger: "bg-danger border-transparent",
      },
    },
    { key: "size", kind: "letters", letters: { sm: "S", md: "M", lg: "L" } },
    { key: "icon", kind: "pictures", pictures: { none: NoIcon, before: IconBefore, after: IconAfter, only: IconOnly } },
    { key: "state", kind: "stepper" },
  ],
};
