"use client";

import * as React from "react";
import { Switch } from "@base-ui/react/switch";

import { TextField } from "@/components/ui/text-field";
import { cn } from "@/lib/cn";

/** The settings of an online shop. The store ID shows but can't change, and the plan is changed elsewhere. */
export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex flex-col gap-related">
      <TextField
        label="Website"
        prefix="https://"
        placeholder="example.com"
        type="text"
        inputMode="url"
        autoComplete="url"
      />

      <TextField
        label="Parcel weight"
        suffix="kg"
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
      />

      <TextField label="Store ID" value={props.storeId} readOnly />

      <div className="flex flex-col gap-related">
        <span className="text-label-md text-fg-default">Plan</span>
        <div className="flex items-center justify-between gap-related rounded-control border border-line-strong bg-surface-2 px-3 h-control-md">
          <span className="text-body-sm text-fg-secondary">Starter</span>
          <Switch.Root
            aria-label="Starter plan"
            checked={false}
            disabled
            className={cn(
              "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-disabled",
            )}
          >
            <Switch.Thumb className="block size-4 translate-x-0.5 rounded-full bg-lift shadow-level-1" />
          </Switch.Root>
        </div>
        <p className="text-body-sm text-fg-secondary">Plans are changed elsewhere.</p>
      </div>
    </div>
  );
}
