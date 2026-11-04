import { Breadcrumb } from "@/components/ui/breadcrumb";

/**
 * The header of the Atlas project's settings page: the trail back up, then the page's
 * main heading.
 */
export function ProjectSettingsHeader() {
  return (
    <header className="flex flex-col gap-group">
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
