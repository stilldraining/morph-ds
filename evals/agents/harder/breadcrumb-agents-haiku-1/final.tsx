import { Breadcrumb } from "@/components/ui/breadcrumb";

/** The trail to the project's settings page, with its main heading beneath it. */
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
