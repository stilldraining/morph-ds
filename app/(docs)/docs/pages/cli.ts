import { code, command, links, table, text, type DocPage } from "../content";
import type { DocFacts } from "../facts";

/*
 * Each place morph-ds looks for a registry, in words, by the name registryOf in cli/registry.mjs
 * gives it. The order comes from that function (lib/generated/cli.json); a new place it learns
 * to look stops the build here until the page says what it is.
 */
const registrySources = (namespace: string): Record<string, [string, string]> => ({
  "--registry": ["`--registry <url>`", "The option, for one run."],
  MORPH_DS_REGISTRY: ["`MORPH_DS_REGISTRY`", "An environment variable, for every run in that shell."],
  "components.json": ["`components.json`", `The project's "registries" entry for ${namespace}, so everyone on the project uses the same one.`],
  "morph-ds": ["The one it carries", "The registry inside the morph-ds package, the same version as the command. Nothing to set up."],
});

export const cli = (facts: DocFacts): DocPage => {
  const { cli, namespace } = facts;
  const sources = registrySources(namespace);
  return {
    slug: "cli",
    file: "cli",
    title: "CLI",
    summary: "morph-ds adds components to a project, checks its code against the system's rules, and serves the system to AI tools.",
    sections: [
      {
        id: "running",
        title: "Running it",
        blocks: [
          text(`Run it in your project's folder, with your package manager's runner: there's nothing to install first. It needs Node ${cli.node.replace(/^>=\s*/, "")} or later.`),
          command("button"),
        ],
      },
      {
        id: "commands",
        title: "Commands",
        blocks: [
          table({
            caption: "morph-ds's commands",
            columns: ["Command", "What it does"],
            rows: cli.commands.map((c) => [`\`${c.name}\``, c.does]),
            names: "wide",
          }),
          text("In the terminal, `--help` prints these commands and the options below."),
        ],
      },
      {
        id: "options",
        title: "Options",
        blocks: [
          table({
            caption: "morph-ds's options",
            columns: ["Option", "What it does"],
            rows: cli.options.map((o) => [`\`${o.name}\``, o.does]),
            names: "wide",
          }),
        ],
      },
      {
        id: "registry",
        title: "The registry",
        blocks: [
          text("morph-ds adds components from a registry: one JSON file for each component, in shadcn's registry format. It uses the first of these it finds:"),
          table({
            caption: "Where morph-ds looks for the registry, in order",
            columns: ["Where", "What it is"],
            rows: cli.registryOrder.map((from) => sources[from] ?? missing(from)),
            names: "wide",
          }),
          text("To point a project at another registry, name it in components.json:"),
          code("components.json", "json", JSON.stringify({ registries: { [namespace]: "<registry URL>/r/{name}.json" } }, null, 2)),
        ],
      },
      {
        id: "next-steps",
        title: "Next steps",
        blocks: [
          links(
            { title: "Rules", description: `All ${facts.rules} that the check runs, each with its reason and its fix.`, href: "/docs/rules" },
            { title: "Using with AI", description: "The note, the guides, the check and the MCP server.", href: "/docs/using-with-ai" },
            { title: "Components", description: `All ${facts.components}, starting with the Button.`, href: "/components/button" },
          ),
        ],
      },
    ],
  };
};

const missing = (from: string): never => {
  throw new Error(`morph-ds looks for a registry in "${from}", which the CLI page doesn't describe yet: add it to registrySources in app/(docs)/docs/pages/cli.ts.`);
};
