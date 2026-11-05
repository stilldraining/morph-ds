// Generated from components/ui/button-group.docs.ts by npm run guides:build: example 2, "Paging: icon-only buttons, each with its own label". Don't edit.
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export function Pager({ page, pages, onPage }: { page: number; pages: number; onPage: (page: number) => void }) {
  return (
    <ButtonGroup label="Pages">
      <Button size="sm" icon={<ChevronLeft />} directional label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} />
      <Button size="sm" icon={<ChevronRight />} directional label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)} />
    </ButtonGroup>
  );
}
