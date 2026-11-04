"use client";

import { X } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * The action at the end of a member's row. Removing a member can't be undone, so it
 * takes the danger colour. The label names the member for screen readers, since the
 * icon alone doesn't say who it removes.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;
  return <Button variant="danger" size="xs" icon={<X />} label={`Remove ${name}`} onClick={onRemove} />;
}
