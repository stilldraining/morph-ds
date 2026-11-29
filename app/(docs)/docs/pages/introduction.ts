import { cards, links, table, text, type DocPage } from "../content";
import type { DocFacts } from "../facts";

export const introduction = (facts: DocFacts): DocPage => ({
  slug: "",
  file: "introduction",
  title: "Introduction",
  summary: "What morph-ds is, how it's built, and what every component promises.",
  sections: [
    {
      id: "what-it-is",
      title: "What it is",
      blocks: [
        text(
          `morph-ds is a design system that lives in code: ${facts.components} React components, the tokens they're built from, and the rules that keep them consistent. It's made for product interfaces, and for the AI coding tools that build them.`,
        ),
        text(
          "A component isn't a package you import. `npx morph-ds add button` copies its code into your project, where it's yours to read and change: a single .tsx file, with a guide beside it written for AI tools.",
        ),
        cards(
          { title: "React 19 and TypeScript", description: "With JavaScript copies for projects without types." },
          { title: "Tailwind CSS v4", description: "With the system's own names for colour, type and space." },
          { title: "Base UI", description: "Under every interactive component, for the keyboard, focus and screen readers." },
          { title: "Motion", description: "Decided with each component, never added after." },
          { title: "Dark only", description: "A near-black canvas and one violet accent." },
        ),
      ],
    },
    {
      id: "box-and-menu",
      title: "The box and the menu",
      blocks: [
        text(
          "Every foundation has two tiers. The box holds every raw value: colour ramps, type sizes, weights, spacing steps. The menu is a short list of named choices that point into the box, each saying what it's for.",
        ),
        table({
          caption: "Who may use what",
          columns: ["Who", "The menu", "The box", "Made-up values"],
          rows: [
            ["The components", "Only", "Never", "Never"],
            ["Your product code", "First", "When the menu has no fit", "Never"],
          ],
        }),
        text(
          "A value that isn't in the box doesn't exist. When a screen needs one, it's added to the box properly, and checked. When the same box value keeps doing the same job, it earns a name on the menu.",
        ),
      ],
    },
    {
      id: "rules",
      title: "Every rule is a check",
      blocks: [
        text(
          `The system has ${facts.rules} rules, from no pure black to one primary button per view. \`npx morph-ds check\` runs them on your code and lists each problem with its file, line and fix, so an AI tool that has never read them still can't break them.`,
        ),
        text("The system's own code is held to the same rules: a change that breaks one fails its checks."),
      ],
    },
    {
      id: "guarantees",
      title: "What it promises",
      blocks: [
        cards(
          { icon: "contrast", title: "Contrast", description: "Every text colour is measured on every surface it can sit on; the checks fail below WCAG AA." },
          { icon: "keyboard", title: "Keyboard", description: "Everything you can press works from the keyboard, with a focus ring you can see." },
          { icon: "touch", title: "Touch", description: "Tap areas grow to at least 44px on touch screens, without changing how a control looks." },
          { icon: "motion", title: "Reduced motion", description: "With the setting on, movement becomes a fade in place. A product can turn it on too." },
          { icon: "containers", title: "Containers", description: "Components answer to the space they're given, so one fits a sidebar as well as a page." },
        ),
      ],
    },
    {
      id: "next-steps",
      title: "Next steps",
      blocks: [
        links(
          { title: "Installation", description: "Add morph-ds to a project and install your first component.", href: "/docs/installation" },
          { title: "Using with AI", description: "Point your AI coding tool at the guides, the check and the MCP server.", href: "/docs/using-with-ai" },
          { title: "Components", description: `All ${facts.components}, starting with the Button.`, href: "/components/button" },
        ),
      ],
    },
  ],
});
