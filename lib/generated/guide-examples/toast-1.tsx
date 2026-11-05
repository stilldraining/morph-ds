// Generated from components/ui/toast.docs.ts by npm run guides:build: example 1, "After a request: success, or an error with a way to try again". Don't edit.
"use client";

import { Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SendInvite({ email, send }: { email: string; send: (email: string) => Promise<void> }) {
  const [sending, setSending] = useState(false);
  const run = async () => {
    setSending(true);
    try {
      await send(email);
      toast.success("Invite sent", { description: email });
    } catch {
      toast.error("The invite didn't go", { description: "Check the address and your connection.", action: { label: "Send again", onClick: run } });
    } finally {
      setSending(false);
    }
  };
  return (
    <Button icon={<Send />} loading={sending} onClick={run}>
      Send invite
    </Button>
  );
}
