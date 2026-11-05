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
        <FieldDescription>Your shop's address, without "https://".</FieldDescription>
        <Input name="website" prefix="https://" autoComplete="url" inputMode="url" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <FieldDescription>The weight of a typical parcel you ship.</FieldDescription>
        <Input name="parcelWeight" type="number" min={0} step="any" inputMode="decimal" suffix="kg" />
        <FieldError match="rangeUnderflow">Enter a weight of 0 kg or more.</FieldError>
        <FieldError match="badInput">Enter a number, like 1.5.</FieldError>
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <FieldDescription>Give this to support if you need help. It can't be changed.</FieldDescription>
        <Input
          readOnly
          value={props.storeId}
          action={
            <Button
              variant="ghost"
              size="xs"
              icon={<Copy />}
              label="Copy store ID"
              onClick={() => navigator.clipboard.writeText(props.storeId)}
            />
          }
        />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed elsewhere.</FieldDescription>
        <Input readOnly value="Starter" />
      </Field>
    </form>
  );
}
