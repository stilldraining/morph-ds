import type { ComponentDocs } from "@/lib/docs";

export const tooltipDocs: ComponentDocs = {
  name: "Tooltip",
  summary: "A short label for a control, shown on hover or keyboard focus: what it does, and its shortcut.",
  use: [
    "Naming an icon-only control, and showing its keyboard shortcut.",
    "A few words of plain text. Wrap the one trigger: <Tooltip content=\"Copy\" shortcut={[\"mod\", \"C\"]}><Button ... /></Tooltip>.",
    "Touch screens never see it, so it only ever repeats or adds to what is already on screen.",
  ],
  instead: [
    { when: "Links, buttons or anything to click", use: "a popover (planned)" },
    { when: "Something people must read to finish a task", use: "text on the page" },
    { when: "Feedback after an action", use: "Toast (planned)" },
    { when: "Explaining why a control is disabled", use: "text beside it: a disabled control can't be focused" },
  ],
  motion: {
    feeling: "Quick and quiet. It waits a moment, rises from its trigger, and is gone the instant you leave.",
    moves: [
      { part: "tooltip", trigger: "after the hover or focus wait", change: "fades in, growing from 96% and 4px toward its trigger", role: "reveal" },
      { part: "tooltip", trigger: "hover or focus ends", change: "fades out", role: "reveal" },
      { part: "tooltip", trigger: "moving to another trigger soon after one closes", change: "shows at once, with no entrance", role: "none" },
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
  ],
  related: [
    { name: "Kbd", when: "The shortcut inside it" },
    { name: "Button", when: "The usual trigger, often icon-only" },
    { name: "Menu", when: "A list of actions from one control" },
  ],
  morph: ["Dark, light or brand fill", "An arrow or none", "The wait and the skip window", "Fade only, or rise"],
};
