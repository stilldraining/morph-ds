"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSections,
} from "@/components/ui/sidebar";

import type { NavItem } from "./docs/pages";

/**
 * The docs' frame: the sidebar on the canvas, the page on a raised panel beside it (the
 * round 5 shell). It lives in the layout over both the Docs pages and the component pages, so
 * it stays put between any two of them and the current page's fill can travel. The sidebar
 * has no icons, so collapsing hides it. The current page lists its sections under it.
 */
export function DocsShell({ docs, components, children }: { docs: NavItem[]; components: NavItem[]; children: React.ReactNode }) {
  // The page below this layout, from Next's route state rather than the browser's address,
  // so a saved copy of the page (npm run site:snapshot) agrees with its server render.
  const here = useSelectedLayoutSegments()
    .filter((s) => !s.startsWith("("))
    .join("/");
  return (
    <SidebarProvider link={Link}>
      <Sidebar collapsible="offcanvas" label="Docs">
        {/* No header: the sidebar starts with its first title level with the page's breadcrumb. */}
        <SidebarContent className="pt-8">
          <NavGroup label="Docs" items={docs} here={here} />
          <NavGroup label="Components" items={components} here={here} />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}

/** One group of the sidebar: its pages, with the current one's sections listed under it. */
function NavGroup({ label, items, here }: { label: string; items: NavItem[]; here: string }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.id}>
            <SidebarMenuButton href={item.href} isActive={here === item.id}>
              {item.title}
            </SidebarMenuButton>
            {here === item.id && item.sections.length > 0 && <SidebarSections sections={item.sections} />}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
