import { Breadcrumb } from "@/components/ui/breadcrumb";

/** The header of the project settings page: where it sits in the trail, then its title. */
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
      <h1 className="text-heading-md text-fg-default">Settings</h1>
    </header>
  );
}
