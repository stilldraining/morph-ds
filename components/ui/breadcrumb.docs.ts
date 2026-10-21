import type { ComponentDocs } from "@/lib/docs";

export const breadcrumbDocs: ComponentDocs = {
  name: "Breadcrumb",
  summary: "Where this page sits, and the way back up: the trail above a page's title.",
  use: [
    "Above a page's title when the page sits inside a hierarchy: components, settings sections, folders.",
    "Pass the trail as items, top level first; the last item is the current page.",
  ],
  instead: [
    { when: "Showing steps in a process", use: "a stepper (planned)" },
    { when: "The app's main navigation", use: "the sidebar navigation (planned)" },
  ],
  motion: {
    feeling: "Quiet. Links brighten under the pointer; nothing moves.",
    moves: [{ part: "link text", trigger: "hover", change: "tertiary to default", role: "state" }],
    reduced: "The same: only colour changes.",
    donts: ["Don't animate the trail when the page changes: it's read, not watched."],
  },
  keyboard: [{ keys: ["Tab"], does: "Moves through the links, with the focus ring." }, { keys: ["Enter"], does: "Follows a link." }],
  accessibility: [
    'A navigation landmark labelled "Breadcrumb", with the trail as an ordered list.',
    "Separators are hidden from screen readers; the current page is plain text marked as the current page.",
    "Tertiary text is at least 4.7:1 on surfaces 0 to 3 but 4.3:1 on surface 4, so a breadcrumb doesn't go in menus or popovers.",
    "Links carry the touch-sized tap area.",
  ],
  rules: [
    { rule: "The last item is the current page; don't give it an href." },
    { rule: "Keep it off surface 4 (menus, popovers)." },
  ],
  related: [
    { name: "Sidebar navigation", when: "Moving around the whole app" },
    { name: "Menu", when: "Will hold the folded middle of a long trail" },
  ],
  morph: ["Separator: slash, chevron or dot", "The current page's brightness"],
};
