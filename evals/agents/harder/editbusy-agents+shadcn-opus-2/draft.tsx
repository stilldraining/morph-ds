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
        await props.onSave(name);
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
      <Button type="submit" variant="primary">
        Save
      </Button>
    </form>
  );
}
