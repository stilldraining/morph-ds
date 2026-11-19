import type { ComponentDocs } from "@/lib/docs";

export const codeDocs: ComponentDocs = {
  name: "Code",
  summary: "A piece of code in a sentence or a table cell.",
  aliases: ["inline code", "code span", "monospace", "code tag", "lozenge"],
  jobs: ["name a command, file, prop or value in a sentence", "show a type or a value in a table cell"],
  changes: [
    {
      version: "0.1.0",
      date: "2026-11-19",
      note: "First version, before the first release: moved out of the Code block into its own file, components/ui/code.tsx.",
    },
  ],
  use: [
    "A command, a file name, a prop, a type or a value, inside running text or a table cell.",
    "<Code>formatBytes()</Code>: a lozenge in Kbd's shape, a quiet fill with 4px corners, 20px high.",
    "tone: default for code in text; brand for types and values in an API table; secondary for a default value.",
    "Code too long for its space wraps inside the one lozenge.",
  ],
  instead: [
    { when: "Code on its own lines, to read or copy", use: "Code block" },
    { when: "A command standing on its own, to copy", use: "Command line" },
    { when: "A key to press", use: "Kbd" },
  ],
  motion: {
    feeling: "Still: it's part of the text.",
    moves: [],
    reduced: "Nothing moves.",
    donts: ["Don't give it a hover or a copy of its own: it is read, not used. A command to copy is a CommandLine."],
  },
  keyboard: [],
  accessibility: ["It's a real <code> element: screen readers and search read it as text."],
  rules: [
    { rule: "In a sentence, keep it to one per line: lozenges on stacked lines touch, so list several as a row of lozenges instead." },
    { rule: "Use tone for its role in a table (brand for types and values, secondary for a default), never to make it stand out." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  preview: {
    controls: [
      {
        key: "tone",
        name: "Tone",
        options: [
          { value: "default", label: "Default", explain: "Code in running text: a command, a file name, a prop." },
          { value: "brand", label: "Brand", explain: 'tone="brand": a type or a value in an API table.' },
          { value: "secondary", label: "Secondary", explain: 'tone="secondary": a default value, quieter than the type beside it.' },
        ],
      },
    ],
    start: { tone: "default" },
  },
  related: [
    { name: "Kbd", when: "Keys, not code" },
    { name: "Code block", when: "Code on its own lines" },
    { name: "Table", when: "Types and values in cells" },
  ],
  morph: ["Fill or outline", "Tone colours"],
  usage: `import { Code } from "@/components/ui/code"

<p>Call <Code>formatBytes()</Code> with a number of bytes.</p>`,
  notLike: [
    "Use <Code>, not a bare <code> with classes of your own: the fill, corners and type come with it.",
    "It's no longer exported from @/components/ui/code-block: import it from @/components/ui/code.",
    "There's no variant: its one choice is tone (default, brand, secondary).",
    "A key on the keyboard is Kbd, not Code.",
  ],
  examples: [
    {
      title: "A sentence naming a command and a file",
      code: `import { Code } from "@/components/ui/code";

export function ResetNote() {
  return (
    <p className="max-w-reading text-body-md text-fg-secondary">
      Run <Code>npm run db:reset</Code> to start over. It reads the seed data from <Code>db/seed.sql</Code>.
    </p>
  );
}`,
    },
    {
      title: "Types and defaults in a props table",
      code: `import { Code } from "@/components/ui/code";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const props = [
  { name: "size", type: '"sm" | "md"', fallback: '"md"' },
  { name: "disabled", type: "boolean", fallback: "false" },
];

export function PropsTable() {
  return (
    <Table aria-label="Props">
      <TableHeader>
        <TableRow>
          <TableHead>Prop</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Default</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.map((p) => (
          <TableRow key={p.name}>
            <TableCell>
              <Code>{p.name}</Code>
            </TableCell>
            <TableCell>
              <Code tone="brand">{p.type}</Code>
            </TableCell>
            <TableCell>
              <Code tone="secondary">{p.fallback}</Code>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}`,
    },
  ],
};
