# Breadcrumb

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

Where this page sits, and the way back up: the trail above a page's title.

## Rules

- The last item is the current page; don't give it an href.
- Keep it off surface 4 (menus, popovers).

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `readonly BreadcrumbItem[]` | required | From the top level down to the current page, which comes last. |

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

- Showing steps in a process: a stepper (planned).
- The app's main navigation: the sidebar navigation (planned).

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

The full reference for the system is its llms.txt.

## Install

```bash
npx morph-ds add breadcrumb
```

It brings the theme and `lib/cn.ts`, `components/ui/icon.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `lucide-react@1.50.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/breadcrumb.tsx` and those files, and the theme's tokens into `app/globals.css`.
