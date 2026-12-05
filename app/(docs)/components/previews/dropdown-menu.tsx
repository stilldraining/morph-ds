"use client";

import * as React from "react";
import { Archive, ChevronDown, Copy, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPreview,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/cn";

import { SideBottom, SideTop } from "./pictures";
import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * A menu needs its trigger, so the stage gives it one, fixed. The menu is always shown: drawn
 * open where it opens, so every change shows at once, and as live as it can be without lying (the
 * pointer highlights and presses its items). The trigger is live: press it and the real menu opens
 * in the same place, with its motion and its keys, and the drawing steps aside until it closes.
 * The items are fixed too, chosen to show every item prop at once (icons, shortcuts, a disabled
 * item with its reason, a danger item): what's in a menu is what's put in it.
 */
const held: Record<string, string> = { highlight: "highlight", pressed: "active" };

/** The items, the same for the held menu and the live one. */
function Items() {
  return (
    <>
      <DropdownMenuItem icon={<Pencil />} shortcut={["mod", "E"]}>
        Rename
      </DropdownMenuItem>
      <DropdownMenuItem icon={<Copy />} shortcut={["mod", "D"]}>
        Duplicate
      </DropdownMenuItem>
      <DropdownMenuItem icon={<Archive />} disabled description="Only the project's owner can archive it.">
        Archive
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem icon={<Trash2 />} variant="danger">
        Delete
      </DropdownMenuItem>
    </>
  );
}

function Example({ s }: { s: PreviewState }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  // The drawing answers the pointer as the real menu does: the item under it is highlighted,
  // on at once, one at a time, never a disabled one; pressing shows the pressed colour (the
  // items' own :active). It uses the real items' own highlight attribute, so the two can't drift.
  const [pointed, setPointed] = React.useState<number | null>(null);
  const point = (event: React.PointerEvent) => {
    const items = [...(ref.current?.querySelectorAll("[role=menuitem]") ?? [])];
    const item = (event.target as Element).closest("[role=menuitem]:not([aria-disabled=true])");
    setPointed(item ? items.indexOf(item) : null);
  };
  // A held state from the dock goes onto the first item and wins over the pointer: highlighted
  // as by the pointer or the arrow keys, or pressed while it's being chosen.
  React.useLayoutEffect(() => {
    const items = [...(ref.current?.querySelectorAll("[role=menuitem]") ?? [])];
    const lit = s.state === "rest" ? pointed : 0;
    items.forEach((item, i) => {
      item.toggleAttribute("data-highlighted", i === lit);
      if (i === 0 && s.state === "pressed") item.setAttribute("data-force", held.pressed);
      else item.removeAttribute("data-force");
    });
  });
  const side = s.side as "top" | "bottom";
  const align = s.align as "start" | "end";
  return (
    <div className={cn("inline-flex gap-1.5", side === "top" ? "flex-col-reverse" : "flex-col", align === "start" ? "items-start" : "items-end")}>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger>
          <Button iconEnd={<ChevronDown />}>Project</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side={side} align={align}>
          <Items />
        </DropdownMenuContent>
      </DropdownMenu>
      {/* Held open where the real one opens; it steps aside while the real one is open. */}
      <div
        ref={ref}
        // It fades as the real one opens, and back once that has gone (its 100ms fade).
        className={cn("transition-opacity duration-150 ease-out", open ? "pointer-events-none opacity-0" : "delay-100")}
        aria-hidden={open || undefined}
        onPointerMove={point}
        onPointerLeave={() => setPointed(null)}
      >
        <DropdownMenuPreview>
          <Items />
        </DropdownMenuPreview>
      </div>
    </div>
  );
}

const render = (s: PreviewState) => <Example s={s} />;

const importLine = (names: string, from: string): Token[] => [
  ["import", "keyword"],
  [` { ${names} } `, "plain"],
  ["from", "keyword"],
  [" ", "plain"],
  [`"${from}"`, "string"],
];
const tag = (indent: number, name: string, attrs: string, close = ">"): Token[] => [
  [`${" ".repeat(indent)}<`, "plain"],
  [name, "constant"],
  ...(attrs ? ([[` ${attrs}`, "plain"]] as Token[]) : []),
  [close, "plain"],
];
const end = (indent: number, name: string): Token[] => [
  [`${" ".repeat(indent)}</`, "plain"],
  [name, "constant"],
  [">", "plain"],
];

/** The example code, as coloured tokens: the menu written out. */
function code(s: PreviewState): Token[][] {
  const content = [s.side !== "bottom" ? `side="${s.side}"` : "", s.align !== "start" ? `align="${s.align}"` : ""].filter(Boolean).join(" ");
  const item = (attrs: string, label: string): Token[][] => [tag(8, "DropdownMenuItem", attrs), [[`          ${label}`, "plain"]], end(8, "DropdownMenuItem")];
  return [
    importLine("Archive, ChevronDown, Copy, Pencil, Trash2", "lucide-react"),
    importLine("Button", "@/components/ui/button"),
    importLine("DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger", "@/components/ui/dropdown-menu"),
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["ProjectMenu", "function"],
      ["() {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    ...(s.state !== "rest"
      ? [[[`    {/* ${s.state === "highlight" ? "the highlight" : "the press"} is held still in the preview; it isn't a prop */}`, "comment"]] as Token[]]
      : []),
    tag(4, "DropdownMenu", ""),
    tag(6, "DropdownMenuTrigger", ""),
    [...tag(8, "Button", "iconEnd={<ChevronDown />}"), ["Project", "plain"], ...end(0, "Button")],
    end(6, "DropdownMenuTrigger"),
    tag(6, "DropdownMenuContent", content),
    ...item(`icon={<Pencil />} shortcut={["mod", "E"]}`, "Rename"),
    ...item(`icon={<Copy />} shortcut={["mod", "D"]}`, "Duplicate"),
    ...item(`icon={<Archive />} disabled description="Only the project's owner can archive it."`, "Archive"),
    tag(8, "DropdownMenuSeparator", "", " />"),
    ...item(`icon={<Trash2 />} variant="danger"`, "Delete"),
    end(6, "DropdownMenuContent"),
    end(4, "DropdownMenu"),
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const dropdownMenuPreview: ComponentPreview = {
  render,
  code,
  file: "project-menu.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  tall: true,
  dock: [
    { key: "side", kind: "pictures", pictures: { bottom: SideBottom, top: SideTop } },
    { key: "align", kind: "letters", letters: { start: "Start", end: "End" } },
    { key: "state", kind: "stepper" },
  ],
};
