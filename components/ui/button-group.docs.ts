import type { ComponentDocs } from "@/lib/docs";

export const buttonGroupDocs: ComponentDocs = {
  name: "Button group",
  summary: "Buttons that belong together, joined into one control: a split button, or a few related actions.",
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
    moves: [
      { part: "each part", trigger: "hover and press", change: "its own fill, on the state role; no shrink, so a join never opens", role: "state" },
    ],
    reduced: "Nothing moves; colours still change.",
    donts: ["Don't shrink a joined part on press.", "Don't turn the arrow of a split button when its menu opens: it keeps its pressed fill, like every menu trigger."],
  },
  keyboard: [{ keys: ["Tab"], does: "Moves from part to part, as separate buttons." }],
  accessibility: [
    "A group with a name (label), so a screen reader announces what the buttons belong to.",
    "Each icon-only part has its own label, as any icon button.",
    "A focused part draws its ring above its neighbours, so it is never cut off.",
  ],
  rules: [
    { rule: "Give it a label." },
    { rule: "Every part one variant and one size; no ghost groups." },
  ],
  related: [
    { name: "Button", when: "Each part" },
    { name: "Menu", when: "The arrow of a split button opens one" },
    { name: "Segmented control", when: "Choosing one of a few options" },
  ],
  morph: ["Joined, or a small gap between parts", "The join line's strength"],
};
