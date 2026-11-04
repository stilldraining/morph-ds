import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";

const trail: readonly BreadcrumbItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Atlas", href: "/projects/atlas" },
  { label: "Settings" },
];

/** The header of a project's settings page: where it sits, then its title. */
export function ProjectSettingsHeader() {
  return (
    <header className="flex flex-col gap-group">
      <Breadcrumb items={trail} />
      <h1 className="text-heading-md text-fg-default">Settings</h1>
    </header>
  );
}
