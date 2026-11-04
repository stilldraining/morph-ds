// Generated from components/ui/button.docs.ts by npm run guides:build: example 1, "A form that saves: submit, busy while it works, and ready again if it fails". Don't edit.
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export function ProfileForm({ onSave, onCancel }: { onSave: (data: FormData) => Promise<void>; onCancel: () => void }) {
  const [saving, setSaving] = useState(false);
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setSaving(true);
        try {
          await onSave(new FormData(event.currentTarget));
        } finally {
          setSaving(false);
        }
      }}
      className="flex flex-col gap-group"
    >
      {/* …the fields… */}
      <div className="flex justify-end gap-related">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={saving}>
          Save profile
        </Button>
      </div>
    </form>
  );
}
