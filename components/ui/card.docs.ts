import type { ComponentDocs } from "@/lib/docs";

export const cardDocs: ComponentDocs = {
  name: "Card",
  summary: "A container that groups one thing: a related item, a setting, a summary. Give it an href and the whole card is a link.",
  use: [
    "Grouping one thing, and a grid of things of the same kind.",
    "A whole card that goes somewhere: <Card href=\"...\">, with a CardTitle that names the link.",
  ],
  instead: [
    { when: "Laying out a page's large regions", use: "the panel role (rounded-panel)" },
    { when: "Many rows of the same thing", use: "a table or a list" },
    { when: "Choosing one option out of several", use: "a choice card (planned)" },
    { when: "A card with buttons or links of its own", use: "a plain Card, not a link card" },
  ],
  motion: {
    feeling: "Quiet. A link card brightens under the pointer; nothing moves.",
    moves: [
      { part: "fill", trigger: "hover (link card)", change: "lift to lift-hover", role: "state" },
      { part: "fill", trigger: "press (link card)", change: "to lift-pressed", role: "state" },
    ],
    reduced: "The same: only colour changes, so nothing is removed.",
    donts: ["Don't shrink a link card when pressed: pressing is for things that act as buttons."],
  },
  keyboard: [{ keys: ["Tab"], does: "Moves to a link card and shows the focus ring." }, { keys: ["Enter"], does: "Follows a link card." }],
  accessibility: [
    "A link card is one link, named by its CardTitle.",
    "Secondary text on the fill measures at least 5.0:1 in every state, on every surface.",
    "Set CardTitle's as to the heading level that fits the page's outline.",
  ],
  rules: [
    { rule: "A link card holds no other links or buttons.", checkedBy: 18 },
    { rule: "Don't restyle its fill: it's see-through so it works on every surface." },
    { rule: "Descriptions use secondary text or brighter." },
  ],
  related: [
    { name: "Button", when: "An action, rather than a place to go" },
    { name: "Table", when: "Many rows of the same thing" },
  ],
  morph: ["Fill, fill and edge, or edge only", "Fill strength", "Shadow or none", "Padding"],
};
