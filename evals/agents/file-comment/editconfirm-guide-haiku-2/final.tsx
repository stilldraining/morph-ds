"use client";

import { UserMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function MemberRow(props: { name: string; role: string; onRemove: () => void }) {
  const [asking, setAsking] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const asked = useRef(false);
  // Focus follows the swap: to Keep when the question appears, back to the button when it goes.
  useEffect(() => {
    if (asking) keep.current?.focus();
    else if (asked.current) start.current?.focus();
    asked.current = asking;
  }, [asking]);

  return (
    <div className="flex items-center justify-between gap-related py-2">
      <div className="flex flex-col">
        <span className="text-label-md text-fg-default">{props.name}</span>
        <span className="text-body-sm text-fg-secondary">{props.role}</span>
      </div>
      {!asking ? (
        <Button ref={start} variant="ghost" icon={<UserMinus />} onClick={() => setAsking(true)}>
          Remove
        </Button>
      ) : (
        <div role="group" aria-label={`Remove ${props.name}`} className="flex items-center gap-related">
          <p className="text-body-sm text-fg-secondary">Remove {props.name}? This can&apos;t be undone.</p>
          <Button ref={keep} variant="ghost" onClick={() => setAsking(false)}>
            Keep
          </Button>
          {/* The button that commits is the danger one. */}
          <Button variant="danger" onClick={props.onRemove}>
            Remove
          </Button>
        </div>
      )}
    </div>
  );
}
