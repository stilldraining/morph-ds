"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const [asking, setAsking] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  if (!asking) {
    return (
      <Button ref={start} variant="ghost" icon={<UserMinus />} onClick={() => setAsking(true)}>
        Remove member
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`Remove ${props.name}`} className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Remove {props.name} from the team?</p>
      <Button ref={keep} variant="ghost" onClick={() => setAsking(false)}>
        Keep
      </Button>
      <Button variant="danger" onClick={props.onRemove}>
        Remove
      </Button>
    </div>
  );
}
