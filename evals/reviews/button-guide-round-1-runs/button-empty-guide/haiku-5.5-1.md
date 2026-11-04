```tsx
"use client"; // Decided: a client component, since it takes an onImport callback.

import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EmptyProjects(props: { onImport: () => void }) {
  return (
    <div className="flex flex-col items-center gap-related text-center">
      {/* Decided: the reference names no heading type token, so the heading takes the page's heading style until one is confirmed. */}
      <div className="flex flex-col items-center gap-related">
        <h2>No projects yet</h2>
        <p className="text-body-sm text-fg-secondary">Create one, or import an existing one.</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-related">
        <Button href="/projects/new" variant="primary" icon={<Plus />}>
          New project
        </Button>
        <Button variant="secondary" icon={<Download />} onClick={props.onImport}>
          Import
        </Button>
      </div>
    </div>
  );
}
```
