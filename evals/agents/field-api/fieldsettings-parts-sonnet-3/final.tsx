"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex max-w-form flex-col gap-group" onSubmit={(event) => event.preventDefault()}>
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" autoComplete="url" required />
        <FieldError match="valueMissing">Enter your shop's web address, like myshop.com.</FieldError>
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" inputMode="decimal" min={0} step="any" suffix="kg" required />
        <FieldError match="valueMissing">Enter the parcel weight, like 2.5.</FieldError>
        <FieldError match="rangeUnderflow">Enter a weight of 0 or more, like 2.5.</FieldError>
      </Field>
      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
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
        <Input value="Starter" readOnly />
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Save settings
      </Button>
    </form>
  );
}
