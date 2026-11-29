"use client";

import * as React from "react";
import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetPreview, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/cn";

import { SideBottom, SideLeft, SideRight, SideTop } from "./pictures";
import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * A sheet covers the page it opens over, so the stage gives it the smallest host it needs, a
 * small window, which is never a control. The sheet is always drawn in it, over the dimmed page,
 * and its insides are live: type in the field, point at the buttons. Preview live, under it,
 * opens the real one as it's set, over this whole page, with its slide and its scrim. On phones
 * every sheet comes from the bottom, so that's what the drawing shows there too.
 */
type Side = "top" | "right" | "bottom" | "left";

const narrow = "(width < 40rem)";
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(narrow);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const usePhone = () =>
  React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(narrow).matches,
    () => false,
  );

/** What's in the sheet, the same drawn and live: a small form, its actions at the end. */
function Inside() {
  return (
    <>
      <SheetHeader>
        <SheetTitle>Edit profile</SheetTitle>
        <SheetDescription>Changes show on your posts and comments.</SheetDescription>
      </SheetHeader>
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input defaultValue="Ada Lovelace" />
      </Field>
      <SheetFooter>
        <SheetClose>
          <Button>Cancel</Button>
        </SheetClose>
        <SheetClose>
          <Button variant="primary">Save</Button>
        </SheetClose>
      </SheetFooter>
    </>
  );
}

function Example({ s }: { s: PreviewState }) {
  const phone = usePhone();
  const size = s.size as "sm" | "md" | "lg";
  return (
    <div className="flex w-full flex-col items-center gap-group">
      {/* The host: a small window with the sheet open over it; on phones, a phone's screen, upright. */}
      <div className={cn("relative overflow-hidden border border-line-subtle bg-surface-0", phone ? "h-96 w-56 rounded-overlay" : "h-88 w-full rounded-panel")}>
        <SheetPreview side={s.side as Side} size={size} phone={phone}>
          <Inside />
        </SheetPreview>
      </div>
      <Sheet>
        <SheetTrigger>
          <Button variant="ghost" size="sm" icon={<Play />}>
            Preview live
          </Button>
        </SheetTrigger>
        <SheetContent side={s.side as Side} size={size}>
          <Inside />
        </SheetContent>
      </Sheet>
    </div>
  );
}

const render = (s: PreviewState) => <Example s={s} />;

/** The example code, as coloured tokens: the sheet written out. */
function code(s: PreviewState): Token[][] {
  const content = [s.side !== "right" ? `side="${s.side}"` : "", s.size !== "md" && (s.side === "left" || s.side === "right") ? `size="${s.size}"` : ""]
    .filter(Boolean)
    .join(" ");
  const tag = (indent: number, name: string, attrs = "", close = ">"): Token[] => [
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
  const line = (indent: number, name: string, text: string, attrs = ""): Token[] => [...tag(indent, name, attrs), [text, "plain"], ...end(0, name)];
  const importLine = (names: string, from: string): Token[] => [
    ["import", "keyword"],
    [` { ${names} } `, "plain"],
    ["from", "keyword"],
    [" ", "plain"],
    [`"${from}"`, "string"],
  ];
  return [
    importLine("Button", "@/components/ui/button"),
    importLine("Field, FieldLabel", "@/components/ui/field"),
    importLine("Input", "@/components/ui/input"),
    importLine("Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger", "@/components/ui/sheet"),
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["EditProfile", "function"],
      ["() {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    tag(4, "Sheet"),
    tag(6, "SheetTrigger"),
    line(8, "Button", "Edit profile"),
    end(6, "SheetTrigger"),
    tag(6, "SheetContent", content),
    tag(8, "SheetHeader"),
    line(10, "SheetTitle", "Edit profile"),
    line(10, "SheetDescription", "Changes show on your posts and comments."),
    end(8, "SheetHeader"),
    tag(8, "Field"),
    line(10, "FieldLabel", "Name"),
    tag(10, "Input", 'defaultValue="Ada Lovelace"', " />"),
    end(8, "Field"),
    tag(8, "SheetFooter"),
    tag(10, "SheetClose"),
    line(12, "Button", "Cancel"),
    end(10, "SheetClose"),
    tag(10, "SheetClose"),
    line(12, "Button", "Save", 'variant="primary"'),
    end(10, "SheetClose"),
    end(8, "SheetFooter"),
    end(6, "SheetContent"),
    end(4, "Sheet"),
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const sheetPreview: ComponentPreview = {
  render,
  code,
  file: "edit-profile.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  tall: "extra",
  dock: [
    // On phones every sheet comes from the bottom, full width: side and size do nothing there.
    { key: "side", kind: "pictures", pictures: { right: SideRight, left: SideLeft, bottom: SideBottom, top: SideTop }, onPhones: false },
    { key: "size", kind: "letters", letters: { sm: "S", md: "M", lg: "L" }, onPhones: false },
  ],
};
