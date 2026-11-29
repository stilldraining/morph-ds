/*
 * A docs page, as data: the page renders it with the system's components (doc-page.tsx), and
 * its Markdown, for AI tools, is written from the same data (markdown.ts), so the two can't
 * say different things. Text is plain, with two marks that read the same in both: `code` and
 * **strong**. Facts that could go stale (counts, commands, file lists, code) are not typed into
 * the text: a page is a function of the facts (facts.ts), read from the source.
 */

/**
 * A row of facts to read across. The first column names the row, at the component pages' 168px;
 * "wide" gives it 192px, for names in Code lozenges too long for that (a command and its
 * arguments). Give every table on the page the same, so their values still start together.
 */
export type DocTable = { caption: string; columns: readonly string[]; rows: readonly (readonly string[])[]; names?: "wide" };

/**
 * One fact as a Card: a name, a line about it, and an icon by name (doc-page.tsx draws it). With
 * an href (a section of the same page, "#id"), the card links to where the page says more.
 */
export type DocCard = { title: string; description: string; icon?: DocIcon; href?: `#${string}` };
export type DocIcon = "contrast" | "keyboard" | "touch" | "motion" | "containers" | "note" | "guide" | "check" | "mcp";

/** A count out of a total, named: one result of a measurement. The best one is marked. */
export type DocStat = { label: string; right: number; total: number; best?: boolean };

/**
 * One rule as product code meets it: its number and title, why it holds, a line that breaks it,
 * what the check says about that line, where it's checked, and the guide section it points to.
 */
export type DocRule = {
  rule: number;
  title: string;
  reason: string;
  example: string;
  fix: string;
  /** In product code, product code with its TypeScript, or the system's own components only. */
  checked: "yours" | "yours-with-typescript" | "system";
  /** The guide and section the check points to ("button.md", "Rules"); a null guide is every guide. */
  guide: { file: string | null; section: string } | null;
  /** The rule in full, as llms.txt has it. */
  text: string;
};

/** Where a rule is checked, in words. */
export const checkedIn = (c: DocRule["checked"]) =>
  c === "system" ? "Holds the system's own components" : c === "yours" ? "Checked in your code" : "Checked in your code, with its TypeScript";
/** The guide section a rule's problems point to, in words. */
export const explainedIn = (g: NonNullable<DocRule["guide"]>) => (g.file ? `${g.file}, ${g.section}` : `Every guide, ${g.section}`);

/** A link to another page, as a Card. Without an href it names a page that isn't built yet. */
export type DocLink = { title: string; description: string; href?: string };

/** One step to follow: what to do, a line on why, and what to run or write, if anything. */
export type DocStep = { title: string; description: string; body?: DocBlock };

export type DocBlock =
  | { kind: "text"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "table"; table: DocTable }
  | { kind: "cards"; cards: readonly DocCard[] }
  /** A few results side by side, each a Card with its count large. */
  | { kind: "stats"; caption: string; stats: readonly DocStat[] }
  | { kind: "links"; links: readonly DocLink[] }
  /** Rules, each a Card: why, a line that breaks it and what the check says. */
  | { kind: "rules"; rules: readonly DocRule[] }
  | { kind: "steps"; steps: readonly DocStep[] }
  /** The command that adds a component, in every package manager's form. */
  | { kind: "command"; item: string }
  | { kind: "code"; code: string; lang: string; title: string }
  /** Files or packages, as a row of Code lozenges. */
  | { kind: "files"; items: readonly string[] }
  /** A few named sets of them, each in a Card. */
  | { kind: "groups"; groups: readonly { title: string; items: readonly string[] }[] };

export type DocSection = { id: string; title: string; blocks: readonly DocBlock[] };

export type DocPage = {
  /** The page's address under /docs: "" is /docs itself. Also names its Markdown, /docs/md/<file>.md. */
  slug: string;
  /** Its Markdown's file name, without .md. */
  file: string;
  title: string;
  /** One line under the title, and the page's description. */
  summary: string;
  sections: readonly DocSection[];
};

export const text = (t: string): DocBlock => ({ kind: "text", text: t });
export const list = (...items: string[]): DocBlock => ({ kind: "list", items });
export const table = (t: DocTable): DocBlock => ({ kind: "table", table: t });
export const cards = (...c: DocCard[]): DocBlock => ({ kind: "cards", cards: c });
export const stats = (caption: string, ...s: DocStat[]): DocBlock => ({ kind: "stats", caption, stats: s });
export const links = (...l: DocLink[]): DocBlock => ({ kind: "links", links: l });
export const rules = (r: readonly DocRule[]): DocBlock => ({ kind: "rules", rules: r });
export const steps = (...s: DocStep[]): DocBlock => ({ kind: "steps", steps: s });
export const command = (item: string): DocBlock => ({ kind: "command", item });
export const code = (title: string, lang: string, source: string): DocBlock => ({ kind: "code", title, lang, code: source });
export const files = (items: readonly string[]): DocBlock => ({ kind: "files", items });
export const groups = (...g: { title: string; items: readonly string[] }[]): DocBlock => ({ kind: "groups", groups: g });

/** The address of a docs page. */
export const hrefOf = (page: Pick<DocPage, "slug">) => (page.slug ? `/docs/${page.slug}` : "/docs");
/** The address of its Markdown. */
export const markdownHrefOf = (page: Pick<DocPage, "file">) => `/docs/md/${page.file}.md`;
