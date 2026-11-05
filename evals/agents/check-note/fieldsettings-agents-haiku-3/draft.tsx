"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input name="website" prefix="https://" placeholder="yourshop.com" autoComplete="url" />
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <FieldDescription>The weight of a standard parcel.</FieldDescription>
        <Input name="parcelWeight" type="number" inputMode="decimal" step="any" min={0} suffix="kg" />
        <FieldError match="rangeUnderflow">Enter a weight of 0 kg or more.</FieldError>
        <FieldError match="badInput">Enter a weight as a number, like 1.5.</FieldError>
      </Field>
      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input
          name="storeId"
          readOnly
          value={props.storeId}
          action={<Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={() => navigator.clipboard.writeText(props.storeId)} />}
        />
      </Field>
      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed elsewhere.</FieldDescription>
        <Input name="plan" value="Starter" readOnly disabled />
      </Field>
    </form>
  );
}
