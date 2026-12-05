import type { ComponentDocs } from "@/lib/docs";

export const segmentedControlDocs: ComponentDocs = {
  name: "Segmented control",
  summary: "One choice out of a few, all visible at once, that takes effect immediately.",
  aliases: ["segmented button", "toggle group", "button toggle", "view switcher"],
  jobs: ["switch between a few views", "choose one of two to five options that take effect at once"],
  changes: [{ version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." }],
  use: [
    "Two to five short options seen together: a view, a format, a size, a package manager.",
    "label names the group; options is the list; value and onValueChange hold the choice.",
  ],
  instead: [
    { when: "More than five options, or long labels", use: "Select" },
    { when: "Turning one thing on or off", use: "Switch" },
    { when: "Doing something", use: "Button" },
  ],
  motion: {
    feeling: "Decisive. The pill glides to the new choice and settles without a bounce.",
    moves: [
      { part: "pill", trigger: "choosing an option", change: "travels to the chosen option (shared layout)", role: "layout", audit: "choose the second option" },
      { part: "labels", trigger: "choosing, hover", change: "secondary to default text", role: "state", audit: "point at an option" },
    ],
    reduced: "The pill jumps to the new choice; label colours still fade.",
    donts: ["Don't fade the pill out and in: it's one shape that travels.", "Don't add a bounce: morph may offer one as a personality."],
  },
  keyboard: [
    { keys: ["Tab"], does: "Moves into the group, onto the chosen option, and out again." },
    { keys: ["←", "→"], does: "Moves to the previous or next option and chooses it, wrapping round and skipping disabled ones." },
    { keys: ["↑", "↓"], does: "The same as left and right." },
  ],
  accessibility: [
    'A radio group: screen readers hear "npm, radio button, 2 of 4, checked".',
    "The group needs a label; an icon-only option is read by its label.",
    "Unselected labels are secondary text (6.0:1 or more on the track); tertiary would fail from surface 3 up.",
    "Each option has the touch-sized tap area.",
  ],
  rules: [
    { rule: "Two to five options; more belongs in a select." },
    { rule: "Every group has a label; every icon-only option has a label." },
    {
      rule: "className is for placement only (margin, and flex or grid placement); never colour, width, corners, padding or type. Choose a size.",
      checkedBy: 22,
    },
  ],
  related: [
    { name: "Button", when: "An action rather than a choice" },
    { name: "Menu", when: "A choice among many" },
  ],
  morph: ["Raised pill, underline or brand fill", "Track or none", "Slide or jump", "Bounce on the slide"],
  preview: {
    controls: [
      {
        key: "size",
        name: "Size",
        options: [
          { value: "sm", label: "Small", explain: "32px tall, the usual size, to sit beside a toolbar's buttons." },
          { value: "md", label: "Medium", explain: "40px tall, the same height as a medium button." },
          { value: "lg", label: "Large", explain: "48px tall, for a switch a screen is about." },
        ],
      },
      {
        key: "icon",
        name: "Icon",
        options: [
          { value: "none", label: "No icon", explain: "Words only, the usual way." },
          { value: "before", label: "Icon before", explain: "An icon before each word." },
          { value: "only", label: "Icon only", explain: "Square options with icons. Screen readers still read each name." },
        ],
      },
      {
        key: "track",
        name: "Track",
        options: [
          { value: "on", label: "Track", explain: "Sits in its own slightly lighter tray." },
          {
            value: "off",
            label: "Plain",
            explain: "No tray, for a toolbar that already has its own background. Pointing at an option lights it up.",
          },
        ],
      },
      {
        key: "state",
        name: "State",
        options: [
          { value: "rest", label: "Rest", explain: "Try it: choose an option and the highlight slides to it." },
          { value: "hover", label: "Hover", explain: "Pointing at an option that isn't chosen brightens its text." },
          { value: "focus", label: "Focus", explain: "An outline shows on the chosen option when you tab to it. The arrow keys move the choice." },
          { value: "disabled", label: "Disabled", explain: "Greyed out: nothing can be chosen. Single options can be switched off too." },
        ],
      },
    ],
    start: { size: "sm", icon: "none", track: "on", state: "rest" },
    tools: {
      slow: "Motion at quarter speed. Choose an option to watch the highlight slide across.",
      reduced: "For people who ask for less movement: the highlight jumps to the new choice. Text colours still fade.",
      taps: "Each option is easy to tap, at least 44px tall, however small it looks.",
    },
  },
  usage:
    'import { SegmentedControl } from "@/components/ui/segmented-control"\n\n<SegmentedControl\n  label="Period"\n  value={period}\n  onValueChange={setPeriod}\n  options={[\n    { value: "day", label: "Day" },\n    { value: "week", label: "Week" },\n    { value: "month", label: "Month" },\n  ]}\n/>',
  notLike: [
    "One component fed an options list, not ToggleGroup and ToggleGroupItem, and not Tabs: <SegmentedControl options={[{ value, label }]} />.",
    "label is required: it names the group for screen readers. Every option has a label too, even an icon-only one (iconOnly: true), which reads it out.",
    "It's controlled: value and onValueChange, with the option values' own type. There's no type=\"single\" or \"multiple\": it's always one choice.",
    'An option\'s icon is an element (icon: <LayoutGrid />). A short label can carry spokenLabel: { value: "sm", label: "S", spokenLabel: "Small" }.',
    "size is sm (32, the default), md or lg, matching Buttons of the same size. Its track, pill and motion come with it: don't style the chosen option.",
    "It's for a choice that takes effect at once, like a view or a filter. For switching between panels of content, it changes what you render; there's no TabsContent.",
  ],
  examples: [
    {
      title: "A chart's period, with the parent holding the choice",
      code: `"use client";

import { SegmentedControl } from "@/components/ui/segmented-control";

export type Range = "7d" | "30d" | "90d";

export function RangePicker({ range, onRangeChange }: { range: Range; onRangeChange: (range: Range) => void }) {
  return (
    <SegmentedControl
      label="Range"
      value={range}
      onValueChange={onRangeChange}
      options={[
        { value: "7d", label: "7 days" },
        { value: "30d", label: "30 days" },
        { value: "90d", label: "90 days" },
      ]}
    />
  );
}`,
    },
    {
      title: "A toolbar's alignment: plain, icon-only, beside its buttons",
      code: `"use client";

import { useState } from "react";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

type Align = "left" | "center" | "right";

export function AlignTool() {
  const [align, setAlign] = useState<Align>("left");
  return (
    <SegmentedControl
      plain
      label="Text alignment"
      value={align}
      onValueChange={setAlign}
      options={[
        { value: "left", label: "Align left", icon: <AlignLeft />, iconOnly: true },
        { value: "center", label: "Align centre", icon: <AlignCenter />, iconOnly: true },
        { value: "right", label: "Align right", icon: <AlignRight />, iconOnly: true },
      ]}
    />
  );
}`,
    },
  ],
};
