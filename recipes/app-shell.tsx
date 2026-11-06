"use client";

import { FileText, FolderKanban, Inbox, Plus, Settings, Users } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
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
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

/* ---------- The shell: in a real app, the root layout, with current from usePathname() ---------- */

const places = [
  { href: "/inbox", label: "Inbox", icon: <Inbox />, badge: 3 },
  { href: "/projects", label: "Projects", icon: <FolderKanban /> },
  { href: "/documents", label: "Documents", icon: <FileText /> },
];

function AppShell({ current, children }: { current: string; children: ReactNode }) {
  return (
    <SidebarProvider link={Link}>
      <Sidebar label="Main">
        <SidebarHeader>
          <span className="text-heading-sm text-fg-default">Fieldwork</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Work</SidebarGroupLabel>
            <SidebarMenu>
              {places.map((p) => (
                <SidebarMenuItem key={p.href}>
                  <SidebarMenuButton href={p.href} icon={p.icon} badge={p.badge} isActive={current.startsWith(p.href)}>
                    {p.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Team</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/people" icon={<Users />} isActive={current.startsWith("/people")}>
                  People
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/settings" icon={<Settings />} isActive={current.startsWith("/settings")}>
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

/* ---------- A page inside it ---------- */

const areas = [
  { href: "/projects/atlas/tasks", title: "Tasks", line: "24 open, 6 due this week." },
  { href: "/projects/atlas/files", title: "Files", line: "Briefs, drawings and exports." },
  { href: "/projects/atlas/people", title: "People", line: "Five people, two of them guests." },
];

export function AppShellPage() {
  return (
    <AppShell current="/projects/atlas">
      <div className="mx-auto flex w-full max-w-page flex-col gap-section px-gutter pb-section">
        <header className="flex flex-wrap items-end justify-between gap-group">
          <div className="flex flex-col gap-related">
            <Breadcrumb items={[{ label: "Projects", href: "/projects" }, { label: "Atlas" }]} />
            <h1 className="text-title-sm text-fg-default">Atlas</h1>
          </div>
          <div className="flex items-center gap-related">
            <Button href="/projects/atlas/settings">Settings</Button>
            <Button href="/projects/atlas/tasks/new" variant="primary" icon={<Plus />}>
              New task
            </Button>
          </div>
        </header>
        <div className="@container">
          <div className="grid gap-group @md:grid-cols-3">
            {areas.map((a) => (
              <Card key={a.href} href={a.href}>
                <CardTitle as="h2">{a.title}</CardTitle>
                <CardDescription>{a.line}</CardDescription>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
