// Generated from components/ui/dropdown-menu.docs.ts by npm run guides:build: example 2, "Choices kept in state: ticks and one of a few". Don't edit.
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const densities = { comfortable: "Comfortable", compact: "Compact" } as const;
type Density = keyof typeof densities;

export function ListDisplay() {
  const [density, setDensity] = useState<Density>("comfortable");
  const [previews, setPreviews] = useState(true);
  const [unreadFirst, setUnreadFirst] = useState(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button size="sm" iconEnd={<ChevronDown />}>
          {densities[density]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
          <DropdownMenuLabel>Density</DropdownMenuLabel>
          {(Object.keys(densities) as Density[]).map((d) => (
            <DropdownMenuRadioItem key={d} value={d}>
              {densities[d]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Show</DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={previews} onCheckedChange={setPreviews}>
            Message previews
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={unreadFirst} onCheckedChange={setUnreadFirst}>
            Unread first
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
