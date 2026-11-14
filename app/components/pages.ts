import type { ComponentDocs } from "@/lib/docs";
import { buttonDocs } from "@/components/ui/button.docs";

/** The components with a page of their own, by address: /components/button. */
export const pages: Record<string, ComponentDocs> = {
  button: buttonDocs,
};

/** Every component, in the sidebar's order. Those without a page yet open their library section. */
export const components: { name: string; slug: string; library: string }[] = [
  { name: "Button", slug: "button", library: "button" },
  { name: "Button group", slug: "button-group", library: "button-group" },
  { name: "Kbd", slug: "kbd", library: "kbd" },
  { name: "Card", slug: "card", library: "card" },
  { name: "Breadcrumb", slug: "breadcrumb", library: "breadcrumb" },
  { name: "Table", slug: "table", library: "table" },
  {
    name: "Segmented control",
    slug: "segmented-control",
    library: "segmented",
  },
  { name: "Input", slug: "input", library: "field" },
  { name: "Field", slug: "field", library: "field" },
  { name: "Tooltip", slug: "tooltip", library: "tooltip" },
  { name: "Toast", slug: "toast", library: "toast" },
  { name: "Menu", slug: "menu", library: "menu" },
  { name: "Sheet", slug: "sheet", library: "sheet" },
  { name: "Steps", slug: "steps", library: "steps" },
  { name: "Code block", slug: "code-block", library: "code" },
  { name: "Sidebar", slug: "sidebar", library: "sidebar" },
];

/** The foundations still live on the library page (decision D5); the sidebar links to them there. */
export const foundations: { name: string; library: string }[] = [
  { name: "Colour", library: "colour" },
  { name: "Type", library: "type" },
  { name: "Layout", library: "layout" },
  { name: "Icons", library: "icons" },
  { name: "Motion", library: "motion" },
  { name: "States", library: "states" },
];

/** The sections every component page has, in order; the sidebar lists them under the current page. */
export const sections = [
  { id: "preview", label: "Preview" },
  { id: "installation", label: "Installation" },
  { id: "api", label: "API" },
  { id: "keyboard", label: "Keyboard" },
  { id: "related", label: "Related" },
] as const;
