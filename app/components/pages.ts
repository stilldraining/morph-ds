import type { ComponentDocs } from "@/lib/docs";
import { fieldDocs } from "@/components/ui/field.docs";
import { breadcrumbDocs } from "@/components/ui/breadcrumb.docs";
import { buttonDocs } from "@/components/ui/button.docs";
import { buttonGroupDocs } from "@/components/ui/button-group.docs";
import { dropdownMenuDocs } from "@/components/ui/dropdown-menu.docs";
import { cardDocs } from "@/components/ui/card.docs";
import { codeDocs } from "@/components/ui/code.docs";
import { codeBlockDocs } from "@/components/ui/code-block.docs";
import { commandLineDocs } from "@/components/ui/command-line.docs";
import { inputDocs } from "@/components/ui/input.docs";
import { installCommandDocs } from "@/components/ui/install-command.docs";
import { kbdDocs } from "@/components/ui/kbd.docs";
import { segmentedControlDocs } from "@/components/ui/segmented-control.docs";
import { sheetDocs } from "@/components/ui/sheet.docs";
import { sidebarDocs } from "@/components/ui/sidebar.docs";
import { stepsDocs } from "@/components/ui/steps.docs";
import { tableDocs } from "@/components/ui/table.docs";
import { toastDocs } from "@/components/ui/toast.docs";
import { tooltipDocs } from "@/components/ui/tooltip.docs";

/** The components with a page of their own, by address: /components/button. */
export const pages: Record<string, ComponentDocs> = {
  button: buttonDocs,
  breadcrumb: breadcrumbDocs,
  "button-group": buttonGroupDocs,
  field: fieldDocs,
  card: cardDocs,
  "code-block": codeBlockDocs,
  "command-line": commandLineDocs,
  "install-command": installCommandDocs,
  code: codeDocs,
  input: inputDocs,
  kbd: kbdDocs,
  "dropdown-menu": dropdownMenuDocs,
  "segmented-control": segmentedControlDocs,
  sheet: sheetDocs,
  sidebar: sidebarDocs,
  steps: stepsDocs,
  table: tableDocs,
  toast: toastDocs,
  tooltip: tooltipDocs,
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
  { name: "Menu", slug: "dropdown-menu", library: "menu" },
  { name: "Sheet", slug: "sheet", library: "sheet" },
  { name: "Steps", slug: "steps", library: "steps" },
  { name: "Code block", slug: "code-block", library: "code" },
  { name: "Command line", slug: "command-line", library: "code" },
  { name: "Install command", slug: "install-command", library: "code" },
  { name: "Code", slug: "code", library: "code" },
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

/** The sections a page has: one with no keys of its own (the Kbd) has no Keyboard section. */
export const sectionsOf = (docs: ComponentDocs) =>
  sections.filter((s) =>
    s.id === "preview" ? Boolean(docs.preview) : s.id === "keyboard" ? docs.keyboard.length > 0 : s.id === "related" ? docs.related.length > 0 : true,
  );
