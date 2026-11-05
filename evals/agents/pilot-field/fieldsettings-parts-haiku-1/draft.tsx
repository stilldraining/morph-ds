"use client";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex max-w-form flex-col gap-group">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" inputMode="url" autoComplete="url" />
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" min="0" step="any" suffix="kg" />
      </Field>
      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input readOnly value={props.storeId} />
      </Field>
      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <Input readOnly value="Starter" />
      </Field>
    </div>
  );
}
