// Generated from components/ui/button.docs.ts by npm run guides:build: example 4, "Something that destroys asks first, in place". Don't edit.
"use client";

import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

export function DeleteProject({ onDelete }: { onDelete: () => void }) {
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

  if (!asking) {
    return (
      <Button ref={start} variant="ghost" icon={<Trash2 />} onClick={() => setAsking(true)}>
        Delete project
      </Button>
    );
  }
  return (
    <div role="group" aria-label="Delete project" className="flex items-center gap-related">
      <p className="text-body-sm text-fg-secondary">Delete this project for good?</p>
      <Button ref={keep} variant="ghost" onClick={() => setAsking(false)}>
        Keep
      </Button>
      {/* The button that commits is the danger one. */}
      <Button variant="danger" onClick={onDelete}>
        Delete
      </Button>
    </div>
  );
}
