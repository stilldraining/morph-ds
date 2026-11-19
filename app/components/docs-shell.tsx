"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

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

import { components, foundations, pages, sectionsOf } from "./pages";

/**
 * The component pages' frame: the sidebar on the canvas, the page on a raised panel beside
 * it (the round 5 shell). It lives in the layout, so it stays put between pages and the
 * current page's fill can travel. The sidebar has no icons, so collapsing hides it.
 */
export function DocsShell({ children }: { children: React.ReactNode }) {
  // The page below this layout, from Next's route state rather than the browser's address,
  // so a saved copy of the page (npm run site:snapshot) agrees with its server render.
  const current = useSelectedLayoutSegment();
  return (
    <SidebarProvider link={Link}>
      <Sidebar collapsible="offcanvas" label="Library">
        {/* No header: the sidebar starts with its first title level with the page's breadcrumb. */}
        <SidebarContent className="pt-8">
          <SidebarGroup>
            <SidebarGroupLabel>Foundations</SidebarGroupLabel>
            <SidebarMenu>
              {foundations.map((f) => (
                <SidebarMenuItem key={f.library}>
                  <SidebarMenuButton href={`/library.html#${f.library}`}>{f.name}</SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Components</SidebarGroupLabel>
            <SidebarMenu>
              {components.map((c) => {
                const here = current === c.slug;
                return (
                  <SidebarMenuItem key={c.slug}>
                    <SidebarMenuButton href={pages[c.slug] ? `/components/${c.slug}` : `/library.html#${c.library}`} isActive={here}>
                      {c.name}
                    </SidebarMenuButton>
                    {here && pages[c.slug] && <SidebarSections sections={sectionsOf(pages[c.slug])} />}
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
