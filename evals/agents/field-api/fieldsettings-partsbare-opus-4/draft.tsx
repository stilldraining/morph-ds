"use client";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex flex-col gap-section">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input type="text" inputMode="url" prefix="https://" placeholder="example.com" autoComplete="url" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" inputMode="decimal" min={0} step="any" suffix="kg" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input readOnly value={props.storeId} />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed elsewhere.</FieldDescription>
        <Input disabled value="Starter" readOnly />
      </Field>
    </div>
  );
}
