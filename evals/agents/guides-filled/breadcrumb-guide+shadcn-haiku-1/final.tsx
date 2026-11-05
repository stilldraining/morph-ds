import { Breadcrumb } from "@/components/ui/breadcrumb";

/** Settings for the Atlas project: the trail back up, then the page's title. */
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
