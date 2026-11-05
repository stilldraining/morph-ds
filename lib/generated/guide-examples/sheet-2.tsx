// Generated from components/ui/sheet.docs.ts by npm run guides:build: example 2, "Details from the left, opened from a list row". Don't edit.
"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type Order = { id: string; placed: string; lines: { name: string; qty: number }[] };

export function OrderDetails({ order }: { order: Order }) {
  return (
    <Sheet>
      <SheetTrigger>
        <Button variant="ghost" size="sm">
          View order
        </Button>
      </SheetTrigger>
      <SheetContent side="left" size="md">
        <SheetHeader>
          <SheetTitle>Order {order.id}</SheetTitle>
        </SheetHeader>
        <p className="text-body-sm text-fg-secondary">Placed {order.placed}</p>
        <ul className="flex flex-col gap-related text-body-md text-fg-default">
          {order.lines.map((l) => (
            <li key={l.name} className="flex justify-between">
              <span>{l.name}</span>
              <span className="text-fg-secondary">× {l.qty}</span>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}
