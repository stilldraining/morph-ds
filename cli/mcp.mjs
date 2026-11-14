// morph-ds's MCP server: `npx morph-ds mcp`, over stdio, read-only. It serves the system to AI
// tools that speak MCP: what there is for a job (built, added here, or planned, and the recipes),
// each guide or just the sections asked for, the project as morph-ds sees it, the check's result,
// and the command that adds components. It writes nothing: adding stays a command the agent runs,
// where the person can see it.
//
// It reads what the commands read, by running them (`morph-ds info --json`, `morph-ds check
// --json`), so the server and the command line can't disagree; and the registry in force
// (cli/registry.mjs), whose catalogue (catalog.json) lists every component, built or planned.
// A guide comes from beside the component when it's been added here, since that one matches the
// code the project runs; otherwise from the registry, in the project's language.
//
// The protocol by hand, JSON-RPC 2.0 one message per line, so morph-ds keeps to Node's own modules.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

import { guideSections, recipeSections, splitGuide } from "./guide-sections.mjs";
import { besideItems, readItem, readText, registryOf } from "./registry.mjs";

/** The protocol versions this server speaks, newest first; it answers in the client's when it can. */
const protocolVersions = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

/** What the host gives the model when the session starts: when to use which tool. Kept short (Claude Code cuts it at 4,096 characters). */
export const instructions = `morph-ds is the design system this project's interface is built with. It is not shadcn/ui, though some names match: its props, variants and tokens are its own.

- find_components: what the system has for a job ("ask before deleting", "modal", "date input"): components added here, ones ready to add, planned ones not built yet, and recipes for whole screens.
- get_guides: a component's or recipe's guide, or just the sections you need. Read it before you use or change a component; where it differs from what you remember, the guide is right.
- add_command: the command that adds components to this project. Run it yourself; don't add morph-ds components with shadcn's CLI.
- check: run it before you finish, and fix each problem it lists.
- project_info: the project's folders, package manager and what's been added.

A planned component isn't built yet: use what its entry says to use until then.`;

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const sectionIds = [...guideSections, ...recipeSections].map((s) => s.id);

export const tools = [
  {
    name: "find_components",
    title: "Find components",
    description:
      "Search the design system by job or name: what to use for a piece of UI. Each result says whether it's added to this project, ready to add, or planned (not built yet, with what to use until then); recipes are whole screens built from the components. With no query, lists everything.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: 'What the UI needs to do, or a name, in plain words: "ask before deleting", "modal", "pick a date".' } },
      additionalProperties: false,
    },
    annotations: { title: "Find components", ...readOnly },
  },
  {
    name: "get_guides",
    title: "Get guides",
    description:
      "The guides for components or recipes, by name: how to use each, its rules, examples and props. For a component added here, the guide beside it, which matches its code. Ask for sections to get only those.",
    inputSchema: {
      type: "object",
      properties: {
        names: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 10, description: 'Components or recipes, by name or another name: ["button", "drawer", "settings page"].' },
        sections: {
          type: "array",
          items: { type: "string", enum: sectionIds },
          description: "Only these sections (with each guide's opening lines). Leave out for the whole guide.",
        },
      },
      required: ["names"],
      additionalProperties: false,
    },
    annotations: { title: "Get guides", ...readOnly },
  },
  {
    name: "add_command",
    title: "Add command",
    description:
      "The command that adds components to this project, with its package manager, ready to run. It writes nothing itself. Says which names are planned (not built yet) or already added.",
    inputSchema: {
      type: "object",
      properties: { names: { type: "array", items: { type: "string" }, minItems: 1, description: 'Components to add, by name or another name: ["sheet", "toast"].' } },
      required: ["names"],
      additionalProperties: false,
    },
    annotations: { title: "Add command", ...readOnly },
  },
  {
    name: "check",
    title: "Check",
    description:
      "Checks the project's own code against the design system's rules, as `morph-ds check --json` does: each problem with its file, line, rule, fix and the guide section that explains it. Run it before you finish.",
    inputSchema: {
      type: "object",
      properties: { paths: { type: "array", items: { type: "string" }, description: "Files or folders to check, from the project's folder. Leave out to check it all." } },
      additionalProperties: false,
    },
    annotations: { title: "Check", ...readOnly },
  },
  {
    name: "project_info",
    title: "Project info",
    description:
      "The project as morph-ds sees it, as `morph-ds info --json` gives it: its language, ui and lib folders, package manager, the registry, each component added (its version, and whether it's been changed here since), and whether AGENTS.md has the note for AI tools.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { title: "Project info", ...readOnly },
  },
];

/** A mistake in what the tool was asked: said to the model, which can correct it. */
class Refusal extends Error {}

/**
 * Runs the server on stdin and stdout until the host closes it. `cwd` is the project, `registry`
 * the --registry the server was started with, if any.
 */
export async function serve({ cwd, registry, version }) {
  const cli = fileURLToPath(new URL("./morph-ds.mjs", import.meta.url));
  const send = (message) => process.stdout.write(JSON.stringify(message) + "\n");

  /** One morph-ds command, run as the command line would, its JSON output read. */
  function run(args) {
    return new Promise((resolve, reject) => {
      const child = spawn(process.execPath, [cli, ...args, "--json", "--cwd", cwd, ...(registry && args[0] === "info" ? ["--registry", registry] : [])], { stdio: ["ignore", "pipe", "pipe"] });
      let out = "";
      let err = "";
      child.stdout.on("data", (d) => (out += d));
      child.stderr.on("data", (d) => (err += d));
      child.on("error", reject);
      child.on("close", () => {
        try {
          resolve(JSON.parse(out));
        } catch {
          reject(new Error(`morph-ds ${args[0]} gave no JSON: ${(err || out).trim().slice(0, 500)}`));
        }
      });
    });
  }

  /** The project as morph-ds sees it, read fresh on every call; and the registry in force, from it or, with no project here, from the server's own settings. */
  async function context() {
    const project = await run(["info"]);
    const source = project.ok ? project.registry : registryOf({ option: registry, components: componentsJson() });
    if (!source) throw new Refusal(`There's no registry to read: morph-ds was started without one, and this morph-ds carries none. Start it with --registry <url>/r/{name}.json.`);
    return { project: project.ok ? project : null, problem: project.ok ? null : project.error, template: source.template, catalogue: await catalogueOf(source.template) };
  }
  function componentsJson() {
    try {
      return JSON.parse(readFileSync(join(cwd, "components.json"), "utf8"));
    } catch {
      return null;
    }
  }
  const catalogues = new Map();
  async function catalogueOf(template) {
    if (!catalogues.has(template)) {
      const catalogue = await readItem(template, "catalog");
      if (!catalogue?.components) throw new Error(`The registry at ${template} has no catalogue (catalog.json).`);
      catalogues.set(template, catalogue);
    }
    return catalogues.get(template);
  }

  const handlers = {
    find_components: findComponents,
    get_guides: getGuides,
    add_command: addCommand,
    check: async ({ paths = [] }) => {
      const result = await run(["check", ...paths]);
      if (result.ok === false && result.error) throw new Refusal(result.error);
      return JSON.stringify(result, null, 2);
    },
    project_info: async () => {
      const result = await run(["info"]);
      if (!result.ok) return `There's no project here morph-ds can read: ${result.error}\n\nfind_components and get_guides still work, from the registry.`;
      return JSON.stringify(result, null, 2);
    },
  };

  /* ---------- The tools ---------- */

  async function findComponents({ query = "" }) {
    const { project, catalogue } = await context();
    const entries = [...catalogue.components.map((c) => ({ ...c, kind: "component" })), ...(catalogue.recipes ?? []).map((r) => ({ ...r, kind: "recipe", status: "recipe" }))];
    const found = query.trim() ? search(entries, query) : entries.map((entry) => ({ entry, matched: null }));
    if (!found.length) {
      return `Nothing in morph-ds matches "${query}". Try other words for the job, or call find_components with no query to see everything. If the system has nothing for it, build it from the components it has, following their guides.`;
    }
    const lines = found.map(({ entry, matched }) => `- ${describe(entry, project)}${matched ? ` (matched "${matched}")` : ""}`);
    const head = query.trim() ? `For "${query}", best first:` : `Everything in morph-ds: ${catalogue.components.filter((c) => c.status === "available").length} built, ${catalogue.components.filter((c) => c.status === "planned").length} planned, and ${(catalogue.recipes ?? []).length} recipes.`;
    return `${head}\n\n${lines.join("\n")}\n\nRead a guide with get_guides before you use a component.`;
  }

  async function getGuides({ names, sections }) {
    const { project, template, catalogue } = await context();
    const parts = [];
    for (const name of names) {
      const entry = lookup(catalogue, name);
      if (!entry) {
        parts.push(`# ${name}\n\nNo component or recipe is called "${name}".${closest(catalogue, name)}`);
        continue;
      }
      if (entry.status === "planned") {
        parts.push(
          `# ${entry.name}\n\n${entry.name} is planned: it isn't built yet, so there's no guide. ${entry.summary}\n\nUntil it exists: ${entry.until}.${entry.named?.length ? ` ${list(entry.named.map((id) => catalogue.components.find((c) => c.id === id)?.name ?? id))}'s guide${entry.named.length > 1 ? "s say" : " says"} when you'd reach for it.` : ""}`,
        );
        continue;
      }
      const added = project?.components.find((c) => c.name === entry.id);
      let text;
      let note;
      if (entry.kind === "recipe") {
        text = await readText(besideItems(template, entry.guide));
        note = `A recipe: a whole screen, built the way the system means its components to be put together.`;
      } else if (added?.guide) {
        text = readFileSync(join(cwd, added.guide), "utf8");
        note = `The guide beside ${added.file}, for the version added here.${added.edited ? ` ${added.file} has been changed here since it was added: where it and its guide disagree, the code is what runs.` : ""}`;
      } else {
        const item = await readItem(template, entry.id);
        const file = item?.files?.find((f) => f.path.endsWith(".md"));
        text = project?.language === "javascript" ? (file?.javascript?.content ?? file?.content) : file?.content;
        note = `${entry.name} isn't added to this project yet; add_command gives the command that adds it.`;
      }
      note = `${otherName(entry, name)}${note}`;
      if (!text) throw new Error(`The registry has no guide for ${entry.name}.`);
      parts.push(`<!-- ${note} -->\n\n${sections?.length ? only(text, sections, entry.kind) : text.trim()}`);
    }
    return parts.join("\n\n---\n\n");
  }

  async function addCommand({ names }) {
    const { project, problem, catalogue } = await context();
    const adding = [];
    const notes = [];
    for (const name of names) {
      const entry = lookup(catalogue, name);
      if (!entry) notes.push(`"${name}": no component is called that.${closest(catalogue, name)}`);
      else if (entry.kind === "recipe") notes.push(`${entry.name} is a recipe, not a component: read it with get_guides and copy what you need; add the components it uses (${entry.uses.join(", ")}).`);
      else if (entry.status === "planned") notes.push(`${entry.name} is planned, not built yet, so it can't be added. Until it exists: ${entry.until}.`);
      else {
        if (!adding.includes(entry.id)) adding.push(entry.id);
        if (otherName(entry, name)) notes.push(otherName(entry, name).trim());
        const added = project?.components.find((c) => c.name === entry.id);
        if (added) {
          notes.push(
            `${entry.name} is already added (${added.file}); morph-ds keeps it as it is unless the command has --overwrite${added.edited ? `, which would replace the changes made to it here` : ""}.`,
          );
        }
      }
    }
    const runner = project?.runner ?? "npx";
    // A registry the project doesn't name itself goes in the command, or the command would read another.
    const registryFlag = project && ["--registry", "MORPH_DS_REGISTRY"].includes(project.registry?.from) ? ` --registry ${project.registry.template}` : "";
    const command = adding.length ? `${runner} morph-ds add ${adding.join(" ")}${registryFlag}` : null;
    return [
      command ? `Run this in the project's folder${project ? "" : " (once it has a tsconfig.json and Tailwind CSS v4)"}:\n\n\`\`\`sh\n${command}\n\`\`\`` : "Nothing to add.",
      ...notes,
      !project && problem ? `morph-ds can't read the project here yet: ${problem}` : "",
      command ? "It adds each component with its guide beside it and anything it needs, and installs its npm packages. Read each guide before using the component." : "",
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  /* ---------- The protocol ---------- */

  async function handle(message) {
    const { id, method, params } = message ?? {};
    const isRequest = id !== undefined && id !== null;
    const reply = (result) => isRequest && { jsonrpc: "2.0", id, result };
    const error = (code, text) => isRequest && { jsonrpc: "2.0", id, error: { code, message: text } };
    if (message?.jsonrpc !== "2.0" || typeof method !== "string") return error(-32600, "Not a JSON-RPC 2.0 request.");
    switch (method) {
      case "initialize": {
        const asked = params?.protocolVersion;
        return reply({
          protocolVersion: protocolVersions.includes(asked) ? asked : protocolVersions[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "morph-ds", title: "morph-ds design system", version },
          instructions,
        });
      }
      case "ping":
        return reply({});
      case "tools/list":
        return reply({ tools: tools.map((t) => ({ ...t, _meta: { "anthropic/alwaysLoad": true } })) });
      case "tools/call": {
        const tool = tools.find((t) => t.name === params?.name);
        if (!tool) return error(-32602, `No tool called "${params?.name}". The tools: ${tools.map((t) => t.name).join(", ")}.`);
        try {
          const args = params.arguments ?? {};
          const wrong = argumentProblem(tool, args);
          if (wrong) throw new Refusal(wrong);
          return reply({ content: [{ type: "text", text: await handlers[tool.name](args) }] });
        } catch (problem) {
          // What went wrong goes back to the model, which can correct its call or say so.
          return reply({ content: [{ type: "text", text: problem instanceof Refusal ? problem.message : `morph-ds couldn't do that: ${problem.message}` }], isError: true });
        }
      }
      default:
        // Notifications (initialized, cancelled) need no answer; anything else asked of it, this server doesn't do.
        return method.startsWith("notifications/") ? null : error(-32601, `This server doesn't do ${method}.`);
    }
  }

  const lines = createInterface({ input: process.stdin, crlfDelay: Infinity });
  const pending = new Set();
  for await (const line of lines) {
    if (!line.trim()) continue;
    let message;
    try {
      message = JSON.parse(line);
    } catch {
      send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "That line isn't JSON." } });
      continue;
    }
    // Answered in the order they finish; each answer names its request.
    const work = (Array.isArray(message) ? Promise.all(message.map(handle)).then((all) => all.filter(Boolean)) : handle(message)).then((answer) => {
      if (Array.isArray(answer) ? answer.length : answer) send(answer);
    });
    pending.add(work);
    work.finally(() => pending.delete(work));
  }
  await Promise.all(pending);
}

/* ---------- Finding things in the catalogue ---------- */

const stop = new Set("a an the to of for and or in on with my i we you your are want need some that this is it be as at by from into so can let lets".split(" "));
/** Words as the search compares them: lower case, with their endings dropped, so delete, deleting and deleted meet. */
const wordsOf = (text) =>
  (text ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, " ")
    .split(" ")
    .filter((w) => w && !stop.has(w))
    .map((w) => (w.length > 3 ? w.replace(/ies$/, "y").replace(/(ing|ed|es|e|s)$/, "") : w));
const phrase = (text) => wordsOf(text).join(" ");

/** The catalogue's entries for a query, best first: a word in the name counts most, then another name, a job, the summary. */
function search(entries, query) {
  const asked = wordsOf(query);
  const whole = phrase(query);
  const scored = [];
  for (const entry of entries) {
    const fields = [
      [[entry.name, entry.id ?? ""], 6],
      [entry.aliases ?? [], 4],
      [entry.jobs ?? [], 2],
      [[entry.summary], 1],
    ];
    let score = 0;
    let hits = 0;
    let matched = null;
    for (const word of asked) {
      let best = 0;
      for (const [texts, weight] of fields) {
        for (const text of texts) {
          const words = wordsOf(text);
          const hit = words.includes(word) ? weight : word.length >= 4 && words.some((w) => w.length >= 4 && (w.startsWith(word) || word.startsWith(w))) ? weight / 2 : 0;
          if (hit > best) {
            best = hit;
            if (weight >= 4) matched ??= text;
          }
        }
      }
      if (best) hits++;
      score += best;
    }
    // The whole query as a name or a job counts most of all.
    for (const [texts, bonus] of [
      [[entry.name, ...(entry.aliases ?? [])], 12],
      [entry.jobs ?? [], 6],
    ]) {
      const text = texts.find((t) => whole && phrase(t) === whole);
      if (text) {
        score += bonus;
        matched = text === entry.name ? null : text;
      }
    }
    if (score && hits) scored.push({ entry, matched: matched === entry.name ? null : matched, score: score + 3 * hits, coverage: hits / asked.length });
  }
  scored.sort((a, b) => b.coverage - a.coverage || b.score - a.score);
  const [best] = scored;
  // Only entries that match about as much of the query as the best does, and nearly as well; at most eight.
  return scored.filter((s) => s.coverage >= best.coverage - 0.34 && s.score >= best.score * 0.4).slice(0, 8);
}

/** One entry by its id, name or another name, however it's written. */
function lookup(catalogue, name) {
  const key = phrase(name);
  const entries = [...catalogue.components.map((c) => ({ ...c, kind: "component" })), ...(catalogue.recipes ?? []).map((r) => ({ ...r, kind: "recipe" }))];
  return (
    entries.find((e) => [e.id, e.name].some((n) => n && phrase(n) === key)) ??
    // Another name can belong to more than one ("dropdown"): a built component wins over a planned one.
    entries.filter((e) => (e.aliases ?? []).some((a) => phrase(a) === key)).sort((a, b) => (a.status === "planned") - (b.status === "planned"))[0] ??
    null
  );
}

function closest(catalogue, name) {
  const found = search([...catalogue.components, ...(catalogue.recipes ?? [])], name).slice(0, 3);
  return found.length ? ` Closest: ${found.map((f) => f.entry.name).join(", ")}.` : " find_components searches by job.";
}

/** When a name found an entry as another of its names ("drawer" for the Sheet), a sentence saying so, so the answer doesn't look like a mistake. */
function otherName(entry, name) {
  return [entry.id, entry.name].some((n) => n && phrase(n) === phrase(name)) ? "" : `In morph-ds, "${name}" is the ${entry.name}. `;
}

/** Names in a sentence: "A, B and C". */
const list = (names) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0]);

/** A line for one entry: what it is, and how to get it. */
function describe(entry, project) {
  if (entry.kind === "recipe") return `**${entry.name}** (recipe, uses ${entry.uses.join(", ")}): ${entry.summary} Read it with get_guides.`;
  if (entry.status === "planned") return `**${entry.name}** (planned, not built yet): ${entry.summary} Until it exists: ${entry.until}.`;
  const added = project?.components.find((c) => c.name === entry.id);
  if (added) return `**${entry.name}** (added here: ${added.file}, guide ${added.guide ?? "missing"}): ${entry.summary}`;
  return `**${entry.name}** (ready to add; add_command gives the command): ${entry.summary}`;
}

/** A guide with only the sections asked for, after its opening lines. */
function only(text, sections, kind) {
  const known = kind === "recipe" ? recipeSections : guideSections;
  const asked = sections.filter((id) => known.some((s) => s.id === id));
  if (kind === "recipe") {
    // A recipe's sections, cut the same way: from each heading to the next.
    const lf = text.replace(/\r\n/g, "\n");
    const at = recipeSections.map((s) => ({ ...s, index: lf.indexOf(`\n## ${s.title}\n`) })).filter((s) => s.index >= 0);
    const intro = lf.slice(0, Math.min(...at.map((s) => s.index))).trim();
    const pick = at.filter((s) => asked.includes(s.id)).map((s) => lf.slice(s.index + 1, at.find((n) => n.index > s.index)?.index).trim());
    return [intro, ...pick, missing(sections, asked, known)].filter(Boolean).join("\n\n");
  }
  const { intro, sections: all } = splitGuide(text);
  return [intro, ...guideSections.filter((s) => asked.includes(s.id) && all[s.id]).map((s) => all[s.id]), missing(sections, asked, known)].filter(Boolean).join("\n\n");
}
function missing(sections, asked, known) {
  const left = sections.filter((id) => !asked.includes(id));
  return left.length ? `(No ${left.join(", ")} section here; this guide has: ${known.map((s) => s.id).join(", ")}.)` : "";
}

/** What's wrong with a call's arguments, by the tool's own schema, or nothing. */
function argumentProblem(tool, args) {
  if (typeof args !== "object" || Array.isArray(args)) return "The arguments must be an object.";
  const { properties = {}, required = [] } = tool.inputSchema;
  for (const name of required) if (args[name] === undefined) return `${tool.name} needs "${name}".`;
  for (const [name, value] of Object.entries(args)) {
    const spec = properties[name];
    if (!spec) return `${tool.name} takes no "${name}"; it takes ${Object.keys(properties).join(", ") || "nothing"}.`;
    if (spec.type === "string" && typeof value !== "string") return `"${name}" must be text.`;
    if (spec.type === "array") {
      if (!Array.isArray(value) || value.some((v) => typeof v !== "string")) return `"${name}" must be a list of text.`;
      if (spec.minItems && value.length < spec.minItems) return `"${name}" needs at least ${spec.minItems}.`;
      if (spec.maxItems && value.length > spec.maxItems) return `"${name}" takes at most ${spec.maxItems} at once.`;
    }
  }
  return null;
}
