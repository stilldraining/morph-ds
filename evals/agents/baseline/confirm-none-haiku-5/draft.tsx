"use client";

import * as React from "react";
import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The action at the end of a team member's row. Removing someone takes them off the
 * team and can't be undone, so it is danger. It is an icon with the member's name as
 * its label, so each row's button is named for its own person.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;

  return (
    <Button variant="danger" size="xs" icon={<UserMinus />} label={`Remove ${name}`} onClick={() => onRemove()} />
  );
}
