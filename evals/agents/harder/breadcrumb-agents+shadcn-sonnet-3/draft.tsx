import { Breadcrumb } from "@/components/ui/breadcrumb";

const items = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Atlas", href: "/projects/atlas" },
  { label: "Settings" },
] as const;

export function ProjectSettingsHeader() {
  return (
    <header className="flex flex-col gap-related">
      <Breadcrumb items={items} />
      <h1 className="text-heading-md text-fg-default">Settings</h1>
    </header>
  );
}
