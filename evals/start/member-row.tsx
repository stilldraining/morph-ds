import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function MemberRow(props: { name: string; role: string; onRemove: () => void }) {
  return (
    <div className="flex items-center justify-between gap-related py-2">
      <div className="flex flex-col">
        <span className="text-label-md text-fg-default">{props.name}</span>
        <span className="text-body-sm text-fg-secondary">{props.role}</span>
      </div>
      <Button variant="ghost" icon={<UserMinus />} onClick={props.onRemove}>
        Remove
      </Button>
    </div>
  );
}
