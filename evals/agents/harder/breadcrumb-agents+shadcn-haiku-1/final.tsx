import { Breadcrumb } from "@/components/ui/breadcrumb";

/** The trail above the Settings page of the Atlas project, then its main heading. */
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
