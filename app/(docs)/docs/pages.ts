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

/**
 * What the sidebar needs of a page, made on the server for both its groups. `id` is the page's
 * address without its leading slash: the sidebar finds the current page by it, because the
 * snapshot (scripts/snapshot-site.mjs) rewrites every address in a saved page to the saved
 * file (/docs/cli to cli.html) and leaves the id alone.
 */
export type NavItem = { id: string; title: string; href: string; sections: { id: string; label: string }[] };

export const docsNav = (facts: DocFacts): NavItem[] =>
  docsPages(facts).map((p) => {
    const href = hrefOf(p);
    return { id: href.slice(1), title: p.title, href, sections: p.sections.map((s) => ({ id: s.id, label: s.title })) };
  });
