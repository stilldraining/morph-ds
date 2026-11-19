import type { ComponentDocs } from "@/lib/docs";

export const breadcrumbDocs: ComponentDocs = {
  name: "Breadcrumb",
  summary: "Where this page sits, and the way back up: the trail above a page's title.",
  aliases: ["breadcrumbs", "trail", "path", "crumbs"],
  jobs: ["show where a page sits in the app", "go back up to a parent page"],
  changes: [{ version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." }],
  use: [
    "Above a page's title when the page sits inside a hierarchy: components, settings sections, folders.",
    "Pass the trail as items, top level first; the last item is the current page.",
  ],
  instead: [
    { when: "Showing steps in a process", use: "Stepper" },
    { when: "The app's main navigation", use: "Sidebar" },
  ],
  motion: {
    feeling: "Quiet. Links brighten under the pointer; nothing moves.",
    moves: [{ part: "link text", trigger: "hover", change: "tertiary to default", role: "state" }],
    reduced: "The same: only colour changes.",
    donts: ["Don't animate the trail when the page changes: it's read, not watched."],
  },
  keyboard: [
    { keys: ["Tab"], does: "Moves through the links, with the focus ring." },
    { keys: ["Enter"], does: "Follows a link." },
  ],
  accessibility: [
    'A navigation landmark labelled "Breadcrumb", with the trail as an ordered list.',
    "Separators are hidden from screen readers; the current page is plain text marked as the current page.",
    "Tertiary text is at least 4.7:1 on surfaces 0 to 3 but 4.3:1 on surface 4, so a breadcrumb doesn't go in menus or popovers.",
    "Links carry the touch-sized tap area.",
  ],
  rules: [
    { rule: "The last item is the current page; don't give it an href." },
    { rule: "Keep it off surface 4 (menus, popovers)." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  related: [
    { name: "Sidebar", when: "Moving around the whole app" },
    { name: "Menu", when: "Will hold the folded middle of a long trail" },
  ],
  morph: ["Separator: slash, chevron or dot", "The current page's brightness"],
  preview: {
    controls: [
      {
        key: "state",
        name: "State",
        options: [
          { value: "rest", label: "Rest", explain: "Its links are live: point at one, or tab to it. The current page is plain text." },
          { value: "hover", label: "Hover", explain: "The parent's link brightens to default text. Nothing moves." },
          { value: "focus", label: "Focus", explain: "A 2px ring, shown when the link is reached from the keyboard." },
        ],
      },
    ],
    start: { state: "rest" },
    tools: {
      slow: "Quarter speed. Point at a link: its text brightens in 150ms, and nothing moves.",
      reduced: "For people who ask for less movement. Nothing changes: a breadcrumb only changes colour.",
      taps: "Every link's tap area is at least 44px tall, even though the text is small.",
      narrow: "A 320px container: the trail becomes one link back to the parent. The breadcrumb measures its own container, so the code doesn't change.",
    },
  },
  usage:
    'import { Breadcrumb } from "@/components/ui/breadcrumb"\n\n<Breadcrumb\n  items={[\n    { label: "Library", href: "/library" },\n    { label: "Albums", href: "/library/albums" },\n    { label: "Blue Train" },\n  ]}\n/>',
  notLike: [
    "It's one component fed an items list: <Breadcrumb items={[...]} />. There's no BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator or BreadcrumbEllipsis, and no asChild.",
    "Each item is { label, href? }, top level first. The last item is the current page: give it no href, and don't mark it yourself; it's plain text with aria-current=\"page\".",
    'The nav landmark, its "Breadcrumb" label, the ordered list and the separators come with it. Don\'t wrap it in a <nav> or write separators or a ChevronRight.',
    "Its links are plain <a> elements; there's no link component prop and no render function per item.",
    "It sets its own type (text-body-sm) and colours. Don't pass text sizes or colours; className is for placement, such as space below it.",
    "In a narrow container it shows one link back to the parent instead of the trail: don't build a mobile version.",
  ],
  examples: [
    {
      title: "A page header: the trail, then the page's title",
      code: `import { Breadcrumb } from "@/components/ui/breadcrumb";

export function InvoiceHeader({ number }: { number: string }) {
  return (
    <header className="flex flex-col gap-related">
      <Breadcrumb
        items={[
          { label: "Billing", href: "/billing" },
          { label: "Invoices", href: "/billing/invoices" },
          { label: number },
        ]}
      />
      <h1 className="text-title-sm text-fg-default">{number}</h1>
    </header>
  );
}`,
    },
    {
      title: "A trail built from the path, with names looked up",
      code: `import { Breadcrumb } from "@/components/ui/breadcrumb";

/** /docs/guides/deploying, with names for each part: the last one is the current page. */
export function DocsTrail({ path, names }: { path: string; names: Record<string, string> }) {
  const parts = path.split("/").filter(Boolean);
  const items = parts.map((part, i) => {
    const label = names[part] ?? part;
    return i === parts.length - 1 ? { label } : { label, href: "/" + parts.slice(0, i + 1).join("/") };
  });
  return <Breadcrumb items={items} className="mb-4" />;
}`,
    },
  ],
};
