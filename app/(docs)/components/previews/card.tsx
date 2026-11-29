"use client";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * Only a link card has states, so the stage is a link card: at rest it looks exactly like a
 * plain one. What a card sits on, or what's put in it, is around the card rather than the card,
 * so it's in the guide, not here.
 */
const title = "Routing";
const about = "Pages, layouts and links.";

/** Held states the stage shows still; at rest the card is live. */
const held: Record<string, string | undefined> = { hover: "hover", pressed: "active", focus: "focus" };

function render(s: PreviewState) {
  return (
    // A link to nowhere on the stage: pointing, pressing and tabbing are what it's here for.
    <Card href="#routing" onClick={(event) => event.preventDefault()} data-force={held[s.state]} className="w-64 max-w-full">
      <CardTitle as="h3">{title}</CardTitle>
      <CardDescription>{about}</CardDescription>
    </Card>
  );
}

const importLine = (names: string, from: string): Token[] => [
  ["import", "keyword"],
  [` { ${names} } `, "plain"],
  ["from", "keyword"],
  [" ", "plain"],
  [`"${from}"`, "string"],
];
const line = (indent: number, name: string, text: string, attrs: Token[] = []): Token[] => [
  [`${" ".repeat(indent)}<`, "plain"],
  [name, "constant"],
  ...attrs,
  [">", "plain"],
  [text, "plain"],
  ["</", "plain"],
  [name, "constant"],
  [">", "plain"],
];

/** The example code, as coloured tokens. A held state isn't a prop, so the code only notes it. */
function code(s: PreviewState): Token[][] {
  return [
    importLine("Card, CardDescription, CardTitle", "@/components/ui/card"),
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["Example", "function"],
      ["() {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    ...(held[s.state] ? [[[`    {/* ${s.state} is held still in the preview; it isn't a prop */}`, "comment"]] as Token[]] : []),
    [
      ["    <", "plain"],
      ["Card", "constant"],
      [" ", "plain"],
      ["href", "function"],
      ["=", "keyword"],
      ['"/learn/routing"', "string"],
      [">", "plain"],
    ],
    line(6, "CardTitle", title, [
      [" ", "plain"],
      ["as", "function"],
      ["=", "keyword"],
      ['"h3"', "string"],
    ]),
    line(6, "CardDescription", about),
    [
      ["    </", "plain"],
      ["Card", "constant"],
      [">", "plain"],
    ],
    [["  )", "plain"]],
    [["}", "plain"]],
  ];
}

export const cardPreview: ComponentPreview = {
  render,
  code,
  file: "example.tsx",
  // Every state is a link card's, so nothing is ever greyed out.
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [{ key: "state", kind: "stepper" }],
};
