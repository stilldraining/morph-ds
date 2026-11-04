// Generated from components/ui/button.docs.ts by npm run guides:build: example 2, "Navigation that looks like a button, and a disabled one with its reason beside it". Don't edit.
import { ArrowRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ProjectsHeader({ canCreate }: { canCreate: boolean }) {
  return (
    <div className="flex items-center gap-related">
      <Button href="/projects/new" variant="primary" icon={<Plus />} disabled={!canCreate}>
        New project
      </Button>
      {!canCreate && <p className="text-body-sm text-fg-secondary">Your plan allows no more projects.</p>}
      <Button href="/projects/archive" variant="ghost" iconEnd={<ArrowRight />} directional className="ml-auto">
        Archive
      </Button>
    </div>
  );
}
