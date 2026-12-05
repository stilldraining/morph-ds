import type { ComponentDocs } from "@/lib/docs";

export const cardDocs: ComponentDocs = {
  name: "Card",
  summary: "A container that groups one thing: a related item, a setting, a summary. Give it an href and the whole card is a link.",
  aliases: ["tile", "panel", "box", "container"],
  jobs: ["group one item's details", "show a summary or a setting", "make a whole tile a link"],
  changes: [{ version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." }],
  use: [
    "Grouping one thing, and a grid of things of the same kind.",
    'A whole card that goes somewhere: <Card href="...">, with a CardTitle that names the link.',
  ],
  instead: [
    { when: "Laying out a page's large regions", use: "the panel role (rounded-panel)" },
    { when: "Many rows of the same thing", use: "a table or a list" },
    { when: "Choosing one option out of several", use: "Choice card" },
    { when: "A card with buttons or links of its own", use: "a plain Card, not a link card" },
  ],
  motion: {
    feeling: "Quiet. A link card brightens under the pointer; nothing moves.",
    moves: [
      { part: "fill", trigger: "hover (link card)", change: "lift to lift-hover", role: "state", audit: "point at it" },
      { part: "fill", trigger: "press (link card)", change: "to lift-pressed", role: "state", audit: "press and release" },
    ],
    reduced: "The same: only colour changes, so nothing is removed.",
    donts: ["Don't shrink a link card when pressed: pressing is for things that act as buttons."],
  },
  keyboard: [
    { keys: ["Tab"], does: "Moves to a link card and shows the focus ring." },
    { keys: ["Enter"], does: "Follows a link card." },
  ],
  accessibility: [
    "A link card is one link, named by its CardTitle.",
    "Secondary text on the fill measures at least 5.0:1 in every state, on every surface.",
    "Set CardTitle's as to the heading level that fits the page's outline.",
  ],
  rules: [
    { rule: "A link card holds no other links or buttons.", checkedBy: 18 },
    {
      rule: "className is for placement only (margin, width, and flex or grid placement); never its fill, edge, corners or padding: the see-through fill works on every surface.",
      checkedBy: 22,
    },
    { rule: "Descriptions use secondary text or brighter." },
  ],
  related: [
    { name: "Button", when: "An action, rather than a place to go" },
    { name: "Table", when: "Many rows of the same thing" },
  ],
  morph: ["Fill, fill and edge, or edge only", "Fill strength", "Shadow or none", "Padding"],
  usage:
    'import { Card, CardDescription, CardTitle } from "@/components/ui/card"\n\n<Card>\n  <CardTitle as="h3">Storage</CardTitle>\n  <CardDescription>18 GB of 50 GB used.</CardDescription>\n</Card>',
  notLike: [
    "Three parts only: Card, CardTitle and CardDescription. There's no CardHeader, CardContent, CardFooter or CardAction: put content and buttons straight inside Card, grouping them with flex and a gap role (gap-related, gap-group) on a div.",
    'CardTitle is a div unless you give it as="h2" to "h6": pick the level that fits the page\'s outline.',
    "Its fill is the see-through bg-lift, so it's one step lighter on any surface. Don't give it bg-card, bg-surface-*, a border colour or a shadow of your own; className is for layout (gap, width, placement).",
    "href makes the whole card one link. A link card holds no buttons or other links (rule 18); a card with actions is a plain Card with Buttons inside.",
    "Padding and corners come with it (p-4, rounded-card). Don't override them per card.",
  ],
  preview: {
    controls: [
      {
        key: "state",
        name: "State",
        options: [
          {
            value: "rest",
            label: "Rest",
            explain: "This card is a link. Try it: point at it, press it, or tab to it. A card that isn't a link looks the same but doesn't react.",
          },
          { value: "hover", label: "Hover", explain: "Pointing at it makes it a little brighter. Nothing moves." },
          { value: "pressed", label: "Pressed", explain: "Pressing makes it brighter still. It doesn't shrink." },
          { value: "focus", label: "Focus", explain: "An outline shows when you reach it with the keyboard." },
        ],
      },
    ],
    start: { state: "rest" },
    tools: {
      slow: "Motion at quarter speed. Point at the card and press it to watch it brighten.",
      reduced: "For people who ask for less movement. Nothing changes here: the card only changes colour.",
      taps: "The whole card can be tapped.",
    },
  },
  examples: [
    {
      title: "A setting's card, with its action at the end",
      code: `"use client";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export function TwoStepCard({ on, onSetUp }: { on: boolean; onSetUp: () => void }) {
  return (
    <Card className="flex-row items-center justify-between gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h3">Two-step sign-in</CardTitle>
        <CardDescription>{on ? "On: a code from your phone is asked for at sign-in." : "Off: anyone with your password can sign in."}</CardDescription>
      </div>
      {!on && <Button onClick={onSetUp}>Set up</Button>}
    </Card>
  );
}`,
    },
    {
      title: "A grid of link cards",
      code: `import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const guides = [
  { href: "/learn/routing", title: "Routing", line: "Pages, layouts and links." },
  { href: "/learn/data", title: "Fetching data", line: "On the server, cached." },
  { href: "/learn/forms", title: "Forms", line: "Actions, checks and errors." },
];

export function GuideCards() {
  return (
    <div className="@container">
      <div className="grid gap-group @md:grid-cols-3">
        {guides.map((g) => (
          <Card key={g.href} href={g.href}>
            <CardTitle as="h3">{g.title}</CardTitle>
            <CardDescription>{g.line}</CardDescription>
          </Card>
        ))}
      </div>
    </div>
  );
}`,
    },
  ],
};
