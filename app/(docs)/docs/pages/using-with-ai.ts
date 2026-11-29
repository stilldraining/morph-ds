import { cards, code, files, links, stats, table, text, type DocPage } from "../content";
import type { DocFacts } from "../facts";

/** A small count in words, as prose reads it; larger ones stay digits. */
const words = (n: number) => ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] ?? String(n);

export const usingWithAi = (facts: DocFacts): DocPage => {
  const tests = facts.agentTests;
  return {
    slug: "using-with-ai",
    file: "using-with-ai",
    title: "Using with AI",
    summary: "How AI coding tools find their way around morph-ds: a note, a guide beside each component, a check, and an MCP server.",
    sections: [
      {
        id: "how-it-works",
        title: "How it works",
        blocks: [
          text("Nothing to set up beyond the install. Each part works on its own, and the first three are files and a command, so any AI tool can use them."),
          cards(
            { title: "The note", description: "A few lines in AGENTS.md that send the tool to the guides first.", icon: "note", href: "#the-note" },
            { title: "The guides", description: "One beside each component, written for AI tools: what's different, the rules, examples.", icon: "guide", href: "#the-guides" },
            { title: "The check", description: "Catches what the tool gets wrong, with the fix, before it says it's done.", icon: "check", href: "#the-check" },
            { title: "The MCP server", description: "Finds what to use for a job, even before it's installed.", icon: "mcp", href: "#mcp" },
          ),
        ],
      },
      {
        id: "the-note",
        title: "The note",
        blocks: [
          text(
            "morph-ds offers it the first time it sets a project up (Installation shows it whole). It tells the tool the project uses morph-ds, to read each component's guide before using it, and to run the check before finishing.",
          ),
          text(
            `In the agent tests, ${words(tests.models.length)} Claude models did the same ${words(tests.jobs)} jobs ${words(tests.runsEach)} times each, in each of three set-ups. A run is right when it compiles, breaks no rule, passes every task check and brings no habits from other libraries.`,
          ),
          stats(
            `Agent tests, ${tests.date}: runs that came out right`,
            { label: "The components alone", ...tests.none },
            { label: "Each guide beside its component", ...tests.guide },
            { label: "The guides and the note", ...tests.agents, best: true },
          ),
        ],
      },
      {
        id: "the-guides",
        title: "The guides",
        blocks: [
          text(
            "Each component's guide lands beside it: button.tsx has button.md. Where it differs from what a model remembers, the guide is right. Every guide has the same sections, in the same order, so a tool can read just the one it needs:",
          ),
          files(facts.guideSections),
        ],
      },
      {
        id: "the-check",
        title: "The check",
        blocks: [
          text("It runs the system's rules on the project's own code, so a tool can correct its own work before it says it's done:"),
          code("Terminal", "bash", "npx morph-ds check"),
          table({
            caption: "What the check answers",
            columns: ["Flag", "What it answers"],
            rows: [
              ["None", "Each problem with its file, line, rule and fix, and the guide section that explains it."],
              ["`--json`", "The same, as data, for a tool to read."],
            ],
          }),
          text("It fails when anything breaks a rule, so it can also run before a commit or in CI."),
        ],
      },
      {
        id: "mcp",
        title: "The MCP server",
        blocks: [
          text(
            "For tools that speak MCP, morph-ds serves the system itself. It only reads: adding a component stays a command the tool runs, where you can see it. Add it to the project's .mcp.json:",
          ),
          code(".mcp.json", "json", facts.mcpSetup),
          text("Or, in Claude Code, from the terminal:"),
          code("Terminal", "bash", facts.claudeMcpAdd),
          table({
            caption: "The MCP server's tools",
            columns: ["Tool", "What it does"],
            rows: facts.mcpTools.map((t) => [`\`${t.name}\``, t.does]),
          }),
        ],
      },
      {
        id: "on-this-site",
        title: "On this site",
        blocks: [
          text("For a tool reading this site rather than a project, everything is also served as text:"),
          table({
            caption: "What the site serves as text",
            columns: ["Address", "What it is"],
            rows: [
              ["`/llms.txt`", `The system summed up: its tokens, roles and ${words(facts.rules)} rules, and a link to every guide.`],
              ["`/guides/<name>.md`", "Each component's guide, as its page's AI menu copies it."],
              ["`/docs/md/<page>.md`", "Each docs page as Markdown, as its Copy page button copies it."],
            ],
          }),
        ],
      },
      {
        id: "next-steps",
        title: "Next steps",
        blocks: [
          links(
            { title: "CLI", description: "Every morph-ds command and option.", href: "/docs/cli" },
            { title: "Rules", description: `All ${facts.rules}, each with its reason and its fix.`, href: "/docs/rules" },
            { title: "Components", description: `All ${facts.components}, starting with the Button.`, href: "/components/button" },
          ),
        ],
      },
    ],
  };
};
