"use client";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex flex-col gap-4">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input type="text" inputMode="url" prefix="https://" />
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" min={0} step="any" suffix="kg" />
      </Field>
      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input readOnly value={props.storeId} />
      </Field>
      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <Input disabled value="Starter" />
      </Field>
    </form>
  );
}
