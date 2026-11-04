```tsx
"use client"; // Decided: client component, because onImport is a function passed to the client Button.

// Decided: the heading uses the display role, which the system reserves for empty states.
import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyProjects(props: { onImport: () => void }) {
  return (
    <div className="flex flex-col items-center gap-group px-gutter py-section text-center">
      <div className="flex flex-col items-center gap-related">
        <h2 className="text-display-sm text-fg-default">No projects yet</h2>
        <p className="text-body-md text-fg-secondary">Create one, or import an existing one.</p>
      </div>
      <div className="flex items-center gap-related">
        <Button variant="primary" icon={<Plus />} href="/projects/new">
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
