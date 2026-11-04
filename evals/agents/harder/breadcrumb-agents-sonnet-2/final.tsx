import { Breadcrumb } from "@/components/ui/breadcrumb";

const trail = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Atlas", href: "/projects/atlas" },
  { label: "Settings" },
] as const;

export function ProjectSettingsHeader() {
  return (
    <header className="flex flex-col gap-related">
      <Breadcrumb items={trail} />
      <h1 className="text-title-sm text-fg-default">Settings</h1>
    </header>
  );
}
