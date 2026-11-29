import { hrefOf, type DocPage } from "./content";
import type { DocFacts } from "./facts";
import { cli } from "./pages/cli";
import { installation } from "./pages/installation";
import { rulesPage } from "./pages/rules";
import { introduction } from "./pages/introduction";
import { usingWithAi } from "./pages/using-with-ai";

/*
 * The Docs group's pages, in the sidebar's order. A page joins the list when it's built:
 * the sidebar shows only these, and the snapshot (scripts/snapshot-site.mjs) finds them
 * through the sidebar.
 */
export const docsPages = (facts: DocFacts): DocPage[] => [introduction(facts), installation(facts), usingWithAi(facts), cli(facts), rulesPage(facts)];

/** What the sidebar needs of a page: no facts, so it can travel to the client. */
export type DocsNavItem = { title: string; href: string; sections: { id: string; label: string }[] };

export const docsNav = (facts: DocFacts): DocsNavItem[] =>
  docsPages(facts).map((p) => ({ title: p.title, href: hrefOf(p), sections: p.sections.map((s) => ({ id: s.id, label: s.title })) }));
