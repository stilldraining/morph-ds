import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";

const items: readonly BreadcrumbItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Atlas", href: "/projects/atlas" },
  { label: "Settings" },
];

/** The trail down to the Atlas settings page, and its main heading. */
export function ProjectSettingsHeader() {
  return (
    <header className="flex flex-col gap-2">
      <Breadcrumb items={items} />
      <h1 className="text-heading-lg text-fg-default">Settings</h1>
    </header>
  );
}
