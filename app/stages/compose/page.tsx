"use client";

import { Archive, BookOpen, Copy, Pencil, Settings, Share, Trash2 } from "lucide-react";

import { toHtml } from "@/app/(docs)/components/previews/highlight";
import { Button } from "@/components/ui/button";
import { CodeBlockFrame } from "@/components/ui/code-block-frame";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSections,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { toast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";
// The audit's frozen clock, as each stage has it.
import "@/app/(docs)/components/[name]/slow-motion";

/*
 * Components where they meet, for the motion audit (tests/motion/audit.mjs --url …/stages/compose):
 * motion bugs live at the seams, which one component on its own stage never shows. Each is marked
 * up as a stage is (a heading, #preview, [data-stage-component]), so the audit finds it the same way.
 */
function Composition({ slug, title, children }: { slug: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`stage-${slug}`} className="flex min-w-0 flex-col">
      <h2 id={`stage-${slug}`} className="text-label-md text-fg-default">
        {title}
      </h2>
      <div id="preview" className="mt-group grid h-96 items-center rounded-panel border border-line-subtle px-4">
        <div data-stage-component="" className="flex flex-col items-center">
          {children}
        </div>
      </div>
    </section>
  );
}

const menu = (
  <>
    <DropdownMenuItem icon={<Pencil />}>Rename</DropdownMenuItem>
    <DropdownMenuItem icon={<Copy />}>Duplicate</DropdownMenuItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger icon={<Share />}>Share</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem>Copy link</DropdownMenuItem>
        <DropdownMenuItem>Invite people</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuItem icon={<Trash2 />} variant="danger">
      Delete
    </DropdownMenuItem>
  </>
);

/** A page long enough to scroll through its sections, for the sidebar's list of them. */
const sections = [
  { id: "compose-section-overview", label: "Overview" },
  { id: "compose-section-usage", label: "Usage" },
  { id: "compose-section-motion", label: "Motion" },
  { id: "compose-section-access", label: "Accessibility" },
];

/** Code long enough to fold, for the code block attached under a preview. */
const longCode = Array.from({ length: 14 }, (_, i) => `const step${i + 1} = ${i + 1};`);
const longHtml = toHtml(longCode.map((line) => [[line, "plain"]]));

export default function ComposePage() {
  return (
    <main className="min-h-dvh bg-surface-1 px-gutter pt-12 pb-24 md:px-16">
      <h1 className="text-title-md text-fg-default">Compositions</h1>
      <div className="mt-section grid grid-cols-1 gap-x-group gap-y-section xl:grid-cols-2">
        <Composition slug="compose-sidebar-sections" title="A sidebar listing the page's sections">
          <div className="h-88 w-full max-w-2xl overflow-hidden rounded-panel border border-line-subtle [&>div]:h-full">
            <SidebarProvider>
              <Sidebar collapsible="icon" label="Docs">
                <SidebarContent className="pt-4">
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton icon={<BookOpen />} isActive>
                        Guide
                      </SidebarMenuButton>
                      <SidebarSections sections={sections} />
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton icon={<Settings />}>Settings</SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarContent>
              </Sidebar>
              <SidebarInset>
                <header className="flex h-header shrink-0 items-center gap-related px-3">
                  <SidebarTrigger />
                </header>
                <div className="flex flex-col gap-section px-6 pb-24">
                  {sections.map((s) => (
                    <section key={s.id} id={s.id} className="flex h-64 flex-col gap-related">
                      <h3 className="text-heading-sm text-fg-default">{s.label}</h3>
                      <p className="text-body-md text-fg-secondary">A part of the page, tall enough that scrolling passes it.</p>
                    </section>
                  ))}
                </div>
              </SidebarInset>
            </SidebarProvider>
          </div>
        </Composition>

        <Composition slug="compose-attached-code" title="Code attached under a preview">
          <div className="w-full max-w-form overflow-hidden rounded-card border border-line-subtle">
            <div className="grid h-24 place-items-center text-body-sm text-fg-secondary">Preview</div>
            <CodeBlockFrame attached title="example.ts" html={longHtml} text={longCode.join("\n")} />
          </div>
        </Composition>

        <Composition slug="compose-tooltips" title="Tooltips side by side">
          <div className="flex gap-1">
            {[
              { label: "Copy", icon: <Copy /> },
              { label: "Rename", icon: <Pencil /> },
              { label: "Archive", icon: <Archive /> },
            ].map((b) => (
              <Tooltip key={b.label} content={b.label}>
                <Button variant="ghost" icon={b.icon} label={b.label} />
              </Tooltip>
            ))}
          </div>
        </Composition>

        <Composition slug="compose-submenu" title="A menu with a submenu">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button>Project</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>{menu}</DropdownMenuContent>
          </DropdownMenu>
        </Composition>

        <Composition slug="compose-menu-in-sheet" title="A menu inside a sheet">
          <Sheet>
            <SheetTrigger>
              <Button>Open sheet</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Project</SheetTitle>
                <SheetDescription>Settings for this project.</SheetDescription>
              </SheetHeader>
              <div className="px-6">
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button variant="secondary">Actions</Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>{menu}</DropdownMenuContent>
                </DropdownMenu>
              </div>
            </SheetContent>
          </Sheet>
        </Composition>

        <Composition slug="compose-toast-over-sheet" title="A toast over a sheet">
          <Sheet>
            <SheetTrigger>
              <Button>Open sheet</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Project</SheetTitle>
                <SheetDescription>Saving shows a toast above the sheet.</SheetDescription>
              </SheetHeader>
              <SheetFooter>
                <Button onClick={() => toast("Project saved")}>Save</Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </Composition>
      </div>
    </main>
  );
}
