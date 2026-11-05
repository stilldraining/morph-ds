// Generated from components/ui/toast.docs.ts by npm run guides:build: example 2, "Muting a thread, with a way back, and closing the toast once it's taken". Don't edit.
"use client";

import { BellOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function MuteThread({ subject, mute, unmute }: { subject: string; mute: () => Promise<void>; unmute: () => Promise<void> }) {
  return (
    <Button
      variant="ghost"
      icon={<BellOff />}
      onClick={async () => {
        await mute();
        const id = toast("Thread muted", {
          description: subject,
          action: {
            label: "Unmute",
            onClick: async () => {
              toast.dismiss(id);
              await unmute();
            },
          },
        });
      }}
    >
      Mute
    </Button>
  );
}
