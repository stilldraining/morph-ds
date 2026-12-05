import type { ComponentDocs } from "@/lib/docs";

export const buttonGroupDocs: ComponentDocs = {
  name: "Button group",
  summary: "Buttons that belong together, joined into one control: a split button, or a few related actions.",
  aliases: ["split button", "action group", "button bar", "toolbar"],
  jobs: ["join a main action to a menu of related ones", "keep a few related actions together"],
  changes: [{ version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." }],
  use: [
    "A split button: the main action and a menu of its other forms, such as Copy prompt and its arrow.",
    "Two to four related actions on one thing: Archive, Snooze, Report.",
    "Every part the same variant and size: secondary, primary or danger.",
  ],
  instead: [
    { when: "Choosing one option of a few", use: "a Segmented control" },
    { when: "Quiet actions with no edge", use: "ghost buttons side by side" },
    { when: "Many actions", use: "a Menu" },
  ],
  motion: {
    feeling: "One control. Each part lights on its own; nothing pulls apart.",
    moves: [{ part: "each part", trigger: "hover and press", change: "its own fill, on the state role; no shrink, so a join never opens", role: "Button's", audit: "press and release a part" }],
    reduced: "Nothing moves; colours still change.",
    donts: [
      "Don't shrink a joined part on press.",
      "Don't turn the arrow of a split button when its menu opens: it keeps its pressed fill, like every menu trigger.",
    ],
  },
  keyboard: [{ keys: ["Tab"], does: "Moves from part to part, as separate buttons." }],
  accessibility: [
    "A group with a name (label), so a screen reader announces what the buttons belong to.",
    "Each icon-only part has its own label, as any icon button.",
    "A focused part draws its ring above its neighbours, so it is never cut off.",
    "A disabled part keeps the group's fill and edge, so the group stays one shape; only its label dims, at 3:1 or more.",
  ],
  contrast: [
    { label: "Disabled part's label, secondary", fg: "fg-disabled", on: ["lift"], needs: 3 },
    { label: "Disabled part's label, primary", fg: "fg-on-brand-disabled", on: ["brand"], needs: 3 },
    { label: "Disabled part's label, danger", fg: "fg-on-danger-disabled", on: ["danger"], needs: 3 },
  ],
  rules: [
    { rule: "Give it a label." },
    { rule: "Every part one variant and one size; no ghost groups." },
    { rule: "className is for placement only (margin, and flex or grid placement); its parts' look comes from their variant and size.", checkedBy: 22 },
  ],
  related: [
    { name: "Button", when: "Each part" },
    { name: "Menu", when: "The arrow of a split button opens one" },
    { name: "Segmented control", when: "Choosing one of a few options" },
  ],
  morph: ["Joined, or a small gap between parts", "The join line's strength"],
  usage:
    'import { Button } from "@/components/ui/button"\nimport { ButtonGroup } from "@/components/ui/button-group"\n\n<ButtonGroup label="Message">\n  <Button size="sm">Archive</Button>\n  <Button size="sm">Snooze</Button>\n  <Button size="sm">Report</Button>\n</ButtonGroup>',
  notLike: [
    'label is required: it names the group for screen readers (role="group"). Each icon-only Button inside still has its own label.',
    "Its children are the system's Buttons, all the same variant and size: secondary, primary or danger. Not ghost: a ghost button has no edge to join, so put ghost buttons side by side in a flex row with gap-related instead.",
    "The joins, inner corners and focus ring come with it. Don't remove its corners or edges, pull its parts together with negative margins, or add a ButtonGroupSeparator; there's no ButtonGroupText and no orientation.",
    "A split button is a Button and a DropdownMenu whose trigger is an icon-only Button with ChevronDown, side by side in one ButtonGroup.",
    "For choosing one option of a few, use a SegmentedControl, not a group of toggle Buttons.",
  ],
  preview: {
    controls: [
      {
        key: "variant",
        name: "Variant",
        options: [
          { value: "secondary", label: "Secondary", explain: "The usual choice. A thin line separates the buttons." },
          { value: "primary", label: "Primary", explain: "For the main action on the screen. The whole group counts as one main action." },
          { value: "danger", label: "Danger", explain: "For actions that delete or remove something." },
        ],
      },
      {
        key: "size",
        name: "Size",
        options: [
          { value: "sm", label: "Small", explain: "32px tall, for toolbars and tight rows." },
          { value: "md", label: "Medium", explain: "40px tall, the usual size." },
          { value: "lg", label: "Large", explain: "48px tall, for the one action a screen is about." },
        ],
      },
      {
        key: "state",
        name: "State",
        options: [
          { value: "rest", label: "Rest", explain: "Try it: point at a button, press it, or tab through." },
          { value: "hover", label: "Hover", explain: "The button you point at gets a little brighter. The others stay as they are." },
          { value: "pressed", label: "Pressed", explain: "A pressed button changes colour but doesn't shrink, so the group keeps its shape." },
          { value: "focus", label: "Focus", explain: "An outline shows on the button you reach with the keyboard, drawn on top of its neighbours." },
          {
            value: "disabled",
            label: "Disabled",
            explain: "The middle button is greyed out and can't be used. The others still work.",
          },
        ],
      },
    ],
    start: { variant: "secondary", size: "md", state: "rest" },
    tools: {
      slow: "Motion at quarter speed. Point at a button and press it to watch it change colour.",
      reduced: "For people who ask for less movement. Nothing changes here: the buttons only change colour.",
      taps: "On touch screens, each button is easy to tap, at least 44 by 44px, without looking bigger.",
    },
  },
  examples: [
    {
      title: "A split button: the main action, and a menu of the others",
      code: `"use client";

import { ChevronDown, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function PublishButton({ onPublish, onSchedule, onDraft }: { onPublish: () => void; onSchedule: () => void; onDraft: () => void }) {
  return (
    <ButtonGroup label="Publish">
      <Button variant="primary" icon={<Send />} onClick={onPublish}>
        Publish now
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="primary" icon={<ChevronDown />} label="More ways to publish" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={onSchedule}>Schedule for later</DropdownMenuItem>
          <DropdownMenuItem onSelect={onDraft}>Keep as a draft</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}`,
    },
    {
      title: "Paging: icon-only buttons, each with its own label",
      code: `"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export function Pager({ page, pages, onPage }: { page: number; pages: number; onPage: (page: number) => void }) {
  return (
    <ButtonGroup label="Pages">
      <Button size="sm" icon={<ChevronLeft />} directional label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} />
      <Button size="sm" icon={<ChevronRight />} directional label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)} />
    </ButtonGroup>
  );
}`,
    },
  ],
};
