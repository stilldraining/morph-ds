// Generated from components/ui/sidebar.docs.ts by npm run guides:build: example 1, "An app's layout: groups, a place with pages, the remembered state". Don't edit.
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
