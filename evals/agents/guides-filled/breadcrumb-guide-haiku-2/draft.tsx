import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";

const trail: readonly BreadcrumbItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Atlas", href: "/projects/atlas" },
  { label: "Settings" },
];

/** The top of a project's settings page: where it sits, then its heading. */
export function ProjectSettingsHeader() {
  return (
    <header className="space-y-3">
      <Breadcrumb items={trail} />
      <h1 className="text-heading-lg text-fg-default">Settings</h1>
    </header>
  );
}
