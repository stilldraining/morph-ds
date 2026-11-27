import type { ComponentDocs } from "@/lib/docs";

export const sidebarDocs: ComponentDocs = {
  name: "Sidebar",
  summary: "The app's main navigation: its places in groups, the current one marked, folding to a rail of icons.",
  aliases: ["navigation", "nav", "side nav", "navigation rail", "app navigation", "left nav"],
  jobs: ["move between the app's main places", "show where you are in the app"],
  changes: [
    {
      version: "0.1.1",
      date: "2026-11-20",
      note: "No one-frame flash of the new width when it collapses or expands; a change of collapsible moves the items instead of rebuilding them; a shell inside another answers Ctrl B only while focus is in it and leaves the app's cookie alone.",
    },
    { version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." },
  ],
  use: [
    "An app's main navigation: its places, in groups, with up to one level of pages under a place.",
    "Parts follow shadcn's names: SidebarProvider around the app, Sidebar, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton, SidebarFooter, SidebarInset for the content and SidebarTrigger in its header.",
    "SidebarMenuButton takes href, icon (an icon element, <Inbox />), isActive, badge and tooltip. Pass the app's link component once, <SidebarProvider link={Link}>, so pages change without a reload and the marker can travel.",
    'Sidebar takes collapsible: "icon" (the 64px rail; every top-level item needs an icon), "offcanvas" (hides; for a sidebar without icons) or "none".',
    "For long pages, <SidebarSections sections={[{ id, label }]} /> under the current page lists its sections and follows the one in view.",
    "Pass the sidebar_state cookie's value as defaultOpen, so a remembered rail renders as a rail at once.",
  ],
  instead: [
    { when: "Actions", use: "Menu" },
    { when: "Switching views within a page", use: "Segmented control (later Tabs)" },
    { when: "A trail back up the hierarchy", use: "Breadcrumb" },
    { when: "Phones with up to five places", use: "Bottom tab bar" },
  ],
  motion: {
    feeling: "Used all day, so it moves little and never makes you wait; the current page's fill travels so you see where you went.",
    moves: [
      { part: "the current page's fill", trigger: "choosing a page", change: "travels from the page you left to the one you chose", role: "layout" },
      {
        part: "sidebar",
        trigger: "collapsing and expanding (the trigger, Ctrl B)",
        change: "narrows to the rail and back; icons stay where they are",
        role: "layout",
      },
      {
        part: "a hidden sidebar's content",
        trigger: "hiding and showing (collapsible offcanvas)",
        change: "moves out whole: keeps its layout, slides out with the edge and fades, then back",
        role: "layout",
      },
      { part: "labels, group labels, counts", trigger: "collapsing and expanding", change: "fade out and back in", role: "fade" },
      {
        part: "a place's pages",
        trigger: "its chevron, or one of them becoming current",
        change: "fold open and shut; the chevron swaps by crossfade",
        role: "layout",
      },
      {
        part: "the page's sections",
        trigger: "arriving on the page; scrolling it",
        change: "open beneath it; a line beside them follows the section in view",
        role: "layout",
      },
      { part: "rail tooltips", trigger: "hover or focus in the rail", change: "the Tooltip's own entrance and timing", role: "Tooltip's" },
      { part: "on phones", trigger: "the trigger; choosing a page", change: "opens as a bottom sheet; closes at once on choosing", role: "Sheet's" },
      { part: "links and close buttons", trigger: "hover", change: "their text and fill brighten", role: "state" },
    ],
    reduced: "The fill, the width and the folds jump; the fades stay.",
    donts: [
      "Don't animate hover: colour only, through transition-state.",
      "Don't rotate the chevron: icons crossfade.",
      "Don't float it or give it its own surface: those are morph treatments; the base sits on the canvas.",
    ],
  },
  keyboard: [
    { keys: ["Tab"], does: "Moves through the places, their chevrons and the sections." },
    { keys: ["Enter"], does: "Goes to the place; on a chevron, opens or shuts its pages." },
    {
      keys: ["mod", "B"],
      does: "Collapses or expands it (opens it on phones); ignored while typing in a field. A shell inside another (a preview of an app) answers only while focus is inside it.",
    },
    { keys: ["Esc"], does: "On phones, closes the sheet." },
  ],
  accessibility: [
    'A <nav> landmark, named by label ("Main" by default). Groups are named by their label.',
    'The current page\'s link has aria-current="page"; the section in view aria-current="location".',
    "Chevrons are buttons that say whether a place's pages are open (aria-expanded) and which list they control.",
    "In the rail each item is named by its label (aria-label) and shows it in a tooltip, which isn't read out twice.",
    "Collapsing keeps every item mounted, so focus stays where it was.",
    "On phones the sheet's title names it, and the current page takes focus when it opens.",
  ],
  rules: [
    { rule: "Every top-level item in an icon sidebar has an icon: the rail shows nothing else." },
    { rule: "One level of pages under a place, no deeper." },
    { rule: "Mark exactly one page isActive: the one being shown." },
    { rule: "Pass the app's link component to SidebarProvider; plain links reload the page, and the marker can't travel." },
    {
      rule: "className is for placement only, with one exception: SidebarContent takes top padding, to line its first title up with the page's own header. Never colour, edges, corners or type.",
      checkedBy: 22,
    },
  ],
  preview: {
    controls: [
      {
        key: "state",
        name: "State",
        options: [
          { value: "expanded", label: "Open", explain: "Open, as an app starts. The button beside the title closes it; so does Ctrl B." },
          {
            value: "collapsed",
            label: "Closed",
            explain: "Closed. defaultOpen={false} starts it here; the button beside the title opens it again.",
          },
        ],
      },
      {
        key: "persist",
        name: "When open",
        options: [
          {
            value: "collapsible",
            label: "Not persistent",
            explain: "The button beside the title closes it: the usual app sidebar.",
          },
          {
            value: "persistent",
            label: "Persistent",
            explain: 'collapsible="none". Always open, so there\'s no button to close it. Choosing Closed turns it off.',
          },
        ],
      },
      {
        key: "fold",
        name: "When closed",
        options: [
          {
            value: "hidden",
            label: "Hidden",
            explain: 'collapsible="offcanvas". Closed, it slides out whole, leaving an 8px edge, as this page\'s own sidebar does.',
          },
          {
            value: "icons",
            label: "Show icons",
            explain: 'collapsible="icon", the default. Closed, it leaves a 64px rail of icons, each named in a tooltip.',
          },
        ],
      },
    ],
    start: { state: "expanded", persist: "collapsible", fold: "hidden" },
    phone: "It's a bottom sheet, whatever is chosen: the trigger opens it, and choosing a place closes it.",
    tools: {
      slow: "Quarter speed. Collapsing: the width springs and labels fade. Choosing a place: the fill travels; Projects opens its pages.",
      reduced: "For people who ask for less movement: the width, the fill and the folds jump; the fades stay.",
      taps: "On touch, each place is 44px tall.",
    },
  },
  related: [
    { name: "Sheet", when: "What it opens as on phones" },
    { name: "Tooltip", when: "Names icons in the rail" },
    { name: "Breadcrumb", when: "The trail back up from a page" },
    { name: "Menu", when: "Actions rather than places" },
  ],
  morph: ["On the canvas or on its own surface", "The current page's look (fill, edge, tint)", "Flush or floating", "Row height"],
  usage:
    'import Link from "next/link"\nimport { Inbox } from "lucide-react"\nimport { Sidebar, SidebarContent, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"\n\n<SidebarProvider link={Link}>\n  <Sidebar>\n    <SidebarContent>\n      <SidebarMenu>\n        <SidebarMenuItem>\n          <SidebarMenuButton href="/inbox" icon={<Inbox />} isActive>Inbox</SidebarMenuButton>\n        </SidebarMenuItem>\n      </SidebarMenu>\n    </SidebarContent>\n  </Sidebar>\n  <SidebarInset>{children}</SidebarInset>\n</SidebarProvider>',
  notLike: [
    "shadcn's part names, but no asChild: SidebarMenuButton takes href (else it's a button with onClick), and the app's link component is passed once, <SidebarProvider link={Link}>. Without it, links are plain <a> and reload the page.",
    'An icon is the icon prop, an element (icon={<Inbox />}), not a child. With collapsible="icon" (the default), every top-level item needs one for the rail.',
    "A count is badge, the rail's tooltip is tooltip (the label when it's text), the current page is isActive. There's no SidebarMenuBadge, SidebarMenuAction, SidebarRail, SidebarSeparator or SidebarMenuSkeleton.",
    "Collapsing is built in: SidebarTrigger, Ctrl B (⌘ B on a Mac), the remembered sidebar_state cookie, the rail on tablets and a bottom sheet on phones. Pass the cookie's value as defaultOpen; don't build a mobile menu.",
    "The page's content goes in SidebarInset, which scrolls on its own raised panel. Don't wrap the app in your own flex layout around them.",
    "Sub-pages are SidebarMenuSub with SidebarMenuSubItem and SidebarMenuSubButton (href, isActive), inside the place's SidebarMenuItem; they open by themselves while one is current. No Collapsible.",
  ],
  examples: [
    {
      title: "An app's layout: groups, a place with pages, the remembered state",
      code: `import Link from "next/link";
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
}`,
    },
    {
      title: "The current path from the router, in a client component",
      code: `"use client";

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
}`,
    },
  ],
};
