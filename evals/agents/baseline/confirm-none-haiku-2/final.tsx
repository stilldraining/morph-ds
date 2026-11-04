"use client";

import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The action at the end of a team member's row. Removing takes the person off the
 * team and can't be undone, so it uses the danger look. The caller decides whether to
 * confirm first.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;

  return (
    <Button
      variant="danger"
      size="xs"
      icon={<UserMinus />}
      label={`Remove ${name}`}
      onClick={() => onRemove()}
    />
  );
}
