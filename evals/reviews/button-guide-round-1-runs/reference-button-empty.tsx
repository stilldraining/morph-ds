import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EmptyProjects(props: { onImport: () => void }) {
  return (
    <div className="flex flex-col items-center gap-group text-center">
      <div className="flex flex-col gap-1">
        <h2 className="text-heading-md text-fg-default">No projects yet</h2>
        <p className="text-body-sm text-fg-secondary">Create one, or import an existing one.</p>
      </div>
      <div className="flex gap-related">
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
