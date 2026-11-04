```tsx
"use client";

import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

// Decided: centred column, since the guide only gives me text-body-sm and text-fg-secondary, the heading uses plain Tailwind sizes and the line uses those two tokens.
export function EmptyProjects(props: { onImport: () => void }) {
  return (
    <div className="flex flex-col items-center gap-related py-16 text-center">
      <h2 className="text-xl font-semibold">No projects yet</h2>
      <p className="text-body-sm text-fg-secondary">Create one, or import an existing one.</p>
      {/* Decided: New project is the only primary (one per view); Import stays secondary (the default). */}
      <div className="flex items-center gap-related">
        <Button href="/projects/new" variant="primary" icon={<Plus />}>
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
