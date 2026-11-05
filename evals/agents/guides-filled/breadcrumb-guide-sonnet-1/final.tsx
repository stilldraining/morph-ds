import { Breadcrumb } from "@/components/ui/breadcrumb";

export function ProjectSettingsHeader() {
  return (
    <header className="flex flex-col gap-3">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: "Atlas", href: "/projects/atlas" },
          { label: "Settings" },
        ]}
      />
      <h1 className="text-heading-lg text-fg-default">Settings</h1>
    </header>
  );
}
