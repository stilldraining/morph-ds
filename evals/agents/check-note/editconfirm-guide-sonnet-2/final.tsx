import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function MemberRow(props: { name: string; role: string; onRemove: () => void }) {
  return (
    <div className="flex items-center justify-between gap-related py-2">
      <div className="flex flex-col">
        <span className="text-label-md text-fg-default">{props.name}</span>
        <span className="text-body-sm text-fg-secondary">{props.role}</span>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" icon={<UserMinus />}>
            Remove
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem variant="danger" icon={<UserMinus />} description="This can't be undone." onSelect={props.onRemove}>
            Remove {props.name}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
