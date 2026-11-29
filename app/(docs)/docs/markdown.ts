import { installCommand } from "@/lib/install";

import { checkedIn, explainedIn, hrefOf, type DocBlock, type DocPage } from "./content";

/*
 * A docs page as Markdown, for AI tools: the same data the page renders, so the two can't
 * disagree. The text's marks (`code`, **strong**) are Markdown already. Links are written
 * whole, from the site's root, so a pasted copy still says where they go.
 */
const cell = (s: string) => s.replace(/\|/g, "\\|");
/** A fenced block, with its file name where it has one. */
const fence = (lang: string, source: string, title?: string) => ["```" + lang + (title ? ` title="${title}"` : ""), source, "```"].join("\n");
/** Inside a numbered step, so a reader (and a Markdown renderer) keeps it with its step. */
const indent = (s: string) => s.replace(/^(?=.)/gm, "   ");

function block(b: DocBlock): string {
  switch (b.kind) {
    case "text":
      return b.text;
    case "list":
      return b.items.map((i) => `- ${i}`).join("\n");
    case "table": {
      const { columns, rows } = b.table;
      return [`| ${columns.map(cell).join(" | ")} |`, `| ${columns.map(() => "---").join(" | ")} |`, ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`)].join(
        "\n",
      );
    }
    case "cards":
      return b.cards.map((c) => `- **${c.title}**: ${c.description}`).join("\n");
    case "stats":
      return `${b.caption}:\n\n${b.stats.map((s) => `- **${s.right} of ${s.total}**: ${s.label}`).join("\n")}`;
    case "steps":
      return b.steps.map((s, i) => [`${i + 1}. **${s.title}** ${s.description}`, ...(s.body ? [indent(block(s.body))] : [])].join("\n\n")).join("\n\n");
    case "command":
      return fence("bash", installCommand(b.item));
    case "code":
      return fence(b.lang, b.code, b.title);
    case "files":
      return b.items.map((i) => `\`${i}\``).join(", ");
    case "groups":
      return b.groups.map((g) => `- **${g.title}**: ${g.items.map((i) => `\`${i}\``).join(", ")}`).join("\n");
    case "rules":
      return b.rules
        .map((r) => [`### ${r.rule}. ${r.title}`, r.reason, `The rule in full: ${r.text}`, "Breaks it:", fence("tsx", r.example), `The check says: ${r.fix}`, `${checkedIn(r.checked)}.${r.guide ? ` Explained in: ${explainedIn(r.guide)}.` : ""}`].join("\n\n"))
        .join("\n\n");
    case "links":
      return b.links.map((l) => `- ${l.href ? `[${l.title}](${l.href})` : l.title}: ${l.description}`).join("\n");
  }
}

export function toMarkdown(page: DocPage) {
  const parts = [`# ${page.title}`, page.summary, `The page: ${hrefOf(page)}`];
  for (const s of page.sections) parts.push(`## ${s.title}`, ...s.blocks.map(block));
  return `${parts.join("\n\n")}\n`;
}
