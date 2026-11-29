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

import { components, pages, sectionsOf } from "./components/pages";
import type { DocsNavItem } from "./docs/pages";

/**
 * The docs' frame: the sidebar on the canvas, the page on a raised panel beside it (the
 * round 5 shell). It lives in the layout over both the Docs pages and the component pages, so
 * it stays put between any two of them and the current page's fill can travel. The sidebar
 * has no icons, so collapsing hides it. The current page lists its sections under it.
 */
export function DocsShell({ docs, children }: { docs: DocsNavItem[]; children: React.ReactNode }) {
  // The page below this layout, from Next's route state rather than the browser's address,
  // so a saved copy of the page (npm run site:snapshot) agrees with its server render.
  const here = `/${useSelectedLayoutSegments()
    .filter((s) => !s.startsWith("("))
    .join("/")}`;
  return (
    <SidebarProvider link={Link}>
      <Sidebar collapsible="offcanvas" label="Docs">
        {/* No header: the sidebar starts with its first title level with the page's breadcrumb. */}
        <SidebarContent className="pt-8">
          <SidebarGroup>
            <SidebarGroupLabel>Docs</SidebarGroupLabel>
            <SidebarMenu>
              {docs.map((d) => (
                <SidebarMenuItem key={d.href}>
                  <SidebarMenuButton href={d.href} isActive={here === d.href}>
                    {d.title}
                  </SidebarMenuButton>
                  {here === d.href && <SidebarSections sections={d.sections} />}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Components</SidebarGroupLabel>
            <SidebarMenu>
              {components.map((c) => {
                const current = here === `/components/${c.slug}`;
                return (
                  <SidebarMenuItem key={c.slug}>
                    <SidebarMenuButton href={`/components/${c.slug}`} isActive={current}>
                      {c.name}
                    </SidebarMenuButton>
                    {current && pages[c.slug] && <SidebarSections sections={sectionsOf(pages[c.slug])} />}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
