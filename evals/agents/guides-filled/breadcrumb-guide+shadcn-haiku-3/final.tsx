import { Breadcrumb } from "@/components/ui/breadcrumb";

/** The settings page for the Atlas project: where it sits in the app, then its title. */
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
