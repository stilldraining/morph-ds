"use client";

import * as React from "react";
import { UserMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Removes a member from the team. The action at the end of a member's row. Removing
 * can't be undone, so it is a danger button, and it names the member for screen readers.
 */
export function RemoveMember(props: { name: string; onRemove: () => void }) {
  const { name, onRemove } = props;

  return <Button variant="danger" size="xs" icon={<UserMinus />} label={`Remove ${name}`} onClick={onRemove} />;
}
