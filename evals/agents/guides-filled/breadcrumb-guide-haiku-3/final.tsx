import { Breadcrumb } from "@/components/ui/breadcrumb";

/** The settings page's trail, then its title. The last trail item is the current page. */
export function ProjectSettingsHeader() {
  return (
    <header className="flex flex-col gap-related">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: "Atlas", href: "/projects/atlas" },
          { label: "Settings" },
        ]}
      />
      <h1 className="text-title-sm text-fg-default">Settings</h1>
    </header>
  );
}
