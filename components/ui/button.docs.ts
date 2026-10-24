import type { ComponentDocs } from "@/lib/docs";

export const buttonDocs: ComponentDocs = {
  name: "Button",
  summary: "Starts an action. Secondary by default; one primary per view.",
  use: [
    "Anything that does something: save, send, delete, open a dialog. Navigation that should look like a button takes href.",
    "variant: secondary (default), primary for the one main action in a view, ghost for quiet and repeated actions, danger for what destroys.",
    "size: sm 32, md 40 (default), lg 48, matching the control heights.",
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
    "While loading or disabled it stays reachable but does nothing, so focus never jumps.",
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
  morph: ["Corner roundness", "Press depth", "Primary fill: solid, gradient or outline", "Secondary: lift and edge, or edge only"],
};
