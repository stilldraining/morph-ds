import { readFileSync } from "node:fs";
import { join } from "node:path";

import { agentsBlock } from "@/cli/agents-md.mjs";
import { guideSections } from "@/cli/guide-sections.mjs";
import { buttonDocs } from "@/components/ui/button.docs";
import data from "@/lib/generated/docs-data.json";
import cliData from "@/lib/generated/cli.json";
import mcpTools from "@/lib/generated/mcp-tools.json";
import rulesData from "@/lib/generated/rules.json";
import { namespace } from "@/lib/install";

import { components } from "../components/pages";
import { claudeMcpAdd, mcpSetup } from "../mcp-setup";

/*
 * What the docs pages say about the system that could go stale, read from where it's decided,
 * at build time: a page never types a count, a file list or a command, it's handed one. Server
 * only: it reads files. Anything it can't find stops the build, rather than showing old words.
 */
// Each file is named in full where it's read: a path built from a variable makes the bundler
// trace the whole project ("overly broad patterns").
const lf = (text: string) => text.replace(/\r\n/g, "\n");
const missing = (what: string): never => {
  throw new Error(`The docs can't find ${what}; the page would go stale.`);
};

/** The numbered rules between llms.txt's rules heading and its "Also:" list. */
function ruleCount() {
  const list = lf(readFileSync(join(process.cwd(), "public/llms.txt"), "utf8")).split("## Rules for agents editing these components")[1]?.split("\nAlso:")[0] ?? missing("llms.txt's rules list");
  return [...list.matchAll(/^\d+\. /gm)].length;
}

/** The line morph-ds writes into the project's stylesheet, as cli/morph-ds.mjs writes it. */
function stylesheetImport() {
  return /const line = `(@import "\.\/morph-ds\.css";)`;/.exec(lf(readFileSync(join(process.cwd(), "cli/morph-ds.mjs"), "utf8")))?.[1] ?? missing("the stylesheet import in cli/morph-ds.mjs");
}

/** An example file, from the line after its opening comment. */
const example = (text: string) => lf(text).replace(/^(\/\/.*\n)+/, "");

/** The brand family as globals.css sets it: the tokens that change together. */
function brandFamily() {
  const lines = [...lf(readFileSync(join(process.cwd(), "app/globals.css"), "utf8")).matchAll(/^\s*(--brand(?:-[a-z-]+)?:[^;]+;)/gm)].map((m) => m[1]);
  return lines.length ? lines : missing("the brand tokens in app/globals.css");
}

/** What adding the Button brings, from the registry (lib/generated/docs-data.json, npm run docs:build). */
function buttonInstall() {
  return data.button.install ?? missing("the Button's install facts");
}

/*
 * The agent tests' baseline (evals/agents/baseline/results.md, npm run evals:agents): for each
 * set-up, how many runs came out right. A run's line says "right." when it did.
 */
function agentTests() {
  const text = lf(readFileSync(join(process.cwd(), "evals/agents/baseline/results.md"), "utf8"));
  const runs = [...text.matchAll(/^- \*\*([a-z]+)-([a-z]+)-([a-z]+)-\d+\*\*: (.*)$/gm)].map(([, job, setup, model, rest]) => ({ job, setup, model, right: rest.startsWith("right.") }));
  if (!runs.length) missing("the runs in evals/agents/baseline/results.md");
  const of = (setup: string) => {
    const these = runs.filter((r) => r.setup === setup);
    if (!these.length) missing(`the "${setup}" runs in the agent tests`);
    return { right: these.filter((r) => r.right).length, total: these.length };
  };
  const date = /^Run (\d{4}-\d{2}-\d{2})/m.exec(text)?.[1] ?? missing("the agent tests' date");
  return {
    date,
    models: [...new Set(runs.map((r) => r.model))],
    jobs: new Set(runs.map((r) => r.job)).size,
    /** Runs of each job, by each model, in each set-up. */
    runsEach: runs.filter((r) => r.setup === runs[0].setup && r.job === runs[0].job && r.model === runs[0].model).length,
    none: of("none"),
    guide: of("guide"),
    agents: of("agents"),
  };
}

export const docFacts = () => ({
  components: components.length,
  rules: ruleCount(),
  stylesheetImport: stylesheetImport(),
  rootLayout: example(readFileSync(join(process.cwd(), "app/(docs)/docs/examples/root-layout.example.tsx"), "utf8")),
  buttonUsage: buttonDocs.usage ?? missing("the Button's usage example"),
  buttonInstall: buttonInstall(),
  agentsNote: agentsBlock().trim(),
  brandFamily: brandFamily(),
  agentTests: agentTests(),
  // Each tool and the first sentence of what it does, from cli/mcp.mjs, by npm run docs:build (docs:check fails when stale).
  mcpTools: mcpTools.length ? mcpTools : missing("the MCP tools in lib/generated/mcp-tools.json"),
  mcpSetup,
  claudeMcpAdd,
  guideSections: guideSections.map((s: { title: string }) => s.title),
  // morph-ds's commands, options, Node and registry order, from its --help and cli/registry.mjs, by npm run docs:build.
  cli: cliData.commands.length ? cliData : missing("morph-ds's commands in lib/generated/cli.json"),
  namespace,
  // Each rule's title, reason and a line that breaks it, with what morph-ds's check says about that line, by npm run docs:build.
  ruleBook: rulesData.rules.length ? rulesData : missing("the rules in lib/generated/rules.json"),
});

export type DocFacts = ReturnType<typeof docFacts>;
