"use client";

import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The shop's own settings: its website and parcel weight, with its ID and plan shown alongside. */
export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex flex-col gap-4">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" type="text" inputMode="url" autoComplete="url" placeholder="example.com" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input suffix="kg" type="number" inputMode="decimal" min={0} step="any" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        {/* Read-only rather than disabled, so it can still be focused, selected and copied. */}
        <Input readOnly value={props.storeId} />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed in billing.</FieldDescription>
        <Input disabled value="Starter" />
      </Field>
    </div>
  );
}
