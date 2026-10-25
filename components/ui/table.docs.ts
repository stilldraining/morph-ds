import type { ComponentDocs } from "@/lib/docs";

export const tableDocs: ComponentDocs = {
  name: "Table",
  summary: "Rows of facts to read across: props, keys, measurements, comparisons.",
  use: [
    "Facts that line up in columns, read rather than acted on.",
    "Built like HTML: Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell.",
  ],
  instead: [
    { when: "Laying out a page", use: "the layout roles and regions, never a table" },
    { when: "Rows people click, select, sort or page through", use: "a data table (planned)" },
    { when: "A few labelled values", use: "a list" },
  ],
  motion: {
    feeling: "Still. It's read, not touched.",
    moves: [],
    reduced: "Nothing changes: it never moves.",
    donts: ["Don't highlight rows under the pointer: nothing happens when they're clicked."],
  },
  keyboard: [],
  accessibility: [
    "Every table has a name: a TableCaption (hidden for screen readers only when a heading already names it) or an aria-label.",
    "Header cells say which way they label: columns in the header, rows at the start of a body row.",
    "Header labels use secondary text: tertiary drops below 4.5:1 on the header band from surface 3 up.",
    "A wide table scrolls sideways inside its frame, never the page.",
  ],
  rules: [
    { rule: "Every Table has a TableCaption or an aria-label.", checkedBy: 19 },
    { rule: "Don't use a table for layout." },
    { rule: "Code values in cells go in a Code lozenge; long descriptions in secondary text." },
  ],
  related: [
    { name: "Card", when: "One thing on its own, rather than many in rows" },
    { name: "Kbd", when: "Keys inside a keyboard table" },
  ],
  morph: ["Framed, open or filled", "Header band or a line", "Dividers or stripes", "Cell padding (density)"],
};
