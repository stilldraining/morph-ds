"use client";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex flex-col gap-4">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input name="website" type="text" inputMode="url" prefix="https://" />
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" type="number" inputMode="decimal" min={0} step="any" suffix="kg" />
      </Field>
      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input name="storeId" value={props.storeId} readOnly />
      </Field>
      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <Input name="plan" value="Starter" disabled readOnly />
      </Field>
    </div>
  );
}
