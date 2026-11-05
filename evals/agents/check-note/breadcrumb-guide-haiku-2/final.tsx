import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";

const trail: readonly BreadcrumbItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Atlas", href: "/projects/atlas" },
  { label: "Settings" },
];

/** Where the project settings page sits in the app, and its main heading. */
export function ProjectSettingsHeader() {
  return (
    <header className="flex flex-col gap-2">
      <Breadcrumb items={trail} />
      <h1 className="text-heading-lg text-fg-default">Settings</h1>
    </header>
  );
}
