import { cards, code, command, groups, links, steps, table, text, type DocPage } from "../content";
import type { DocFacts } from "../facts";

export const installation = (facts: DocFacts): DocPage => {
  const button = facts.buttonInstall;
  const helpers = button.files.filter((f) => f !== "components/ui/button.tsx");
  return {
    slug: "installation",
    file: "installation",
    title: "Installation",
    summary: "Add morph-ds to a React project: one command, then one wrapper at the root.",
    sections: [
      {
        id: "requirements",
        title: "What you need",
        blocks: [
          cards(
            { title: "React 19", description: "Every component is written for it." },
            { title: "Tailwind CSS v4", description: "Without a class prefix: morph-ds stops and says so when it finds one." },
            { title: "TypeScript or JavaScript", description: "TypeScript is recommended, since the types catch mistakes. JavaScript works too." },
          ),
        ],
      },
      {
        id: "add",
        title: "Add your first component",
        blocks: [
          steps(
            {
              title: "Add MotionRoot and a component",
              description:
                "Run it in your project's folder. It brings the theme, the two components and the small files they use, and installs their packages, each pinned to the version the system is tested with.",
              body: command("motion-root button"),
            },
            {
              title: "Keep the theme's import",
              description: "The theme goes in its own file, morph-ds.css, beside your stylesheet. morph-ds imports it once, straight after Tailwind:",
              body: code("globals.css", "css", `@import "tailwindcss";\n${facts.stylesheetImport}`),
            },
            {
              title: "Wrap the app in MotionRoot",
              description: "Once, at the root. It applies reduced motion to every component, and it's the stacking context Base UI's overlays need.",
              body: code("app/layout.tsx", "tsx", facts.rootLayout),
            },
            {
              title: "Use the component",
              description: "Import it at the top of the file, then place it where it goes.",
              body: code("page.tsx", "tsx", facts.buttonUsage),
            },
          ),
        ],
      },
      {
        id: "what-lands",
        title: "What lands where",
        blocks: [
          text("Files go to your project's own folders. Each component's guide lands beside it, and their imports of each other are rewritten to match."),
          table({
            caption: "Where files go",
            columns: ["Your project", "Where files go"],
            rows: [
              ["components.json with aliases", "Its ui and lib aliases"],
              ["No components.json", "@/components/ui and @/lib, through your tsconfig paths"],
              ["JavaScript", "The same folders, as .jsx and .js files, with JavaScript examples in each guide"],
              ["Monorepo", "The workspace package the ui alias points into, by its own components.json"],
            ],
          }),
          text("morph-ds knows a JavaScript project by `\"tsx\": false` in components.json, or by a jsconfig.json and no tsconfig.json."),
          text(`Adding the Button, for one, brings its own file, ${helpers.length === 1 ? "one helper" : `${helpers.length} helpers`} and ${button.packages.length} packages:`),
          groups({ title: "Files", items: button.files }, { title: "Packages, pinned", items: button.packages }),
        ],
      },
      {
        id: "agents-md",
        title: "The note for AI tools",
        blocks: [
          text("The first time it sets a project up, morph-ds offers a short note for AGENTS.md, the file AI coding tools read when they start:"),
          code("AGENTS.md", "md", facts.agentsNote),
          table({
            caption: "Adding the note",
            columns: ["Flag", "What happens"],
            rows: [
              ["None", "It asks once, while it sets the project up. With no one to answer, it adds nothing and says how."],
              ["`--agents-md`", "Adds the note without asking: for an AI agent setting the project up."],
              ["`--no-agents-md`", "Leaves it out."],
            ],
          }),
          text(
            "Later installs keep the note up to date and leave the rest of the file alone. A project with a CLAUDE.md imports the note from it too, since Claude Code reads only CLAUDE.md when there is one.",
          ),
        ],
      },
      {
        id: "theming",
        title: "Theming",
        blocks: [
          text(
            "To change a token, define it again in your own stylesheet, after the theme's import. Tokens that work together change together: the brand colour is these, as morph-ds.css sets them.",
          ),
          code("globals.css", "css", `:root {\n${facts.brandFamily.map((l) => `  ${l}`).join("\n")}\n}`),
          text("The system measures its own values for contrast on every surface. Yours aren't measured, so keep each token to its job."),
        ],
      },
      {
        id: "next-steps",
        title: "Next steps",
        blocks: [
          links(
            { title: "Using with AI", description: "Point your AI coding tool at the guides, the check and the MCP server.", href: "/docs/using-with-ai" },
            { title: "CLI", description: "Every morph-ds command and option.", href: "/docs/cli" },
            { title: "Components", description: `All ${facts.components}, starting with the Button.`, href: "/components/button" },
          ),
        ],
      },
    ],
  };
};
