"use client";

import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The action at the end of a team member's row. It takes the person off the team by
 * calling onRemove, which cannot be undone. Icon only, so the name read out says who it removes.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;

  return <Button variant="ghost" size="xs" icon={<UserMinus />} label={`Remove ${name}`} onClick={onRemove} />;
}
