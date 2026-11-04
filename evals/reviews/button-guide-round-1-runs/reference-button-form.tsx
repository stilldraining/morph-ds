"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function InviteFooter(props: { emails: string[]; onCancel: () => void; onSend: () => Promise<void>; onClear: () => void }) {
  const [sending, setSending] = useState(false);
  const empty = props.emails.length === 0;
  return (
    <div className="flex items-center gap-related">
      <Button variant="danger" icon={<Trash2 />} onClick={props.onClear}>
        Clear list
      </Button>
      <div className="ml-auto flex items-center gap-related">
        {empty && <p className="text-body-sm text-fg-secondary">Add at least one email address.</p>}
        <Button variant="ghost" onClick={props.onCancel}>
          Cancel
        </Button>
        <Button
          variant="primary"
          loading={sending}
          disabled={empty}
          onClick={async () => {
            setSending(true);
            await props.onSend();
            setSending(false);
          }}
        >
          Send invites
        </Button>
      </div>
    </div>
  );
}
