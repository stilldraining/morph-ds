import { sectionTitle } from "@/cli/guide-sections.mjs";

import { links, rules, stats, text, type DocPage, type DocRule } from "../content";
import type { DocFacts } from "../facts";

type RuleFacts = DocFacts["ruleBook"]["rules"][number];

const asRule = (r: RuleFacts): DocRule => ({
  rule: r.rule,
  title: r.title,
  reason: r.reason,
  example: r.example,
  fix: r.fix,
  checked: !r.product ? "system" : r.needsTypeScript ? "yours-with-typescript" : "yours",
  guide: r.guide && { file: r.guide.guide && `${r.guide.guide}.md`, section: sectionTitle(r.guide.section) },
  text: r.text,
});

export const rulesPage = (facts: DocFacts): DocPage => {
  const { groups, rules: all } = facts.ruleBook;
  const total = all.length;
  const count = (keep: (r: RuleFacts) => boolean) => all.filter(keep).length;
  const yours = count((r) => r.product);
  return {
    slug: "rules",
    file: "rules",
    title: "Rules",
    summary: `The system's ${total} rules: why each one holds, a line that breaks it, and what the check says.`,
    sections: [
      {
        id: "how-they-work",
        title: "How they work",
        blocks: [
          text(
            "`npx morph-ds check` runs the rules on your project's code. Each problem comes with its file, line and fix, and the guide section that explains it. The system's own components are held to the ones that apply to them, by its own build.",
          ),
          stats(
            `The ${total} rules, by where they're checked`,
            { label: "Checked in your code", right: yours, total, best: true },
            { label: "Of those, read with your project's TypeScript", right: count((r) => r.product && r.needsTypeScript), total: yours },
            { label: "Hold the system's own components only", right: total - yours, total },
          ),
          text("Each rule below shows a line of code that breaks it and what the check says about that line, as the check itself reports it."),
        ],
      },
      ...groups.map((g) => ({
        id: g.id,
        title: g.title,
        blocks: [rules(all.filter((r) => r.group === g.id).map(asRule))],
      })),
      {
        id: "next-steps",
        title: "Next steps",
        blocks: [
          links(
            { title: "Using with AI", description: "How an AI tool runs the check before it says it's done.", href: "/docs/using-with-ai" },
            { title: "CLI", description: "The check's options, --json among them.", href: "/docs/cli" },
            { title: "Components", description: `All ${facts.components}, each guide with its own rules.`, href: "/components/button" },
          ),
        ],
      },
    ],
  };
};
