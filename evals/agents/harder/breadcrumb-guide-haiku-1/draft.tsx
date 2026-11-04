import { Breadcrumb } from "@/components/ui/breadcrumb";

const trail = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Atlas", href: "/projects/atlas" },
  { label: "Settings" },
];

/** The trail above a project's settings page, then the page's title. */
export function ProjectSettingsHeader() {
  return (
    <header className="flex flex-col gap-related">
      <Breadcrumb items={trail} />
      <h1 className="text-heading-md text-fg-default">Settings</h1>
    </header>
  );
}
