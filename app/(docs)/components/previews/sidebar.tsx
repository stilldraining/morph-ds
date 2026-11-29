"use client";

import * as React from "react";
import { Box, Calendar, FolderKanban, Inbox, Settings } from "lucide-react";

import { Icon } from "@/components/ui/icon";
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

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The Sidebar can't work alone: it is the app's shell. So the stage holds one fixed host, a small
 * app window, with the real provider, sidebar and inset inside, and everything in it is live. The
 * dock is Open or Closed, then one switch for the setting that matters in that state (the dock's
 * follow control): Open, Persistent; Closed, Show icons (off, it hides). The page opens Open. The
 * window's own trigger (or Ctrl B while focus is in it) changes the state too, and the dock
 * follows it. Choosing a place moves the current page's fill; Projects opens its pages. Which screen
 * it's on (laptop, tablet, phone) it reads from the window, not its space, so the stage can't fake
 * it: on a tablet it starts in the rail, and on a phone the trigger opens the real bottom sheet.
 */
type Collapse = "icon" | "offcanvas" | "none";
const kind = (s: PreviewState): Collapse => (s.state !== "collapsed" && s.persist === "persistent" ? "none" : s.fold === "icons" ? "icon" : "offcanvas");

const projects = [
  { id: "website", label: "Website" },
  { id: "mobile", label: "Mobile app" },
];
const titles: Record<string, string> = { inbox: "Inbox", calendar: "Calendar", website: "Website", mobile: "Mobile app", settings: "Settings" };

type ShellProps = { collapse: Collapse; open: boolean; setOpen: (open: boolean) => void; current: string; setCurrent: (place: string) => void };

function Shell({ collapse, open, setOpen, current, setCurrent }: ShellProps) {
  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      <Sidebar collapsible={collapse} label="Acme">
        <SidebarHeader>
          <Icon icon={Box} className="text-fg-brand" />
          <span className="text-heading-sm text-fg-default">Acme</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Work</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<Inbox />} badge={3} isActive={current === "inbox"} onClick={() => setCurrent("inbox")}>
                  Inbox
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                {/* Choosing Projects goes to its first page, which opens its pages under it. */}
                <SidebarMenuButton icon={<FolderKanban />} onClick={() => setCurrent("website")}>
                  Projects
                </SidebarMenuButton>
                <SidebarMenuSub>
                  {projects.map((p) => (
                    <SidebarMenuSubItem key={p.id}>
                      <SidebarMenuSubButton isActive={current === p.id} onClick={() => setCurrent(p.id)}>
                        {p.label}
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<Calendar />} isActive={current === "calendar"} onClick={() => setCurrent("calendar")}>
                  Calendar
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<Settings />} isActive={current === "settings"} onClick={() => setCurrent("settings")}>
                Settings
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-header shrink-0 items-center gap-related px-3">
          {collapse !== "none" && <SidebarTrigger />}
          <h2 className="text-heading-sm text-fg-default">{titles[current]}</h2>
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}

/*
 * The window: the provider fills the screen in an app, so here it fills the window instead. The
 * state is the stage's, so the trigger tells the stage and the dock follows. A change of kind is
 * the same shell moving from one to the other (the rail to the 8px edge, say), so it animates rather
 * than cuts. The place chosen is the window's, so it stays; Reset rebuilds the window.
 */
function Window({ collapse, open, choose }: { collapse: Collapse; open: boolean; choose: (key: string, value: string) => void }) {
  const [current, setCurrent] = React.useState("inbox");
  const setOpen = (next: boolean) => choose("state", next ? "expanded" : "collapsed");
  return (
    <div className="h-88 w-full max-w-2xl overflow-hidden rounded-panel border border-line-subtle [&>div]:h-full">
      <Shell collapse={collapse} open={open} setOpen={setOpen} current={current} setCurrent={setCurrent} />
    </div>
  );
}

function render(s: PreviewState, choose: (key: string, value: string) => void) {
  return <Window collapse={kind(s)} open={s.state !== "collapsed"} choose={choose} />;
}

/* ---------- The example code: the shell, set up the way the stage shows ---------- */

const tag = (indent: number, name: string, attrs: Token[] = [], end = ">"): Token[] => [
  [`${" ".repeat(indent)}<`, "plain"],
  [name, "constant"],
  ...attrs,
  [end, "plain"],
];
const close = (indent: number, name: string): Token[] => [
  [`${" ".repeat(indent)}</`, "plain"],
  [name, "constant"],
  [">", "plain"],
];
const attr = (key: string, value: string, kind: Token[1] = "string"): Token[] => [
  [" ", "plain"],
  [key, "function"],
  ["=", "keyword"],
  [value, kind],
];
const parts = [
  "SidebarProvider",
  "Sidebar",
  "SidebarHeader",
  "SidebarContent",
  "SidebarGroup",
  "SidebarGroupLabel",
  "SidebarMenu",
  "SidebarMenuItem",
  "SidebarMenuButton",
  "SidebarFooter",
  "SidebarInset",
  "SidebarTrigger",
];

function code(s: PreviewState): Token[][] {
  const collapse = kind(s);
  const shown = collapse === "none" ? parts.filter((p) => p !== "SidebarTrigger") : parts;
  return [
    [
      ["import", "keyword"],
      [" { Inbox, Calendar, Settings } ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"lucide-react"', "string"],
    ],
    [
      ["import", "keyword"],
      [" Link ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"next/link"', "string"],
    ],
    [
      ["import", "keyword"],
      [" {", "plain"],
    ],
    ...shown.map((part): Token[] => [[`  ${part},`, "plain"]]),
    [
      ["} ", "plain"],
      ["from", "keyword"],
      [" ", "plain"],
      ['"@/components/ui/sidebar"', "string"],
    ],
    [],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      ["AppShell", "function"],
      ["({ current, children }: { current: string; children: React.ReactNode }) {", "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    tag(4, "SidebarProvider", [...attr("link", "{Link}", "plain"), ...(s.state === "collapsed" ? attr("defaultOpen", "{false}", "plain") : [])]),
    tag(6, "Sidebar", [...(collapse === "icon" ? [] : attr("collapsible", `"${collapse}"`)), ...attr("label", '"Acme"')]),
    tag(8, "SidebarHeader"),
    [["          …", "plain"]],
    close(8, "SidebarHeader"),
    tag(8, "SidebarContent"),
    tag(10, "SidebarGroup"),
    [
      ["            <", "plain"],
      ["SidebarGroupLabel", "constant"],
      [">Work</", "plain"],
      ["SidebarGroupLabel", "constant"],
      [">", "plain"],
    ],
    tag(12, "SidebarMenu"),
    tag(14, "SidebarMenuItem"),
    tag(16, "SidebarMenuButton", [
      ...attr("href", '"/inbox"'),
      [" ", "plain"],
      ["icon", "function"],
      ["=", "keyword"],
      ["{<", "plain"],
      ["Inbox", "constant"],
      [" />}", "plain"],
      ...attr("badge", "{3}", "plain"),
      ...attr("isActive", '{current === "/inbox"}', "plain"),
    ]),
    [["                  Inbox", "plain"]],
    close(16, "SidebarMenuButton"),
    close(14, "SidebarMenuItem"),
    [["              …", "plain"]],
    close(12, "SidebarMenu"),
    close(10, "SidebarGroup"),
    close(8, "SidebarContent"),
    tag(8, "SidebarFooter"),
    [["          …", "plain"]],
    close(8, "SidebarFooter"),
    close(6, "Sidebar"),
    tag(6, "SidebarInset"),
    ...(collapse === "none" ? [] : [tag(8, "SidebarTrigger", [], " />")]),
    [["        {children}", "plain"]],
    close(6, "SidebarInset"),
    close(4, "SidebarProvider"),
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const sidebarPreview: ComponentPreview = {
  render,
  code,
  file: "app-shell.tsx",
  unavailable: () => undefined,
  // A persistent sidebar can't close: closing it makes it collapsible again.
  settle: (s) => (s.state === "collapsed" ? { ...s, persist: "collapsible" } : s),
  // A small app window: taller than the plain stage leaves between the corner and the dock.
  tall: "extra",
  // On phones it's a bottom sheet whatever is chosen, so the dock leaves them out there.
  dock: [
    {
      key: "state",
      kind: "follow",
      toggles: { expanded: { key: "persist", on: "persistent" }, collapsed: { key: "fold", on: "icons" } },
      onPhones: false,
    },
  ],
};
