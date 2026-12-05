import type { ComponentDocs } from "@/lib/docs";

export const buttonDocs: ComponentDocs = {
  name: "Button",
  summary: "Starts an action. Secondary by default; one primary per view.",
  aliases: ["CTA", "icon button", "toggle", "toggle button", "submit button", "link button", "action"],
  jobs: [
    "start an action",
    "submit a form",
    "confirm or cancel",
    "ask before deleting something, in place",
    "turn a setting on or off as a toggle",
    "go to a page from something that looks like a button",
  ],
  changes: [
    {
      version: "0.1.1",
      date: "2026-12-05",
      note: "Under reduced motion a press changes colour only, with no shrink. The spinner's wait and hold are timing roles.",
    },
    { version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." },
  ],
  use: [
    "Anything that does something: save, send, delete, open a dialog. Navigation that should look like a button takes href.",
    "variant: secondary (default), primary for the one main action in a view, ghost for quiet and repeated actions, danger for what destroys.",
    "size: xs 28 (toolbars), sm 32, md 40 (default), lg 48, matching the control heights.",
    "icon before the label says what it does; iconEnd after it says where it goes. Icons are elements: icon={<Download />}. Icon-only buttons need label.",
    "loading keeps its width and shows a spinner once the wait passes 150ms; pressed with onPressedChange makes a toggle.",
    "selected gives a menu's button the toggle's on look while something in its menu is switched on (filters, view settings), so it shows with the menu closed.",
    `A label that changes (Follow, Following) takes reserve={["Follow", "Following"]}: the button keeps the widest label's width, so nothing beside it moves.`,
  ],
  instead: [
    { when: "Going somewhere from inside a sentence", use: "a plain link (next/link), not a Button" },
    { when: "A setting that's on or off", use: "Switch" },
    { when: "One choice from a few", use: "Segmented control" },
    { when: "A list of actions behind one button", use: "Menu" },
  ],
  motion: {
    feeling: "Answers the finger at once, and settles without a bounce.",
    moves: [
      { part: "button", trigger: "pressing", change: "shrinks to 97% and springs back on release", role: "press", audit: "press and release" },
      {
        part: "label and spinner",
        trigger: "loading begins and ends",
        change: "the label gives way to the spinner, and back",
        role: "fade",
        audit: "dock: State",
      },
      { part: "fill and text", trigger: "hover, press and toggling", change: "the fill and text change colour", role: "state", audit: "point at it" },
      { part: "spinner", trigger: "while loading", change: "turns until the wait is over", role: "spin", audit: "dock: State" },
    ],
    reduced: "No shrink on press; colour changes and the spinner's fade stay.",
    donts: ["Don't animate its size or position beyond the press.", "Don't make the spinner flash: the 150ms wait and 400ms minimum stay."],
  },
  keyboard: [
    { keys: ["Enter"], does: "Presses it, or switches a toggle on or off." },
    { keys: ["Space"], does: "The same as Enter, on a button; a link (href) takes Enter only." },
    { keys: ["Tab"], does: "Reaches it and shows the focus ring." },
  ],
  accessibility: [
    'Read as its label and role: "Download, button"; as a toggle, pressed or not.',
    "An icon-only button needs label and a Tooltip naming it; without label the code won't compile.",
    "Its tap area is at least 44px on touch screens, without changing how it looks.",
    "While loading it stays reachable but does nothing, so focus never jumps. Disabled, a button or a link leaves the tab order, so say nearby why it's disabled.",
  ],
  rules: [
    { rule: "One primary button per view: a split button joined in a Button group counts once, and never one on every row of a list.", checkedBy: 23 },
    {
      rule: "className is for placement only (margin, and flex or grid placement such as ml-auto); never colour, size, width, padding, corners or type. Choose a variant and size; fullWidth fills a container, reserve keeps the widest label's width.",
      checkedBy: 22,
    },
    { rule: "Use href for navigation, never onClick with a router push. Menu items and cards take href too.", checkedBy: 24 },
    { rule: "Hand icons over as elements, icon={<Download />}, never as bare icons.", checkedBy: 10 },
    { rule: "Something that destroys asks first, in place: the button gives way to the question, with Keep and a danger button that commits." },
  ],
  related: [
    { name: "Tooltip", when: "Naming an icon-only button and its shortcut" },
    { name: "Menu", when: "A button that opens a list of actions" },
    { name: "Button group", when: "Buttons joined into one control, such as a split button" },
    { name: "Segmented control", when: "One choice from a few" },
    { name: "Kbd", when: "A key people press, shown inside a button" },
  ],
  usage: 'import { Button } from "@/components/ui/button"\n\n<Button>Download</Button>',
  apiNote: "Anything not listed passes to the <button>, or to the <a> when there's an href.",
  contrast: [
    { label: "Primary label", fg: "fg-on-brand", on: ["brand", "brand-hover", "brand-pressed"], needs: 4.5 },
    { label: "Secondary label", fg: "fg-default", on: ["lift", "lift-hover", "lift-pressed"], needs: 4.5 },
    { label: "Ghost label", fg: "fg-default", on: ["surface", "lift-hover", "lift-pressed"], needs: 4.5 },
    { label: "Ghost icon", fg: "fg-tertiary", needs: 3 },
    { label: "Danger label", fg: "fg-on-danger", on: ["danger", "danger-hover", "danger-pressed"], needs: 4.5 },
    { label: "Selected label", fg: "fg-on-brand-subtle", on: ["brand-subtle", "brand-subtle-hover", "brand-subtle-pressed"], needs: 4.5 },
    { label: "Focus ring", fg: "line-focus", needs: 3 },
    { label: "Disabled label", fg: "fg-disabled", on: ["disabled"], needs: null },
  ],
  notLike: [
    "Variants are primary, secondary (the default), ghost and danger. There's no default, outline, destructive or link variant.",
    "Sizes are xs, sm, md (the default) and lg. There's no icon size: an icon-only button is icon plus label.",
    "Icons are props that take elements: icon={<Download />} before the label, iconEnd={<ArrowRight />} after it. Not icons as children, not icon={Download}, not leftIcon or startIcon. To keep icons in a list, type them as IconElement from @/components/ui/icon.",
    "There's no asChild. To navigate, give it href and it renders a real link.",
    'type defaults to "button", so it never submits a form by accident. A form\'s submit button takes type="submit".',
    "Busy is loading, not isLoading. It draws its own spinner, keeps its width and ignores clicks.",
    "pressed (a toggle) works on secondary and ghost only, and label is for icon-only buttons; anything else is a type error. A button with text is named by its text.",
    "A menu's button with something switched on in its menu takes selected, not pressed and not a className tint: it isn't a toggle itself. Secondary and ghost only.",
    'A button whose label changes keeps one width with reserve (the other labels), not min-w-* or a fixed width: <Button reserve={["Follow", "Following"]}>{following ? "Following" : "Follow"}</Button>.',
    "It animates itself. Don't wrap it in motion or add animation classes of your own.",
  ],
  examples: [
    {
      title: "A form that saves: submit, busy while it works, and ready again if it fails",
      code: `"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export function ProfileForm({ onSave, onCancel }: { onSave: (data: FormData) => Promise<void>; onCancel: () => void }) {
  const [saving, setSaving] = useState(false);
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setSaving(true);
        try {
          await onSave(new FormData(event.currentTarget));
        } finally {
          setSaving(false);
        }
      }}
      className="flex flex-col gap-group"
    >
      {/* …the fields… */}
      <div className="flex justify-end gap-related">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={saving}>
          Save profile
        </Button>
      </div>
    </form>
  );
}`,
    },
    {
      title: "Navigation that looks like a button, and a disabled one with its reason beside it",
      code: `import { ArrowRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ProjectsHeader({ canCreate }: { canCreate: boolean }) {
  return (
    <div className="flex items-center gap-related">
      <Button href="/projects/new" variant="primary" icon={<Plus />} disabled={!canCreate}>
        New project
      </Button>
      {!canCreate && <p className="text-body-sm text-fg-secondary">Your plan allows no more projects.</p>}
      <Button href="/projects/archive" variant="ghost" iconEnd={<ArrowRight />} directional className="ml-auto">
        Archive
      </Button>
    </div>
  );
}`,
    },
    {
      title: "Icon-only toggles in a toolbar, each named and with a tooltip",
      code: `"use client";

import { Bold, Italic } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function TextStyle() {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  return (
    // A labelled group: role="toolbar" would promise arrow-key focus, which this row doesn't have.
    <div role="group" aria-label="Text style" className="flex gap-related">
      {/* "mod" shows as ⌘ on a Mac and Ctrl elsewhere. */}
      <Tooltip content="Bold" shortcut={["mod", "B"]}>
        <Button variant="ghost" size="xs" icon={<Bold />} label="Bold" pressed={bold} onPressedChange={setBold} />
      </Tooltip>
      <Tooltip content="Italic" shortcut={["mod", "I"]}>
        <Button variant="ghost" size="xs" icon={<Italic />} label="Italic" pressed={italic} onPressedChange={setItalic} />
      </Tooltip>
    </div>
  );
}`,
    },
    {
      title: "Something that destroys asks first, in place",
      code: `"use client";

import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function DeleteProject({ onDelete }: { onDelete: () => void }) {
  const [asking, setAsking] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  // Focus follows the swap: to Keep when the question appears, back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  if (!asking) {
    return (
      <Button ref={start} variant="ghost" icon={<Trash2 />} onClick={() => setAsking(true)}>
        Delete project
      </Button>
    );
  }
  return (
    <div role="group" aria-label="Delete project" className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Delete this project for good?</p>
      <Button ref={keep} variant="ghost" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. */}
      <Button variant="danger" onClick={onDelete}>
        Delete
      </Button>
    </div>
  );
}`,
    },
  ],
  morph: ["Corner roundness", "Press depth", "Primary fill: solid, gradient or outline", "Secondary: lift and edge, or edge only"],
  preview: {
    controls: [
      {
        key: "variant",
        name: "Variant",
        options: [
          // Primary first: it reads as the top of the order, though secondary is the default.
          { value: "primary", label: "Primary", explain: "The one main action on a screen." },
          { value: "secondary", label: "Secondary", explain: "The usual choice, for most actions." },
          { value: "ghost", label: "Ghost", explain: "A quiet button, for toolbars and actions that repeat down a list." },
          { value: "danger", label: "Danger", explain: "For an action that deletes something. Ask before doing it." },
        ],
      },
      {
        key: "size",
        name: "Size",
        options: [
          { value: "sm", label: "Small", explain: "32px tall, the same height as a small input." },
          { value: "md", label: "Medium", explain: "40px tall, the same height as a medium input." },
          { value: "lg", label: "Large", explain: "48px tall, the same height as a large input." },
        ],
      },
      {
        key: "icon",
        name: "Icon",
        options: [
          { value: "none", label: "No icon", explain: "Words only." },
          { value: "before", label: "Icon before", explain: "An icon before the words shows what the button does." },
          { value: "after", label: "Icon after", explain: "An icon after the words shows where it leads, such as opening a menu." },
          { value: "only", label: "Icon only", explain: "No words. It still needs a name for screen readers, and a tooltip." },
        ],
      },
      {
        key: "state",
        name: "State",
        options: [
          { value: "rest", label: "Rest", explain: "Try it: point at it, press it, or tab to it." },
          { value: "hover", label: "Hover", explain: "Pointing at it makes it a little brighter." },
          { value: "pressed", label: "Pressed", explain: "Pressing makes it brighter still and shrinks it slightly." },
          { value: "focus", label: "Focus", explain: "An outline shows when you reach it with the keyboard." },
          { value: "selected", label: "Selected", explain: "A toggle button that's switched on. Secondary and ghost buttons only." },
          {
            value: "loading",
            label: "Loading",
            explain: "A spinner shows while it works. Quick actions finish before it appears, so it never flickers.",
          },
          { value: "disabled", label: "Disabled", explain: "Greyed out and can't be pressed." },
        ],
      },
    ],
    start: { variant: "primary", size: "md", icon: "before", state: "rest" },
    tools: {
      slow: "Motion at quarter speed. Press it to watch it shrink and spring back.",
      reduced: "For people who ask for less movement: it no longer shrinks when pressed. Colours still change.",
      taps: "On touch screens it's easy to tap, at least 44 by 44px, without looking bigger.",
    },
  },
};
