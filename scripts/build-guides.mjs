// Builds each component's guide for AI tools (docs/ai-guides.md says what a guide is for):
// public/guides/<component>.md, from the component's write-up (<component>.docs.ts), the
// data generated from its code (lib/generated/docs-data.json) and the tokens
// (app/globals.css). Its examples are also written to lib/generated/guide-examples, where
// the type check and the rule check run on them, so a guide can't show code that doesn't
// work. Each guide and the comment at the top of its component share a version stamp
// (cli/stamp.mjs): this build writes both. Every guide has the same sections, in the same order
// (cli/guide-sections.mjs). It also writes the catalogue, public/r/catalog.json: every component,
// built or planned (lib/planned.ts), with the names people search with and the jobs it does, for
// the CLI and the MCP. With --check, fails if anything is stale.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

import { guideSections, recipeSections, splitGuide } from "../cli/guide-sections.mjs";
import { guideLine, header, stampOf, withoutHeader } from "../cli/stamp.mjs";
import { guideOf } from "../cli/rules.mjs";
import { installCommand, namespace, shadcnVersion } from "../lib/install.ts";
import { notComponents, planned, shadcnComponents } from "../lib/planned.ts";

const base = join(import.meta.dirname, "..");
const check = process.argv.includes("--check");
const guidesDir = join(base, "public/guides");
const examplesDir = join(base, "lib/generated/guide-examples");

const ui = join(base, "components/ui");
const stems = readdirSync(ui).filter((f) => f.endsWith(".docs.ts")).map((f) => f.replace(/\.docs\.ts$/, "")).sort();
const docsOf = {};
for (const stem of stems) {
  const mod = await import(pathToFileURL(join(ui, `${stem}.docs.ts`)).href);
  docsOf[stem] = Object.values(mod).find((v) => v && typeof v === "object" && "name" in v);
}
const stemOf = Object.fromEntries(stems.map((stem) => [docsOf[stem].name, stem]));
const data = JSON.parse(readFileSync(join(base, "lib/generated/docs-data.json"), "utf8"));
const css = readFileSync(join(base, "app/globals.css"), "utf8");

const fence = (lang, code) => `\`\`\`${lang}\n${code.trim()}\n\`\`\``;
const cell = (s) => s.replace(/\|/g, "\\|");
const list = (items) => items.map((i) => `- ${i}`).join("\n");
const sentence = (s) => (/[.!?]$/.test(s) ? s : `${s}.`);
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const problems = [];

/*
 * The system around a component, from the tokens: what an agent needs to style what sits
 * beside it (a heading, a gap, a panel) when the guide is all it has.
 */
const names = (re) => [...new Set([...css.matchAll(re)].map((m) => m[1]))];
const typeRoles = names(/^@utility text-((?:display|title|heading|body|label|caption|code)[a-z-]*) \{/gm);
const fg = names(/^\s*--color-(fg-(?:default|secondary|tertiary|brand|positive|warning|danger|disabled)):/gm);
const surfaces = names(/^\s*--color-(surface-(?:recess|[0-4])):/gm);
const lines = names(/^\s*--color-(line-(?:subtle|default|strong)):/gm);
const radii = names(/^\s*--radius-([a-z]+):/gm);
const space = (name) => `${Number(new RegExp(`--space-${name}:\\s*([\\d.]+)rem`).exec(css)[1]) * 16}px`;
/** Roles as families: text-body-sm/md/lg rather than three names. */
const families = (prefix, roles) => {
  const by = new Map();
  for (const role of roles) {
    const [family, ...rest] = role.split("-");
    by.set(family, [...(by.get(family) ?? []), rest.join("-")]);
  }
  return [...by].map(([family, sizes]) => "`" + prefix + family + (sizes[0] ? `-${sizes.join("/")}` : "") + "`").join(", ");
};
const systemDigest = [
  "Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):",
  list([
    `Type roles: ${families("text-", typeRoles)}. A heading is \`text-heading-md\` or \`text-title-sm\`; text is \`text-body-md\` or \`text-body-sm\`.`,
    `Text colour: ${fg.map((c) => `\`text-${c}\``).join(", ")}.`,
    `Space between things: \`gap-related\` (${space("related")}: a label and its control, buttons side by side), \`gap-group\` (${space("group")}: items in a set), \`gap-section\` (sections of a page). Page edges: \`px-gutter\`. Widths: \`max-w-reading\`, \`max-w-form\`.`,
    `Surfaces and edges: ${surfaces.length ? "`bg-surface-recess`, `bg-surface-0` to `-4`" : ""}, \`bg-lift\` for a see-through card; ${lines.map((l) => `\`border-${l}\``).join(", ")}; corners ${radii.map((r) => `\`rounded-${r}\``).join(", ")}.`,
  ]),
  "Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.",
].join("\n\n");

/*
 * Planned components, by name. A write-up names one in `instead` by its name; its prose may say
 * "a select (planned)", which must name one of these or one of their other names, so nothing is
 * promised that isn't recorded with what to use until then.
 */
const plannedOf = Object.fromEntries(planned.map((p) => [p.name, p]));
const plannedWords = planned.flatMap((p) => [p.name, ...p.aliases].map((w) => w.toLowerCase()));
function plannedProse(stem, field, text) {
  for (const m of text.matchAll(/planned/gi)) {
    const before = text.slice(Math.max(0, m.index - 48), m.index).toLowerCase();
    if (!plannedWords.some((w) => before.includes(w))) problems.push(`${stem}: ${field} says "…${text.slice(Math.max(0, m.index - 48), m.index + 7)}", but names nothing in lib/planned.ts`);
  }
}

/** One "use something else" line: a component, a planned one with what to use until it exists, or something else. */
function insteadLine(stem, i) {
  if (plannedOf[i.use]) return `${i.when}: ${i.use}, which is planned; until then, ${i.until ?? plannedOf[i.use].until}.`;
  if (i.until) problems.push(`${stem}: "${i.use}" has an until, but isn't planned (lib/planned.ts)`);
  if (/planned/i.test(i.use)) problems.push(`${stem}: "${i.use}" says planned in words; name the planned component instead (lib/planned.ts)`);
  return `${i.when}: ${i.use}.`;
}

function related(stem, d) {
  const items = d.related.map((r) => {
    const other = stemOf[r.name];
    if (!other) {
      problems.push(`${stem}: related "${r.name}" isn't a component with a write-up`);
      return `${r.name}: ${lower(r.when)}.`;
    }
    return `${r.name} (\`@/components/ui/${other}\`, guide \`${other}.md\`): ${lower(r.when)}.`;
  });
  // "Use something else" leaves out what the related list already names.
  const named = new Set(d.related.map((r) => r.name));
  const instead = d.instead.filter((i) => !named.has(i.use)).map((i) => insteadLine(stem, i));
  return [items.length ? list(items) : "", instead.length ? `Use something else:\n\n${list(instead)}` : ""].filter(Boolean).join("\n\n");
}

/*
 * What a write-up must say about itself for the catalogue: other names, jobs, and its versions,
 * newest first. Another component's name can't be one of its other names, or a search would
 * send an agent to the wrong one.
 */
const semver = /^(\d+)\.(\d+)\.(\d+)$/;
const newer = (a, b) => {
  const [x, y] = [semver.exec(a), semver.exec(b)].map((m) => m.slice(1).map(Number));
  for (let k = 0; k < 3; k++) if (x[k] !== y[k]) return x[k] > y[k];
  return false;
};
function catalogueProblems(stem, d) {
  const names = new Set([...stems.map((s) => docsOf[s].name), ...planned.map((p) => p.name)].map((n) => n.toLowerCase()));
  for (const [field, has] of [["aliases", d.aliases?.length], ["jobs", d.jobs?.length], ["changes", d.changes?.length]]) {
    if (!has) problems.push(`${stem}: no ${field} (the catalogue and the MCP need them; see lib/docs.ts)`);
  }
  for (const alias of d.aliases ?? []) if (names.has(alias.toLowerCase())) problems.push(`${stem}: "${alias}" is another component's name, so it can't be one of its other names`);
  if (new Set((d.aliases ?? []).map((a) => a.toLowerCase())).size !== (d.aliases ?? []).length) problems.push(`${stem}: an other name is listed twice`);
  (d.changes ?? []).forEach((c, i, all) => {
    if (!semver.test(c.version)) problems.push(`${stem}: version "${c.version}" isn't major.minor.patch`);
    if (!/^\d{4}-\d\d-\d\d$/.test(c.date)) problems.push(`${stem}: version ${c.version}'s date "${c.date}" isn't YYYY-MM-DD`);
    if (!c.note?.trim()) problems.push(`${stem}: version ${c.version} says nothing about what changed`);
    const next = all[i + 1];
    if (next && semver.test(c.version) && semver.test(next.version) && (!newer(c.version, next.version) || c.date < next.date)) {
      problems.push(`${stem}: changes must run newest first: ${c.version} (${c.date}) comes before ${next.version} (${next.date})`);
    }
  });
  for (const field of ["notLike", "rules", "use", "apiNote"]) {
    const value = d[field];
    for (const text of Array.isArray(value) ? value.map((v) => (typeof v === "string" ? v : v.rule)) : value ? [value] : []) plannedProse(stem, field, text);
  }
}
/*
 * Motion matches its write-up: the motion a component's own files use is exactly the motion its
 * write-up names, so neither drifts. Each line's role is a motionRole, "state" (transition-state),
 * "spin" or "pulse" (the two loops), "none", or "<Component>'s" for motion a part it's built from
 * brings with it, which must be one of its registry dependencies.
 */
const motionSource = readFileSync(join(base, "lib/motion.ts"), "utf8");
const motionRoles = [...(/export const motionRole = \{([\s\S]*?)\n\};/.exec(motionSource)?.[1] ?? "").matchAll(/^ {2}(\w+):/gm)].map((m) => m[1]);
if (!motionRoles.length) problems.push("lib/motion.ts: can't read the motionRole names");
const registryItems = JSON.parse(readFileSync(join(base, "registry.json"), "utf8")).items;
// Roles that live in CSS: the state colours, the loops, and the popups' movement (app/globals.css).
const classRoles = {
  state: /(?<![\w-])transition-state(?![\w-])/,
  spin: /(?<![\w-])animate-spin(?![\w-])/,
  pulse: /(?<![\w-])animate-pulse(?![\w-])/,
  reveal: /(?<![\w-])motion-reveal(?![\w-])/,
  sheet: /(?<![\w-])motion-(?:sheet|drawer)(?![\w-])/,
  scrim: /(?<![\w-])motion-scrim(?![\w-])/,
};
for (const stem of stems) {
  const item = registryItems.find((i) => i.files?.some((f) => f.path === `components/ui/${stem}.tsx`));
  if (!item) continue;
  // A helper with no page of its own (the Copy button) moves for the component built from it, so its code counts as the component's.
  const helpers = (item.registryDependencies ?? [])
    .map((dep) => registryItems.find((i) => `${namespace}/${i.name}` === dep))
    .filter((dep) => dep?.type === "registry:ui" && !dep.files.some((f) => stems.some((s) => f.path === `components/ui/${s}.tsx`)));
  const code = [item, ...helpers]
    .flatMap((it) => it.files.filter((f) => f.path.endsWith(".tsx")))
    .map((f) => readFileSync(join(base, f.path), "utf8"))
    .join("\n");
  // instant isn't a move (something changing at once), so write-ups don't list it.
  const used = new Set([...code.matchAll(/motionRole\.(\w+)/g)].map((m) => m[1]).filter((r) => r !== "instant"));
  for (const [role, re] of Object.entries(classRoles)) if (re.test(code)) used.add(role);
  const named = new Set();
  for (const move of docsOf[stem].motion.moves) {
    const part = /^(.+)'s$/.exec(move.role)?.[1];
    if (part) {
      if (!stemOf[part]) problems.push(`${stem}: motion "${move.part}" is the ${move.role} motion, but there's no ${part} component`);
      else if (!item.registryDependencies?.includes(`@morph-ds/${stemOf[part]}`)) problems.push(`${stem}: motion "${move.part}" is the ${move.role} motion, but it isn't built from the ${part}`);
    } else if (move.role === "none") continue;
    else if (motionRoles.includes(move.role) || move.role in classRoles) named.add(move.role);
    else problems.push(`${stem}: motion "${move.part}" has the role "${move.role}"; name a motionRole (${motionRoles.join(", ")}), state, spin, pulse, none, or "<Component>'s"`);
  }
  for (const role of used) if (!named.has(role)) problems.push(`${stem}: its code moves on the ${role} role, which its write-up's motion doesn't say`);
  for (const role of named) if (!used.has(role)) problems.push(`${stem}: its write-up's motion names the ${role} role, which its code doesn't use`);
}

for (const p of planned) {
  if (stemOf[p.name]) problems.push(`lib/planned.ts: ${p.name} is built (components/ui/${stemOf[p.name]}.docs.ts); take it out of the planned list`);
  if (!p.aliases.length || !p.jobs.length || !p.until) problems.push(`lib/planned.ts: ${p.name} needs its other names, jobs and what to use until it exists`);
  for (const alias of p.aliases) if (stemOf[alias] || planned.some((o) => o.name.toLowerCase() === alias.toLowerCase())) problems.push(`lib/planned.ts: ${p.name}'s other name "${alias}" is a component's name`);
}

function builtIn(stem, d, g) {
  const items = [...d.accessibility.map(sentence), ...(d.looks ?? []).map(sentence)];
  if (d.keyboard.length) items.push(`Keys: ${d.keyboard.map((k) => `${k.keys.join(" + ")}: ${lower(k.does).replace(/\.$/, "")}`).join("; ")}.`);
  if (d.motion?.moves.length) {
    items.push(
      `Motion: ${d.motion.moves.map((m) => `${m.change} (${m.trigger})`).join("; ")}. With reduced motion: ${lower(sentence(d.motion.reduced))} That needs \`<MotionRoot>\` from \`@/components/ui/motion-root\` once, in the root layout.`,
    );
  }
  const measured = (g.contrast ?? []).filter((c) => c.needs !== null);
  // The guide says it meets AA only because it does: a pair below what it needs fails the build.
  for (const c of measured) if (c.min < c.needs) problems.push(`${stem}: ${c.label} is ${c.min.toFixed(2)}:1 at its lowest, under the ${c.needs}:1 WCAG 2.2 AA asks for`);
  if (measured.length) {
    const closest = measured.reduce((a, c) => (c.min / c.needs < a.min / a.needs ? c : a));
    items.push(
      `Contrast meets WCAG 2.2 AA in every state, on every surface, in both of the system's (dark) themes; the closest is ${lower(closest.label)} at ${closest.min.toFixed(2)}:1 against ${closest.needs}:1. Don't change its colours.`,
    );
  }
  return list(items);
}

function guide(stem) {
  const d = docsOf[stem];
  const g = data[stem] ?? {};
  for (const [field, has] of [["notLike", d.notLike?.length], ["examples", d.examples?.length], ["usage", d.usage]]) {
    if (!has) problems.push(`${stem}: no ${field} (a guide without it can't do its job; see docs/ai-guides.md)`);
  }
  catalogueProblems(stem, d);
  const stamp = stampOf(readFileSync(join(ui, `${stem}.tsx`), "utf8"));
  // Every section, in the fixed order (cli/guide-sections.mjs); one with nothing to say fails the build.
  const body = {};
  body["not-what-you-may-remember"] = list(d.notLike ?? []);
  body.rules = list(d.rules.map((r) => sentence(r.rule) + (r.checkedBy ? ` The rule check enforces it (rule ${r.checkedBy}).` : "")));
  body.use = d.usage ? fence("tsx", d.usage) : "";
  body.examples = (d.examples ?? []).map((e) => `### ${e.title}\n\n${fence("tsx", e.code)}`).join("\n\n");
  // One table per part with props of its own, the root first; a part's heading only when there are several.
  const tables = [...(g.api?.length ? [{ name: d.name, api: g.api }] : []), ...(g.parts ?? [])];
  const table = (api) =>
    [
      "| Prop | Type | Default | What it does |",
      "| --- | --- | --- | --- |",
      ...api.map((r) => {
        const dflt = r.required ? "required" : r.default ? `\`${cell(r.default)}\`` : "";
        const does = [r.does, r.example ? `Example: \`${cell(r.example)}\`.` : ""].filter(Boolean).join(" ");
        return `| \`${r.name}\` | \`${cell(r.type)}\` | ${dflt} | ${cell(does)} |`;
      }),
    ].join("\n");
  const tableText = tables.length === 1 && tables[0].name === d.name ? [table(tables[0].api)] : tables.map((t) => `### ${t.name}\n\n${table(t.api)}`);
  body.props = [...tableText, d.apiNote ?? ""].filter(Boolean).join("\n\n");
  body["built-in-dont-rebuild"] = builtIn(stem, d, g);
  body.related = related(stem, d);
  body["the-system-around-it"] = systemDigest;
  if (g.install) {
    const { packages, files, theme } = g.install;
    const others = files.filter((f) => f !== `components/ui/${stem}.tsx`);
    body.install = [
      fence("bash", installCommand(stem)),
      `It brings ${theme ? "the theme and " : ""}${others.map((f) => `\`${f}\``).join(", ")}, into the project's own folders (the \`ui\` and \`lib\` aliases in \`components.json\`, else \`components/ui\` and \`lib\`), with this guide beside the component; a JavaScript project gets them as \`.jsx\` and \`.js\` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from \`components.json\`: \`"registries": { "${namespace}": "<registry URL>/r/{name}.json" }\` (or \`--registry\`). Without the CLI: install ${packages.map((p) => `\`${p}\``).join(", ")}, then copy \`components/ui/${stem}.tsx\` and those files${theme ? ", and the theme's tokens into `app/globals.css`" : ""}. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.`,
    ].join("\n\n");
  }
  body.changes = list((d.changes ?? []).map((c) => `${c.version} (${c.date}): ${sentence(c.note)}`));
  const parts = [
    `# ${d.name}`,
    "> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.",
    d.summary,
    `Also called: ${(d.aliases ?? []).join(", ")}. Use it to: ${(d.jobs ?? []).join("; ")}.`,
    guideLine(d.changes?.[0]?.version ?? "0.0.0", stamp),
  ];
  for (const { id, title } of guideSections) {
    if (!body[id]?.trim()) problems.push(`${stem}: the guide's "${title}" section would be empty; every guide has every section (cli/guide-sections.mjs)`);
    else parts.push(`## ${title}\n\n${body[id]}`);
  }
  return parts.join("\n\n") + "\n";
}

// Everything this build writes, by path.
const outputs = new Map();
for (const stem of stems) {
  outputs.set(join(guidesDir, `${stem}.md`), guide(stem));
  // The component itself starts with the comment that names its guide, stamped as the guide is, in the file's own line endings.
  const componentPath = join(ui, `${stem}.tsx`);
  const source = readFileSync(componentPath, "utf8");
  const stamped = header(stem, stampOf(source)) + withoutHeader(source);
  outputs.set(componentPath, source.includes("\r\n") ? stamped.replace(/\n/g, "\r\n") : stamped);
  (docsOf[stem].examples ?? []).forEach((e, i) => {
    outputs.set(
      join(examplesDir, `${stem}-${i + 1}.tsx`),
      `// Generated from components/ui/${stem}.docs.ts by npm run guides:build: example ${i + 1}, "${e.title}". Don't edit.\n${e.code.trim()}\n`,
    );
  });
}
/*
 * The catalogue: every component, built or planned, as data, served beside the registry's items
 * (public/r/catalog.json, so `{name}` = "catalog" in the registry's URL finds it). It's what a
 * search by need runs over (the MCP's find_components, the CLI): the names people use, the jobs,
 * what to use instead, the version and what changed. Generated, never edited.
 */
/*
 * Recipes: whole screens, recipes/<id>.tsx with its write-up beside it, recipes/<id>.recipe.ts.
 * The code is a real file, checked as product code; this build writes its guide
 * (public/recipes/<id>.md), the page that renders it (app/recipes/<id>/page.tsx, for the
 * behaviour tests and reviews) and its entry in the catalogue. What it uses is read from its
 * imports; a planned component it stands in for fails the build once it's built.
 */
const recipesDir = join(base, "recipes");
const recipeGuidesDir = join(base, "public/recipes");
const recipePagesDir = join(base, "app/recipes");
const recipeIds = existsSync(recipesDir) ? readdirSync(recipesDir).filter((f) => f.endsWith(".recipe.ts")).map((f) => f.replace(/\.recipe\.ts$/, "")).sort() : [];
const recipes = [];
for (const id of recipeIds) {
  const mod = await import(pathToFileURL(join(recipesDir, `${id}.recipe.ts`)).href);
  const r = Object.values(mod).find((v) => v && typeof v === "object" && "exports" in v);
  const codePath = join(recipesDir, `${id}.tsx`);
  if (!r || !existsSync(codePath)) {
    problems.push(`recipes/${id}: needs its write-up (${id}.recipe.ts, a RecipeDocs) and its code (${id}.tsx)`);
    continue;
  }
  const code = readFileSync(codePath, "utf8").replace(/\r\n/g, "\n");
  const uses = [...new Set([...code.matchAll(/from "@\/components\/ui\/([\w-]+)"/g)].map((m) => m[1]))].sort();
  for (const stem of uses) if (!docsOf[stem]) problems.push(`recipes/${id}: imports components/ui/${stem}, which has no write-up`);
  if (!new RegExp(`^export function ${r.exports}\\(\\)`, "m").test(code)) problems.push(`recipes/${id}: doesn't export function ${r.exports}(), which takes no props, for its page`);
  for (const [field, has] of [["aliases", r.aliases?.length], ["jobs", r.jobs?.length], ["keep", r.keep?.length]]) if (!has) problems.push(`recipes/${id}: no ${field}`);
  for (const name of r.standsInFor ?? []) {
    if (stemOf[name]) problems.push(`recipes/${id}: stands in for ${name}, which is built now (components/ui/${stemOf[name]}); use it, and take it out of standsInFor`);
    else if (!plannedOf[name]) problems.push(`recipes/${id}: stands in for "${name}", which lib/planned.ts doesn't hold`);
  }
  recipes.push({ id, r, code, uses });
  const usesLines = [
    ...uses.map((stem) => `${docsOf[stem].name} (\`@/components/ui/${stem}\`, guide \`${stem}.md\`).`),
    ...(r.standsInFor ?? []).filter((name) => plannedOf[name]).map((name) => `Until ${name} exists (it's planned): ${plannedOf[name].until}.`),
  ];
  const body = { uses: list(usesLines), keep: list(r.keep.map(sentence)), code: fence("tsx", code) };
  const parts = [
    `# ${r.name}`,
    "> For AI tools: a recipe, a whole screen built the way the system means its components to be put together. Adapt it to the job: keep what Keep lists, and change the data, the words and the calls.",
    r.summary,
    `Also called: ${r.aliases.join(", ")}. Use it to: ${r.jobs.join("; ")}.`,
    ...recipeSections.map(({ id: section, title }) => `## ${title}\n\n${body[section]}`),
  ];
  outputs.set(join(recipeGuidesDir, `${id}.md`), parts.join("\n\n") + "\n");
  outputs.set(
    join(recipePagesDir, id, "page.tsx"),
    `// Generated from recipes/${id}.recipe.ts by npm run guides:build: the recipe's page, for the behaviour tests and reviews. Don't edit.\nimport { ${r.exports} } from "@/recipes/${id}";\n\nexport default function Page() {\n  return <${r.exports} />;\n}\n`,
  );
}

if (stems.includes("catalog")) problems.push(`components/ui/catalog: "catalog" is the catalogue's name in the registry; a component can't take it`);
const catalogue = {
  about: "Every morph-ds component, built or planned: generated by npm run guides:build from the components' write-ups and lib/planned.ts. Don't edit.",
  sections: guideSections,
  recipeSections,
  components: [
    ...stems.map((stem) => {
      const d = docsOf[stem];
      const g = data[stem] ?? {};
      return {
        name: d.name,
        id: stem,
        status: "available",
        summary: d.summary,
        aliases: d.aliases ?? [],
        jobs: d.jobs ?? [],
        version: d.changes?.[0]?.version ?? null,
        stamp: stampOf(readFileSync(join(ui, `${stem}.tsx`), "utf8")),
        changes: d.changes ?? [],
        guide: `${stem}.md`,
        add: installCommand(stem),
        instead: d.instead.map((i) =>
          plannedOf[i.use] ? { when: i.when, use: i.use, planned: true, until: i.until ?? plannedOf[i.use].until } : stemOf[i.use] ? { when: i.when, use: i.use, id: stemOf[i.use] } : { when: i.when, use: i.use },
        ),
        related: d.related.map((r) => ({ name: r.name, id: stemOf[r.name] ?? null, when: r.when })),
        ...(g.install ? { install: { packages: g.install.packages, files: g.install.files } } : {}),
        looks: d.looks ?? [],
        contrast: g.contrast ?? [],
      };
    }),
    ...planned.map((p) => ({
      name: p.name,
      status: "planned",
      summary: p.summary,
      aliases: p.aliases,
      jobs: p.jobs,
      until: p.until,
      named: stems.filter((stem) => docsOf[stem].instead.some((i) => i.use === p.name)),
    })),
  ],
  recipes: recipes.map(({ id, r, uses }) => ({
    name: r.name,
    id,
    summary: r.summary,
    aliases: r.aliases,
    jobs: r.jobs,
    uses,
    standsInFor: r.standsInFor ?? [],
    // Beside the catalogue: relative to it, as the registry serves both (public/r and public/recipes).
    guide: `../recipes/${id}.md`,
  })),
};
outputs.set(join(base, "public/r/catalog.json"), JSON.stringify(catalogue, null, 2) + "\n");

// The set follows shadcn's: each of its components finds one here, by name or another name, or is ruled out with a reason.
const findable = new Map(catalogue.components.flatMap((c) => [c.name, ...c.aliases].map((n) => [n.toLowerCase().replace(/[\s-]+/g, " "), c.name])));
for (const name of shadcnComponents) {
  if (!findable.has(name.replace(/-/g, " ")) && !notComponents[name]) {
    problems.push(`lib/planned.ts: shadcn's ${name} finds nothing in the catalogue; plan it, give a component it as another name, or say why not in notComponents`);
  }
}

// llms.txt lists every guide between its markers, so an AI tool reading it finds them.
const llmsPath = join(base, "public/llms.txt");
const llms = readFileSync(llmsPath, "utf8").replace(/\r\n/g, "\n");
const start = "<!-- guides:start -->";
const end = "<!-- guides:end -->";
if (!llms.includes(start) || !llms.includes(end)) problems.push(`public/llms.txt: no ${start} … ${end} markers for the list of guides`);
const index = stems.map((stem) => `- [${docsOf[stem].name}](/guides/${stem}.md): ${docsOf[stem].summary}`).join("\n");
outputs.set(llmsPath, llms.replace(new RegExp(`${start}[\\s\\S]*?${end}`), `${start}\n${index}\n${end}`));

// Each component's registry item ships its guide as one of its ui files, with no target of its
// own, so either CLI puts it in the project's ui folder, beside the component.
const registry = JSON.parse(readFileSync(join(base, "registry.json"), "utf8"));
for (const stem of stems) {
  const item = registry.items.find((i) => i.name === stem);
  const ships = item?.files.some((f) => f.path === `public/guides/${stem}.md` && f.type === "registry:ui" && !f.target);
  if (!ships) problems.push(`registry.json: ${stem} doesn't ship its guide (public/guides/${stem}.md, a registry:ui file with no target)`);
}

// The system's own command is the only install command people or AI tools read. The registry
// still works with shadcn's CLI, pinned (lib/install.ts) to the version registry:test proves.
const pkg = JSON.parse(readFileSync(join(base, "package.json"), "utf8"));
if (pkg.devDependencies?.shadcn !== shadcnVersion) problems.push(`package.json: shadcn is "${pkg.devDependencies?.shadcn}", but lib/install.ts pins ${shadcnVersion}; move them together`);
const guideTexts = [...outputs].filter(([path]) => path.startsWith(guidesDir)).map(([path, text]) => [`public/guides/${path.slice(guidesDir.length + 1)}`, text]);
const recipeTexts = [...outputs].filter(([path]) => path.startsWith(recipeGuidesDir)).map(([path, text]) => [`public/recipes/${path.slice(recipeGuidesDir.length + 1)}`, text]);
for (const [file, text] of [["public/llms.txt", llms], ["README.md", readFileSync(join(base, "README.md"), "utf8")], ...guideTexts, ...recipeTexts]) {
  if (/\bshadcn(@[\w.-]+)?\s+add\b/.test(text)) problems.push(`${file}: shows shadcn's install command; the system's own is \`${installCommand("<name>")}\``);
}
// A guide is read inside a project, where only what morph-ds installs exists: llms.txt never lands there.
for (const [file, text] of [...guideTexts, ...recipeTexts]) if (/llms\.txt/.test(text)) problems.push(`${file}: sends agents to llms.txt, which a project never has; point to what morph-ds installs`);
for (const file of ["public/llms.txt", "README.md", "docs/how-it-works.md"]) {
  if (!existsSync(join(base, file))) continue;
  for (const [, version] of readFileSync(join(base, file), "utf8").matchAll(/shadcn@([\w.-]+)/g)) {
    if (version !== shadcnVersion) problems.push(`${file}: names shadcn@${version}; the pinned version is ${shadcnVersion} (lib/install.ts)`);
  }
}

// The docs count the rules ("the twenty rules", or "the 20 rules"); every count must match the list in llms.txt.
const numberWords = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
for (const tens of "twenty thirty forty fifty sixty seventy eighty ninety".split(" ")) numberWords.push(tens, ...numberWords.slice(1, 10).map((unit) => `${tens}-${unit}`));
const ruleList = llms.split("## Rules for agents editing these components")[1]?.split("\nAlso:")[0] ?? "";
const ruleCount = ruleList.match(/^\d+\. /gm)?.length ?? 0;
for (const file of ["public/llms.txt", "AGENTS.md", "README.md", "docs/how-it-works.md"]) {
  for (const [, said] of readFileSync(join(base, file), "utf8").matchAll(/\bthe (\d+|[a-z]+(?:-[a-z]+)?) rules\b/gi)) {
    const n = /^\d+$/.test(said) ? Number(said) : numberWords.indexOf(said.toLowerCase());
    if (n >= 0 && n !== ruleCount) problems.push(`${file}: says "the ${said} rules", but llms.txt lists ${ruleCount}`);
  }
}

const existing = (dir) => (existsSync(dir) ? readdirSync(dir).map((f) => join(dir, f)) : []);
const extra = [...existing(guidesDir), ...existing(examplesDir), ...existing(recipeGuidesDir)].filter((f) => !outputs.has(f));
// A recipe taken away takes its page with it; the folder's layout is written by hand.
const extraPages = existing(recipePagesDir).filter((d) => !d.endsWith("layout.tsx") && !recipeIds.includes(d.slice(recipePagesDir.length + 1)));

// A section's id is its heading's slug, as Markdown tools make it, so `button.md#rules` works anywhere.
const slug = (title) => title.toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/\s+/g, "-");
for (const { id, title } of [...guideSections, ...recipeSections]) if (slug(title) !== id) problems.push(`cli/guide-sections.mjs: "${title}" has the id ${id}, not its slug, ${slug(title)}`);

// The check points each problem to the section that explains it (cli/rules.mjs, guideOf): each
// link must land on a guide that exists, in a section that names the rule.
const guideText = (stem) => outputs.get(join(guidesDir, `${stem}.md`));
const restyleMessages = stems.map((stem) => `bg-danger restyles the <X> (${stem}.tsx): its className is for placement`);
for (let rule = 1; rule <= 24; rule++) {
  const messages = rule === 21 ? ["a raw <table>; use the system's Table", "a raw text <input>; use the system's Input"] : rule === 22 ? restyleMessages : [""];
  for (const message of messages) {
    const link = guideOf({ rule, message });
    if (!link) continue;
    if (rule === 22 && !link.guide) problems.push(`cli/rules.mjs: rule 22 gives no guide for "${message}"`);
    if (!guideSections.some((s) => s.id === link.section)) problems.push(`cli/rules.mjs: rule ${rule} points to a section, ${link.section}, that guides don't have`);
    else if (link.guide && !guideText(link.guide)) problems.push(`cli/rules.mjs: rule ${rule} points to ${link.guide}.md, which isn't a guide`);
    else if (link.guide && !splitGuide(guideText(link.guide)).sections[link.section]?.includes(`(rule ${rule})`)) {
      problems.push(`cli/rules.mjs: rule ${rule} points to ${link.guide}.md#${link.section}, which doesn't name rule ${rule}`);
    }
  }
}

// Every guide reads back into exactly the fixed sections, so a link to one always lands.
for (const [file, text] of guideTexts) {
  const found = Object.keys(splitGuide(text).sections);
  if (found.length !== guideSections.length) problems.push(`${file}: reads back as ${found.length} of the ${guideSections.length} sections`);
}

// Any problem fails the build: every write-up is complete, so a gap is a fault, not a to-do.
if (problems.length) {
  console.error(`AI guides have problems:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}

const plannedCount = catalogue.components.filter((c) => c.status === "planned").length;
if (check) {
  const stale = [...outputs].filter(([path, text]) => !existsSync(path) || readFileSync(path, "utf8").replace(/\r\n/g, "\n") !== text.replace(/\r\n/g, "\n"));
  if (stale.length || extra.length || extraPages.length) {
    console.error(`The AI guides are out of date with the components (${stale.length + extra.length + extraPages.length} files). Run: npm run guides:build`);
    process.exit(1);
  }
  console.log(`AI guides and the catalogue are up to date for ${stems.length} components and ${plannedCount} planned.`);
} else {
  mkdirSync(guidesDir, { recursive: true });
  mkdirSync(examplesDir, { recursive: true });
  for (const f of extra) rmSync(f);
  for (const d of extraPages) rmSync(d, { recursive: true });
  for (const [path, text] of outputs) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
  }
  const words = (stem) => outputs.get(join(guidesDir, `${stem}.md`)).split(/\s+/).length;
  console.log(
    `AI guides built for ${stems.length} components (button: ${words("button")} words), with ${[...outputs.keys()].filter((p) => p.startsWith(examplesDir)).length} checked examples; the catalogue lists them and ${plannedCount} planned.`,
  );
}
