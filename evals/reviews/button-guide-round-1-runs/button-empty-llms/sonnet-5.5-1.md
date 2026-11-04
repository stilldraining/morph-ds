```tsx
"use client";

import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

// Decided: "use client" because onImport is a function handed to a Button.
// Decided: the heading is an h2, since the page's own title is the h1.
// Decided: the heading uses text-display-sm, the system's role for empty states.
// Decided: New project is a real link (Button href) and the main action;
// Import is secondary, and both are size md so they share one height.
export function EmptyProjects(props: { onImport: () => void }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-group px-gutter py-section text-center",
      )}
    >
      <div className="flex flex-col items-center gap-related">
        <h2 className="text-display-sm text-fg-default">No projects yet</h2>
        <p className="max-w-reading text-body-md text-fg-secondary">
          Create one, or import an existing one.
        </p>
      </div>
      {/* Decided: the actions wrap onto two lines only if the space is very narrow. */}
      <div className="flex flex-wrap items-center justify-center gap-related">
        <Button variant="primary" href="/projects/new" icon={<Plus />}>
          New project
        </Button>
        <Button icon={<Download />} onClick={props.onImport}>
          Import
        </Button>
      </div>
    </div>
  );
}
```
