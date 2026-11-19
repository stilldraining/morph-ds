import type { ComponentDocs } from "@/lib/docs";

export const kbdDocs: ComponentDocs = {
  name: "Kbd",
  summary: "A key on the keyboard, shown in text: shortcuts in tooltips, menus, search fields and docs.",
  aliases: ["keyboard key", "keyboard shortcut", "shortcut", "hotkey", "keycap"],
  jobs: ["show a keyboard shortcut"],
  changes: [{ version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." }],
  use: [
    "Showing a key or a shortcut: in a tooltip, beside a menu item, in a search field, in running text.",
    'A shortcut that differs by computer: keys={["mod", "K"]} shows ⌘ K on a Mac and Ctrl K elsewhere.',
    "One size, 20px, everywhere: beside text, in buttons, menus and tooltips.",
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
    {
      rule: "className is for placement only (margin, and flex or grid placement); never colour, size or corners: it takes the colour of the text around it.",
      checkedBy: 22,
    },
  ],
  related: [
    { name: "Tooltip", when: "Naming a control and its shortcut" },
    { name: "Menu", when: "Shortcuts beside menu items" },
    { name: "Code", when: "Commands and code in a sentence, not keys" },
  ],
  morph: ["Keycap, flat or outline", "Fill strength", "Keys side by side, or joined with a plus"],
  usage: `import { Kbd } from "@/components/ui/kbd"

<p className="text-body-sm text-fg-secondary">
  Save with <Kbd keys={["mod", "S"]} />, close with <Kbd>Esc</Kbd>.
</p>`,
  notLike: [
    'A shortcut is one Kbd with keys, not several Kbds joined by "+": <Kbd keys={["mod", "shift", "P"]} />. There\'s no KbdGroup.',
    'Write "mod" for the command key: it shows ⌘ on a Mac and Ctrl elsewhere. Don\'t detect the platform or write ⌘ yourself; shift, alt, ctrl, enter, esc, tab, space, backspace and the arrows are named keys too.',
    "A single key as it reads can be children: <Kbd>Esc</Kbd>. Pass keys or children, not both.",
    "It takes the colour of the text around it, like an icon: put it in secondary or brighter text, and don't colour it. It has one size; Tooltip's and the menu item's shortcut props draw one for you.",
    "Leave platform and KbdPlatform out in product UI: they're for docs and tests.",
    "It shows a key; it doesn't bind one. Not for code (that's Code from the code block) and not clickable.",
  ],
  examples: [
    {
      title: "A hint under a search box",
      code: `import { Kbd } from "@/components/ui/kbd";

export function SearchHint() {
  return (
    <p className="flex items-center gap-1.5 text-body-sm text-fg-secondary">
      Press <Kbd keys={["mod", "K"]} /> to search from anywhere, <Kbd>Esc</Kbd> to close.
    </p>
  );
}`,
    },
    {
      title: "A list of shortcuts",
      code: `import { Kbd } from "@/components/ui/kbd";

const shortcuts = [
  { does: "New note", keys: ["mod", "N"] },
  { does: "Find in note", keys: ["mod", "F"] },
  { does: "Next note", keys: ["alt", "down"] },
];

export function ShortcutList() {
  return (
    <dl className="flex max-w-form flex-col gap-related">
      {shortcuts.map((s) => (
        <div key={s.does} className="flex items-center justify-between text-body-sm text-fg-secondary">
          <dt>{s.does}</dt>
          <dd>
            <Kbd keys={s.keys} />
          </dd>
        </div>
      ))}
    </dl>
  );
}`,
    },
  ],
  preview: {
    controls: [
      {
        key: "computer",
        name: "Computer",
        options: [
          { value: "mac", label: "Mac", explain: "⌘ and ⇧ as symbols, read out as Command and Shift. The page starts on your own computer." },
          {
            value: "other",
            label: "Windows",
            short: "Win",
            explain: 'Ctrl and Shift as words, from the same "mod". The code is the same on both.',
          },
        ],
      },
    ],
    start: { computer: "mac" },
  },
};
