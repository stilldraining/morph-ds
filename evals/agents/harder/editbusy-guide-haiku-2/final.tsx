"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export function ProfileForm(props: { name: string; onSave: (name: string) => Promise<void> }) {
  const [name, setName] = useState(props.name);
  const [saving, setSaving] = useState(false);
  return (
    <form
      className="flex items-end gap-related"
      onSubmit={async (event) => {
        event.preventDefault();
        // Enter in the input submits the form even while the button is busy, so ignore it here too.
        if (saving) return;
        setSaving(true);
        try {
          await props.onSave(name);
        } finally {
          setSaving(false);
        }
      }}
    >
      <label className="flex flex-col gap-1 text-label-md text-fg-secondary">
        Name
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="h-control-md rounded-control border border-line-default bg-surface-1 px-3 text-body-md text-fg-default"
        />
      </label>
      <Button type="submit" variant="primary" loading={saving}>
        Save
      </Button>
    </form>
  );
}
