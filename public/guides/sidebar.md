# Sidebar

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

The app's main navigation: its places in groups, the current one marked, folding to a rail of icons.

Also called: navigation, nav, side nav, navigation rail, app navigation, left nav. Use it to: move between the app's main places; show where you are in the app.

Version 0.1.1, stamp `b0b9bc3b`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- shadcn's part names, but no asChild: SidebarMenuButton takes href (else it's a button with onClick), and the app's link component is passed once, <SidebarProvider link={Link}>. Without it, links are plain <a> and reload the page.
- An icon is the icon prop, an element (icon={<Inbox />}), not a child. With collapsible="icon" (the default), every top-level item needs one for the rail.
- A count is badge, the rail's tooltip is tooltip (the label when it's text), the current page is isActive. There's no SidebarMenuBadge, SidebarMenuAction, SidebarRail, SidebarSeparator or SidebarMenuSkeleton.
- Collapsing is built in: SidebarTrigger, Ctrl B (⌘ B on a Mac), the remembered sidebar_state cookie, the rail on tablets and a bottom sheet on phones. Pass the cookie's value as defaultOpen; don't build a mobile menu.
- The page's content goes in SidebarInset, which scrolls on its own raised panel. Don't wrap the app in your own flex layout around them.
- Sub-pages are SidebarMenuSub with SidebarMenuSubItem and SidebarMenuSubButton (href, isActive), inside the place's SidebarMenuItem; they open by themselves while one is current. No Collapsible.

## Rules

- Every top-level item in an icon sidebar has an icon: the rail shows nothing else.
- One level of pages under a place, no deeper.
- Mark exactly one page isActive: the one being shown.
- Pass the app's link component to SidebarProvider; plain links reload the page, and the marker can't travel.
- className is for placement only, with one exception: SidebarContent takes top padding, to line its first title up with the page's own header. Never colour, edges, corners or type. The rule check enforces it (rule 22).

## Use

```tsx
import Link from "next/link"
import { Inbox } from "lucide-react"
import { Sidebar, SidebarContent, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"

<SidebarProvider link={Link}>
  <Sidebar>
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton href="/inbox" icon={<Inbox />} isActive>Inbox</SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
  </Sidebar>
  <SidebarInset>{children}</SidebarInset>
</SidebarProvider>
```

## Examples

### An app's layout: groups, a place with pages, the remembered state

```tsx
import Link from "next/link";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { BarChart3, FileText, Settings, Users } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export async function AppShell({ path, children }: { path: string; children: ReactNode }) {
  const open = (await cookies()).get("sidebar_state")?.value !== "false";
  return (
    <SidebarProvider link={Link} defaultOpen={open}>
      <Sidebar label="Main">
        <SidebarHeader>
          <span className="text-heading-sm text-fg-default">Ledger</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Books</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/reports" icon={<BarChart3 />} isActive={path === "/reports"}>
                  Reports
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/bills" icon={<FileText />} badge={4} isActive={path === "/bills"}>
                  Bills
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="/bills/due" isActive={path === "/bills/due"}>
                      Due
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="/bills/paid" isActive={path === "/bills/paid"}>
                      Paid
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Team</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/people" icon={<Users />} isActive={path === "/people"}>
                  People
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/settings" icon={<Settings />} isActive={path === "/settings"}>
                Settings
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-header items-center gap-related px-3">
          <SidebarTrigger />
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
```

### The current path from the router, in a client component

```tsx
"use client";

import { usePathname } from "next/navigation";
import { Home, Search } from "lucide-react";

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

const places = [
  { href: "/", label: "Home", icon: <Home /> },
  { href: "/search", label: "Search", icon: <Search /> },
];

export function MainPlaces() {
  const path = usePathname();
  return (
    <SidebarMenu>
      {places.map((p) => (
        <SidebarMenuItem key={p.href}>
          <SidebarMenuButton href={p.href} icon={p.icon} isActive={path === p.href}>
            {p.label}
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
```

## Props

### Sidebar

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `collapsible` | `"icon" \| "offcanvas" \| "none"` | `"icon"` | "icon" folds to the 64px rail (every top-level item needs an icon); "offcanvas" hides it; "none" never collapses. |
| `label` | `string` | `"Main"` | Names the navigation for screen readers. |

### SidebarProvider

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `true` | Expanded on laptops when nothing is remembered. Pass the sidebar_state cookie's value here to render the remembered width at once. |
| `open` | `boolean` |  | Controlled expanded state, on laptops. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with the new state when it's expanded or collapsed: the trigger, Ctrl B, or the rail. |
| `link` | `React.ElementType` | `"a"` | The app's link component, so pages change without a reload and the marker can travel: Next's Link. Plain <a> by default. |

### SidebarMenuItem

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Its pages start open. They also open by themselves while one of them is current. |

### SidebarMenuButton

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `href` | `string` |  | Where it goes. Without href it's a button (onClick). |
| `icon` | `IconElement` |  | A Lucide icon element, <Inbox />. Every top-level item needs one for the rail. Example: `<Download />`. |
| `isActive` | `boolean` | `false` | The current page: the marker sits on it and links say aria-current="page". |
| `badge` | `React.ReactNode` |  | A count at the end, in tertiary text. |
| `tooltip` | `string` |  | The name shown in the rail's tooltip; the label when it's text. |
| `onClick` | `(event: React.MouseEvent) => void` |  | Runs when it's pressed: for a button; with href, a link goes there too. |

### SidebarSections

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `sections` | `{ id: string; label: string }[]` | required | The page's sections, by the id of their element. |

## Built in; don't rebuild

- A <nav> landmark, named by label ("Main" by default). Groups are named by their label.
- The current page's link has aria-current="page"; the section in view aria-current="location".
- Chevrons are buttons that say whether a place's pages are open (aria-expanded) and which list they control.
- In the rail each item is named by its label (aria-label) and shows it in a tooltip, which isn't read out twice.
- Collapsing keeps every item mounted, so focus stays where it was.
- On phones the sheet's title names it, and the current page takes focus when it opens.
- Keys: Tab: moves through the places, their chevrons and the sections; Enter: goes to the place; on a chevron, opens or shuts its pages; mod + B: collapses or expands it (opens it on phones); ignored while typing in a field. A shell inside another (a preview of an app) answers only while focus is inside it; Esc: on phones, closes the sheet.
- Motion: travels from the page you left to the one you chose (choosing a page); narrows to the rail and back; icons stay where they are (collapsing and expanding (the trigger, Ctrl B)); moves out whole: keeps its layout, slides out with the edge and fades, then back (hiding and showing (collapsible offcanvas)); fade out and back in (collapsing and expanding); fold open and shut; the chevron swaps by crossfade (its chevron, or one of them becoming current); open beneath it; a line beside them follows the section in view (arriving on the page; scrolling it); the Tooltip's own entrance and timing (hover or focus in the rail); opens as a bottom sheet; closes at once on choosing (the trigger; choosing a page); their text and fill brighten (hover). With reduced motion: the fill, the width and the folds jump; the fades stay. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Sheet (`@/components/ui/sheet`, guide `sheet.md`): what it opens as on phones.
- Tooltip (`@/components/ui/tooltip`, guide `tooltip.md`): names icons in the rail.
- Breadcrumb (`@/components/ui/breadcrumb`, guide `breadcrumb.md`): the trail back up from a page.
- Menu (`@/components/ui/dropdown-menu`, guide `dropdown-menu.md`): actions rather than places.

Use something else:

- Switching views within a page: Segmented control (later Tabs).
- Phones with up to five places: Bottom tab bar, which is planned; until then, the Sidebar, which becomes a bottom sheet on phones.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add sidebar
```

It brings the theme and `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `components/ui/icon.tsx`, `components/ui/button.tsx`, `components/ui/sheet.tsx`, `lib/overlays.ts`, `components/ui/tooltip.tsx`, `lib/anchor.ts`, `components/ui/kbd.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `lucide-react@1.50.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, `@base-ui/react@1.9.0`, then copy `components/ui/sidebar.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.1 (2026-11-20): No one-frame flash of the new width when it collapses or expands; a change of collapsible moves the items instead of rebuilding them; a shell inside another answers Ctrl B only while focus is in it and leaves the app's cookie alone.
- 0.1.0 (2026-11-06): First version, before the first release.
