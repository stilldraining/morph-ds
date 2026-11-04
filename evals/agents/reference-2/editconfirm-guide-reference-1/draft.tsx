"use client";

import { UserMinus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function MemberRow(props: { name: string; role: string; onRemove: () => void }) {
  const [asking, setAsking] = useState(false);
  return (
    <div className="flex items-center justify-between gap-related py-2">
      <div className="flex flex-col">
        <span className="text-label-md text-fg-default">{props.name}</span>
        <span className="text-body-sm text-fg-secondary">{props.role}</span>
      </div>
      {asking ? (
        <div role="group" aria-label={`Remove ${props.name}`} className="flex items-center gap-related">
          <p className="text-body-sm text-fg-secondary">Remove {props.name} from the team?</p>
          <Button variant="ghost" onClick={() => setAsking(false)}>
            Keep
          </Button>
          <Button variant="danger" onClick={props.onRemove}>
            Remove
          </Button>
        </div>
      ) : (
        <Button variant="ghost" icon={<UserMinus />} onClick={() => setAsking(true)}>
          Remove
        </Button>
      )}
    </div>
  );
}
