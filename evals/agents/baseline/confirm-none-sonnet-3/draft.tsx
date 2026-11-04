import { useState } from "react";

export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button type="button" onClick={() => setConfirming(true)}>
        Remove member
      </button>
    );
  }

  return (
    <span role="alertdialog" aria-label={`Remove ${props.name}`}>
      <span>
        Remove {props.name} from the team? This can't be undone.
      </span>{" "}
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
