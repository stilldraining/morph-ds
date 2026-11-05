// Generated from components/ui/breadcrumb.docs.ts by npm run guides:build: example 2, "A trail built from the path, with names looked up". Don't edit.
import { Breadcrumb } from "@/components/ui/breadcrumb";

/** /docs/guides/deploying, with names for each part: the last one is the current page. */
export function DocsTrail({ path, names }: { path: string; names: Record<string, string> }) {
  const parts = path.split("/").filter(Boolean);
  const items = parts.map((part, i) => {
    const label = names[part] ?? part;
    return i === parts.length - 1 ? { label } : { label, href: "/" + parts.slice(0, i + 1).join("/") };
  });
  return <Breadcrumb items={items} className="mb-4" />;
}
