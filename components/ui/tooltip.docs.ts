import type { ComponentDocs } from "@/lib/docs";

export const tooltipDocs: ComponentDocs = {
  name: "Tooltip",
  summary: "A short label for a control, shown on hover or keyboard focus: what it does, and its shortcut.",
  aliases: ["hint", "hover text", "title text", "info tip"],
  jobs: ["name an icon-only button", "show a control's shortcut"],
  changes: [
    {
      version: "0.2.0",
      date: "2026-12-05",
      note: "Moves on the reveal role in CSS, which Base UI's own marks switch (shadcn's Base UI way), instead of code of its own: the same entrance, exit and hand-over between neighbours.",
    },
    { version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." },
  ],
  use: [
    "Naming an icon-only control, and showing its keyboard shortcut.",
    'A few words of plain text. Wrap the one trigger: <Tooltip content="Copy" shortcut={["mod", "C"]}><Button ... /></Tooltip>.',
    "Touch screens never see it, so it only ever repeats or adds to what is already on screen.",
  ],
  instead: [
    { when: "Links, buttons or anything to click", use: "Popover", until: "a Menu for actions, or the text on the page" },
    { when: "Something people must read to finish a task", use: "text on the page" },
    { when: "Feedback after an action", use: "Toast" },
    { when: "Explaining why a control is disabled", use: "text beside it: a disabled control can't be focused" },
  ],
  motion: {
    feeling: "Quick and quiet. It waits a moment, rises from its trigger, and is gone the instant you leave.",
    moves: [
      {
        part: "tooltip",
        trigger: "after the hover or focus wait",
        change: "fades in, growing from 96% and 4px toward its trigger",
        role: "reveal",
        audit: "point at the button: the tooltip arrives",
      },
      { part: "tooltip", trigger: "hover or focus ends", change: "fades out", role: "reveal", audit: "stop pointing: the tooltip goes" },
      {
        part: "tooltip",
        trigger: "moving to another trigger soon after one closes",
        change: "shows at once, with no entrance",
        role: "none",
        audit: "compose-tooltips / point along the row: each tooltip takes over at once",
      },
    ],
    reduced: "It fades in where it rests; nothing grows or moves.",
    donts: [
      "Don't slow the wait or the entrance: a tooltip that lags is worse than none.",
      "Don't animate it when moving between triggers: the next one is just there.",
    ],
  },
  keyboard: [
    { keys: ["Tab"], does: "Focusing the trigger shows it after the wait." },
    { keys: ["Esc"], does: "Closes it without moving focus. It stays closed until focus or the pointer leaves." },
  ],
  accessibility: [
    "The trigger is described by it (aria-describedby), unless it only repeats the trigger's label, which would be read twice.",
    "It meets WCAG 1.4.13: Esc dismisses it, the pointer can move onto it, and it stays while hovered or focused.",
    "Default text on surface 4: 13.0:1 or more.",
    "It shows on keyboard focus only, not on a click, so pressing a button never leaves a label hanging.",
  ],
  rules: [
    { rule: "Text only: nothing clickable inside, and never anything people need on touch." },
    { rule: "One trigger that takes focus. A disabled control can't show one." },
    { rule: "A few words: it wraps at 240px, and a second line is the limit." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  related: [
    { name: "Kbd", when: "The shortcut inside it" },
    { name: "Button", when: "The usual trigger, often icon-only" },
    { name: "Menu", when: "A list of actions from one control" },
  ],
  morph: ["Dark, light or brand fill", "An arrow or none", "The wait and the skip window", "Fade only, or rise"],
  preview: {
    controls: [
      {
        key: "side",
        name: "Side",
        options: [
          {
            value: "top",
            label: "Top",
            explain: "Above its button, the usual place. If there's no room, it flips. Point at the button for the real one.",
          },
          { value: "right", label: "Right", explain: "To the right, for a button at the left edge of the screen." },
          { value: "bottom", label: "Bottom", explain: "Below, for a button along the top of the screen." },
          { value: "left", label: "Left", explain: "To the left, for a button at the right edge of the screen." },
        ],
      },
      {
        key: "align",
        name: "Align",
        options: [
          { value: "start", label: "Start", explain: "Lines up with the button's left edge, for a wide button." },
          { value: "center", label: "Centre", explain: "Centred on its button, the usual way." },
          { value: "end", label: "End", explain: "Lines up with the button's right edge." },
        ],
      },
      {
        key: "shortcut",
        name: "Shortcut",
        options: [
          { value: "on", label: "Keys", explain: "Shows the keyboard shortcut after the words, using your computer's keys." },
          { value: "off", label: "No keys", explain: "Words only." },
        ],
      },
    ],
    start: { side: "top", align: "center", shortcut: "on" },
    tools: {
      slow: "Motion at quarter speed. Point at the button to watch the tooltip wait, then grow in.",
      reduced: "For people who ask for less movement: the tooltip fades in without growing or moving.",
    },
  },
  usage:
    'import { Pin } from "lucide-react"\nimport { Button } from "@/components/ui/button"\nimport { Tooltip } from "@/components/ui/tooltip"\n\n<Tooltip content="Pin to top">\n  <Button variant="ghost" icon={<Pin />} label="Pin to top" />\n</Tooltip>',
  notLike: [
    'One component that wraps its trigger, with the text in content: <Tooltip content="…"><Button …/></Tooltip>. There\'s no TooltipProvider, TooltipTrigger, TooltipContent or asChild; <MotionRoot> in the root layout already groups every tooltip.',
    'A shortcut is the shortcut prop, keys as for Kbd (shortcut={["mod", "B"]}): it draws a small Kbd. Don\'t put a Kbd in content.',
    "The trigger is one element that takes focus, usually a Button. An icon-only Button keeps its own label; the tooltip doesn't replace it.",
    "content is a few words of plain text. Nothing clickable inside, no arrow, no delayDuration: it shows after 400ms and never on touch, so it can't be the only place something is said.",
    'side is "top" (default), "right", "bottom" or "left"; align is "start", "center" or "end". It flips by itself when there\'s no room.',
  ],
  examples: [
    {
      title: "A toolbar of icon-only buttons, each with its name and shortcut",
      code: `"use client";

import { Redo2, Undo2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function HistoryButtons({ canUndo, canRedo, onUndo, onRedo }: { canUndo: boolean; canRedo: boolean; onUndo: () => void; onRedo: () => void }) {
  return (
    <div className="flex gap-1">
      <Tooltip content="Undo" shortcut={["mod", "Z"]}>
        <Button variant="ghost" size="sm" icon={<Undo2 />} label="Undo" disabled={!canUndo} onClick={onUndo} />
      </Tooltip>
      <Tooltip content="Redo" shortcut={["mod", "shift", "Z"]}>
        <Button variant="ghost" size="sm" icon={<Redo2 />} label="Redo" disabled={!canRedo} onClick={onRedo} />
      </Tooltip>
    </div>
  );
}`,
    },
    {
      title: "Adding to what's on screen: the full date behind a short one",
      code: `import { Tooltip } from "@/components/ui/tooltip";

export function Posted({ at }: { at: Date }) {
  const full = at.toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short" });
  const short = at.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return (
    <Tooltip content={full} side="bottom" align="start">
      <time dateTime={at.toISOString()} tabIndex={0} className="rounded-inline text-body-sm text-fg-tertiary focus-ring">
        {short}
      </time>
    </Tooltip>
  );
}`,
    },
  ],
};
