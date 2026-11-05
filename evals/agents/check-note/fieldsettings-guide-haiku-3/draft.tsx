"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The shop's settings: its website, parcel weight, store ID and plan. */
export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex max-w-form flex-col gap-group">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input name="website" prefix="https://" autoComplete="url" inputMode="url" autoCapitalize="none" spellCheck={false} />
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" type="number" suffix="kg" min={0} step="any" inputMode="decimal" />
        <FieldError match="badInput">Enter the weight as a number, like 1.5.</FieldError>
        <FieldError match="rangeUnderflow">Enter a weight of 0 kg or more.</FieldError>
      </Field>
      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input
          readOnly
          value={props.storeId}
          action={<Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={() => navigator.clipboard.writeText(props.storeId)} />}
        />
      </Field>
      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plan changes are made outside these settings.</FieldDescription>
        <Input disabled value="Starter" />
      </Field>
    </div>
  );
}
