# Breadcrumb

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

Where this page sits, and the way back up: the trail above a page's title.

Also called: breadcrumbs, trail, path, crumbs. Use it to: show where a page sits in the app; go back up to a parent page.

Version 0.1.0, stamp `1efdb2ad`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- It's one component fed an items list: <Breadcrumb items={[...]} />. There's no BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator or BreadcrumbEllipsis, and no asChild.
- Each item is { label, href? }, top level first. The last item is the current page: give it no href, and don't mark it yourself; it's plain text with aria-current="page".
- The nav landmark, its "Breadcrumb" label, the ordered list and the separators come with it. Don't wrap it in a <nav> or write separators or a ChevronRight.
- Its links are plain <a> elements; there's no link component prop and no render function per item.
- It sets its own type (text-body-sm) and colours. Don't pass text sizes or colours; className is for placement, such as space below it.
- In a narrow container it shows one link back to the parent instead of the trail: don't build a mobile version.

## Rules

- The last item is the current page; don't give it an href.
- Keep it off surface 4 (menus, popovers).
- className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type. The rule check enforces it (rule 22).

## Use

```tsx
import { Breadcrumb } from "@/components/ui/breadcrumb"

<Breadcrumb
  items={[
    { label: "Library", href: "/library" },
    { label: "Albums", href: "/library/albums" },
    { label: "Blue Train" },
  ]}
/>
```

## Examples

### A page header: the trail, then the page's title

```tsx
import { Breadcrumb } from "@/components/ui/breadcrumb";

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
}
```

### A trail built from the path, with names looked up

```tsx
import { Breadcrumb } from "@/components/ui/breadcrumb";

/** /docs/guides/deploying, with names for each part: the last one is the current page. */
export function DocsTrail({ path, names }: { path: string; names: Record<string, string> }) {
  const parts = path.split("/").filter(Boolean);
  const items = parts.map((part, i) => {
    const label = names[part] ?? part;
    return i === parts.length - 1 ? { label } : { label, href: "/" + parts.slice(0, i + 1).join("/") };
  });
  return <Breadcrumb items={items} className="mb-4" />;
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | required | From the top level down to the current page, which comes last. |

## Built in; don't rebuild

- A navigation landmark labelled "Breadcrumb", with the trail as an ordered list.
- Separators are hidden from screen readers; the current page is plain text marked as the current page.
- Tertiary text is at least 4.7:1 on surfaces 0 to 3 but 4.3:1 on surface 4, so a breadcrumb doesn't go in menus or popovers.
- Links carry the touch-sized tap area.
- Keys: Tab: moves through the links, with the focus ring; Enter: follows a link.
- Motion: tertiary to default (hover). With reduced motion: the same: only colour changes. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Sidebar (`@/components/ui/sidebar`, guide `sidebar.md`): moving around the whole app.
- Menu (`@/components/ui/dropdown-menu`, guide `dropdown-menu.md`): will hold the folded middle of a long trail.

Use something else:

- Showing steps in a process: Stepper, which is planned; until then, a line such as "Step 2 of 4" in text-body-sm secondary text above the title.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add breadcrumb
```

It brings the theme and `lib/cn.ts`, `components/ui/icon.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `lucide-react@1.50.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/breadcrumb.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-06): First version, before the first release.
