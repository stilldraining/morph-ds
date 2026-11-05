// Generated from components/ui/button-group.docs.ts by npm run guides:build: example 1, "A split button: the main action, and a menu of the others". Don't edit.
"use client";

import { ChevronDown, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function PublishButton({ onPublish, onSchedule, onDraft }: { onPublish: () => void; onSchedule: () => void; onDraft: () => void }) {
  return (
    <ButtonGroup label="Publish">
      <Button variant="primary" icon={<Send />} onClick={onPublish}>
        Publish now
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="primary" icon={<ChevronDown />} label="More ways to publish" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={onSchedule}>Schedule for later</DropdownMenuItem>
          <DropdownMenuItem onSelect={onDraft}>Keep as a draft</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
