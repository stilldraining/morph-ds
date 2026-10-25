import type { ComponentDocs } from "@/lib/docs";

export const buttonDocs: ComponentDocs = {
  name: "Button",
  summary: "Starts an action. Secondary by default; one primary per view.",
  use: [
    "Anything that does something: save, send, delete, open a dialog. Navigation that should look like a button takes href.",
    "variant: secondary (default), primary for the one main action in a view, ghost for quiet and repeated actions, danger for what destroys.",
    "size: xs 28 (toolbars), sm 32, md 40 (default), lg 48, matching the control heights.",
    "icon before the label says what it does; iconEnd after it says where it goes. Icons are elements: icon={<Download />}. Icon-only buttons need label.",
    "loading keeps its width and shows a spinner once the wait passes 150ms; pressed with onPressedChange makes a toggle.",
  ],
  instead: [
    { when: "Going somewhere inside text", use: "a link" },
    { when: "A setting that's on or off", use: "a switch (planned)" },
    { when: "One choice from a few", use: "Segmented control" },
    { when: "A list of actions", use: "Menu" },
  ],
  motion: {
    feeling: "Answers the finger at once, and settles without a bounce.",
    moves: [
      { part: "button", trigger: "pressing", change: "shrinks to 97% and springs back on release", role: "press" },
      { part: "label and spinner", trigger: "loading begins and ends", change: "the label gives way to the spinner, and back", role: "fade" },
      { part: "fill and text", trigger: "hover, press, toggling", change: "colour only", role: "transition-state" },
    ],
    reduced: "No shrink on press; colour changes and the spinner's fade stay.",
    donts: ["Don't animate its size or position beyond the press.", "Don't make the spinner flash: the 150ms wait and 400ms minimum stay."],
  },
  keyboard: [
    { keys: ["Enter"], does: "Presses it. As a toggle, switches it on or off." },
    { keys: ["Space"], does: "The same as Enter." },
    { keys: ["Tab"], does: "Moves focus to it and shows the ring." },
  ],
  accessibility: [
    'Read as its label and role: "Download, button". Busy while loading; on or off as a toggle.',
    "An icon-only button needs label; the code won't compile without it.",
    "Its tap area is at least 44px on touch screens, without changing how it looks.",
    "While loading it stays reachable but does nothing, so focus never jumps. Disabled, it leaves the tab order, so say nearby why it's disabled.",
  ],
  rules: [
    { rule: "One primary button per view." },
    { rule: "Don't restyle it with colour, size or corner classes; choose a variant and size." },
    { rule: "Use href for navigation, never onClick with a router push." },
    { rule: "Hand icons over as elements, icon={<Download />}, never as bare icons.", checkedBy: 10 },
  ],
  related: [
    { name: "Tooltip", when: "Naming an icon-only button and its shortcut" },
    { name: "Menu", when: "A button that opens a list of actions" },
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
  morph: ["Corner roundness", "Press depth", "Primary fill: solid, gradient or outline", "Secondary: lift and edge, or edge only"],
  preview: {
    controls: [
      {
        key: "variant",
        name: "Variant",
        options: [
          // Primary first: it reads as the top of the order, though secondary is the default.
          { value: "primary", label: "Primary", explain: "The one main action in a view." },
          { value: "secondary", label: "Secondary", explain: "The default, for most actions." },
          { value: "ghost", label: "Ghost", explain: "Quiet: toolbars and repeated actions." },
          { value: "danger", label: "Danger", explain: "Destroys something. Ask first." },
        ],
      },
      {
        key: "size",
        name: "Size",
        options: [
          { value: "sm", label: "Small", explain: "32px high. Lines up with a small input." },
          { value: "md", label: "Medium", explain: "40px high. Lines up with a medium input." },
          { value: "lg", label: "Large", explain: "48px high. Lines up with a large input." },
        ],
      },
      {
        key: "icon",
        name: "Icon",
        options: [
          { value: "none", label: "No icon", explain: "Text only." },
          { value: "before", label: "Icon before", explain: "An icon before the label says what it does." },
          { value: "after", label: "Icon after", explain: "An icon after the label says where it leads, like a menu." },
          { value: "only", label: "Icon only", explain: "No text. It needs a label to be read out, and a tooltip." },
        ],
      },
      {
        key: "state",
        name: "State",
        options: [
          { value: "rest", label: "Rest", explain: "It's live: point at it, press it, or tab to it." },
          { value: "hover", label: "Hover", explain: "The fill steps up one." },
          { value: "pressed", label: "Pressed", explain: "The fill steps up again and it shrinks to 97%." },
          { value: "focus", label: "Focus", explain: "A 2px ring, shown when it's reached from the keyboard." },
          { value: "selected", label: "Selected", explain: "A toggle that's on takes the violet tint. Secondary and ghost only." },
          { value: "loading", label: "Loading", explain: "The spinner waits 150ms, then stays at least 400ms, so quick actions never flash. Clicks are ignored meanwhile." },
          { value: "disabled", label: "Disabled", explain: "No hover, no press. It wins over every other state." },
        ],
      },
    ],
    start: { variant: "primary", size: "md", icon: "before", state: "rest" },
    tools: {
      slow: "Quarter speed. Press it: it shrinks to 97% in 100ms and settles in 250ms; colours change in 150ms.",
      reduced: "For people who ask for less movement: no shrink on press; colours still change.",
      taps: "On touch screens it can be tapped anywhere in at least 44 by 44px, without growing.",
    },
  },
};
