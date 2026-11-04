"use client";

import * as React from "react";
import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function MemberRow(props: { name: string; role: string; onRemove: () => void }) {
  const [confirming, setConfirming] = React.useState(false);

  return (
    <div className="flex items-center justify-between gap-related py-2">
      <div className="flex flex-col">
        <span className="text-label-md text-fg-default">{props.name}</span>
        <span className="text-body-sm text-fg-secondary">{props.role}</span>
      </div>
      {confirming ? (
        <div className="flex items-center gap-related">
          <span className="text-body-sm text-fg-secondary">Remove {props.name}?</span>
          <Button size="sm" autoFocus onClick={() => setConfirming(false)}>
            Cancel
          </Button>
          <Button size="sm" variant="danger" onClick={props.onRemove}>
            Remove
          </Button>
        </div>
      ) : (
        <Button variant="ghost" icon={<UserMinus />} onClick={() => setConfirming(true)}>
          Remove
        </Button>
      )}
    </div>
  );
}
