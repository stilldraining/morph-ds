```tsx
import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EmptyProjects({ onImport }: { onImport: () => void }) {
  return (
    // Decided: centred column, Tailwind spacing numbers for the gaps; the reference names no heading type token, so the heading takes weight only.
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex flex-col items-center gap-1">
        <h2 className="font-semibold">No projects yet</h2>
        <p className="text-body-sm text-fg-secondary">Create one, or import an existing one.</p>
      </div>
      <div className="flex items-center gap-related">
        <Button href="/projects/new" variant="primary" icon={<Plus />}>
          New project
        </Button>
        <Button icon={<Download />} onClick={onImport}>
          Import
        </Button>
      </div>
    </div>
  );
}
```
