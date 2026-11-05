// Generated from components/ui/card.docs.ts by npm run guides:build: example 1, "A setting's card, with its action at the end". Don't edit.
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export function TwoStepCard({ on, onSetUp }: { on: boolean; onSetUp: () => void }) {
  return (
    <Card className="flex-row items-center justify-between gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h3">Two-step sign-in</CardTitle>
        <CardDescription>{on ? "On: a code from your phone is asked for at sign-in." : "Off: anyone with your password can sign in."}</CardDescription>
      </div>
      {!on && <Button onClick={onSetUp}>Set up</Button>}
    </Card>
  );
}
