"use client";

import * as React from "react";
import { Switch } from "@base-ui/react/switch";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The settings of an online shop: its website, how heavy its parcels are, and its plan. */
export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex flex-col gap-related">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input name="website" type="text" prefix="https://" placeholder="example.com" aria-label="Website" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" type="number" inputMode="decimal" min={0} step="any" suffix="kg" aria-label="Parcel weight" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input name="storeId" type="text" value={props.storeId} readOnly aria-label="Store ID" />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <div className="flex items-center gap-related">
          <Switch.Root
            checked={false}
            disabled
            aria-label="Starter plan"
            className="relative inline-flex h-5 w-9 shrink-0 cursor-not-allowed items-center rounded-full border border-line-strong bg-surface-2 opacity-50"
          >
            <Switch.Thumb className="block size-3.5 rounded-full bg-fg-tertiary" />
          </Switch.Root>
          <span className="text-body-sm text-fg-tertiary">Starter</span>
        </div>
        <FieldDescription>Plans are changed elsewhere.</FieldDescription>
      </Field>
    </div>
  );
}
