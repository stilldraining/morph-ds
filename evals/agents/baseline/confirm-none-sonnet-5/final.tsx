"use client";

import { useState } from "react";

export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        aria-label={`Remove ${props.name}`}
        onClick={() => setConfirming(true)}
      >
        Remove
      </button>
    );
  }

  return (
    <span role="group" aria-label={`Confirm removing ${props.name}`}>
      <span>Remove {props.name} from the team? This can't be undone.</span>{" "}
      <button
        type="button"
        onClick={() => {
          setConfirming(false);
          props.onRemove();
        }}
      >
        Remove
      </button>{" "}
      <button type="button" autoFocus onClick={() => setConfirming(false)}>
        Cancel
      </button>
    </span>
  );
}
