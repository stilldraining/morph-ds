import type { ComponentDocs } from "@/lib/docs";

export const kbdDocs: ComponentDocs = {
  name: "Kbd",
  summary: "A key on the keyboard, shown in text: shortcuts in tooltips, menus, search fields and docs.",
  use: [
    "Showing a key or a shortcut: in a tooltip, beside a menu item, in a search field, in running text.",
    'A shortcut that differs by computer: keys={["mod", "K"]} shows ⌘ K on a Mac and Ctrl K elsewhere.',
    "size md (the default) beside text; size sm inside a 16px line, as in a tooltip.",
  ],
  instead: [
    { when: "Showing code", use: "inline code" },
    { when: "A key people click", use: "a Button with the Kbd inside it" },
  ],
  motion: {
    feeling: "Still. It labels a key; it never moves.",
    moves: [],
    reduced: "Nothing changes: it never moves.",
    donts: ["Don't animate it. Lighting a key up when it's pressed is a possible morph treatment, not a default."],
  },
  keyboard: [],
  accessibility: [
    'Symbols carry a hidden full name, so a screen reader says "Command K", not the symbol.',
    "It's plain text to assistive technology, which is right: it isn't a control.",
    "Its text takes the colour around it. Keep that text secondary or brighter: tertiary drops below 4.5:1 on surfaces 2 to 4.",
  ],
  rules: [
    { rule: "Never put a Kbd in tertiary or disabled text.", checkedBy: 17 },
    { rule: 'Write shortcuts with keys and named keys ("mod", "shift"), so each computer shows its own.' },
    { rule: "Don't restyle it: no colour, size or corner classes." },
  ],
  related: [
    { name: "Tooltip", when: "Naming a control and its shortcut" },
    { name: "Menu", when: "Shortcuts beside menu items" },
    { name: "Code block", when: "Commands and code, not single keys" },
  ],
  morph: ["Keycap, flat or outline", "Fill strength", "Keys side by side, or joined with a plus"],
};
