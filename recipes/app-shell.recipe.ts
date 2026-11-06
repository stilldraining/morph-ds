import type { RecipeDocs } from "@/lib/docs";

export const appShell: RecipeDocs = {
  name: "App shell",
  summary: "An app's frame: the Sidebar with its places, and a page inside it with its trail, title, actions and content.",
  aliases: ["layout", "dashboard layout", "app layout", "page shell", "app frame"],
  jobs: ["lay out an app with its main navigation", "head a page with its trail, title and actions"],
  exports: "AppShellPage",
  keep: [
    "The Sidebar holds the app's places, each with an icon for the rail; the page goes in SidebarInset, which scrolls by itself. Don't wrap them in a flex layout of your own.",
    "Pass the app's Link to SidebarProvider once; in a layout, mark the current place from usePathname().",
    "A page's header is its trail (Breadcrumb) above its title (text-title-sm, the page's h1), with its actions at the end: one primary, the rest secondary.",
    "Actions that go somewhere are links (href), even when they look like buttons.",
    "The page's width is max-w-page, its edges px-gutter, gap-section between its parts.",
  ],
};
