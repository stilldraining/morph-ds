```tsx
// Client component: onImport is a function prop, so this renders inside client code.
"use client";

import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function EmptyProjects(props: { onImport: () => void }) {
  const { onImport } = props;

  return (
    <section
      aria-labelledby="empty-projects-title"
      className={cn("flex flex-col items-center gap-group px-gutter py-section text-center")}
    >
      <div className="flex flex-col items-center gap-related">
        {/* h2: the projects page's own title is assumed to be its h1. */}
        <h2 id="empty-projects-title" className="text-heading-md text-fg-default">
          No projects yet
        </h2>
        <p className="max-w-reading text-body-md text-fg-secondary">
          Create one, or import an existing one.
        </p>
      </div>

      {/* Two actions side by side; they wrap on a very narrow screen rather than squeeze. Motion is the Button's own press role; no entrance animation for the empty state. */}
      <div className="flex flex-wrap items-center justify-center gap-related">
        <Button variant="primary" href="/projects/new" icon={<Plus />}>
          New project
        </Button>
        <Button icon={<Download />} onClick={onImport}>
          Import
        </Button>
      </div>
    </section>
  );
}
```
