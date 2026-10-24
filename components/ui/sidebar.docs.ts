import type { ComponentDocs } from "@/lib/docs";

export const sidebarDocs: ComponentDocs = {
  name: "Sidebar",
  summary: "The app's main navigation: its places in groups, the current one marked, folding to a rail of icons.",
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
    { when: "Phones with up to five places", use: "a bottom tab bar (planned)" },
  ],
  motion: {
    feeling: "Used all day, so it moves little and never makes you wait; the current page's fill travels so you see where you went.",
    moves: [
      { part: "the current page's fill", trigger: "choosing a page", change: "travels from the page you left to the one you chose", role: "layout" },
      { part: "sidebar", trigger: "collapsing and expanding (the trigger, Ctrl B)", change: "narrows to the rail and back; icons stay where they are", role: "layout" },
      { part: "a hidden sidebar's content", trigger: "hiding and showing (collapsible offcanvas)", change: "moves out whole: keeps its layout, slides out with the edge and fades, then back", role: "layout" },
      { part: "labels, group labels, counts", trigger: "collapsing and expanding", change: "fade out and back in", role: "fade" },
      { part: "a place's pages", trigger: "its chevron, or one of them becoming current", change: "fold open and shut; the chevron swaps by crossfade", role: "layout" },
      { part: "the page's sections", trigger: "arriving on the page; scrolling it", change: "open beneath it; a line beside them follows the section in view", role: "layout" },
      { part: "rail tooltips", trigger: "hover or focus in the rail", change: "the Tooltip's own entrance and timing", role: "reveal" },
      { part: "on phones", trigger: "the trigger; choosing a page", change: "opens as a bottom sheet; closes at once on choosing", role: "sheet" },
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
    { keys: ["mod", "B"], does: "Collapses or expands it (opens it on phones); ignored while typing in a field." },
    { keys: ["Esc"], does: "On phones, closes the sheet." },
  ],
  accessibility: [
    "A <nav> landmark, named by label (\"Main\" by default). Groups are named by their label.",
    "The current page's link has aria-current=\"page\"; the section in view aria-current=\"location\".",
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
  ],
  related: [
    { name: "Sheet", when: "What it opens as on phones" },
    { name: "Tooltip", when: "Names icons in the rail" },
    { name: "Breadcrumb", when: "The trail back up from a page" },
    { name: "Menu", when: "Actions rather than places" },
  ],
  morph: ["On the canvas or on its own surface", "The current page's look (fill, edge, tint)", "Flush or floating", "Row height"],
};
