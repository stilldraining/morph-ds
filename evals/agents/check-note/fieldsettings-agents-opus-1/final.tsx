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
        <Input
          name="website"
          prefix="https://"
          required
          inputMode="url"
          autoComplete="url"
          pattern="[^\s/]+\.[^\s]+"
          placeholder="example.com"
        />
        <FieldError match="valueMissing">Enter the shop's website.</FieldError>
        <FieldError match="patternMismatch">Enter an address like example.com, without "https://".</FieldError>
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" type="number" suffix="kg" required min={0.01} step={0.01} inputMode="decimal" />
        <FieldError match="valueMissing">Enter the parcel weight in kilograms.</FieldError>
        <FieldError match="rangeUnderflow">Enter a weight above 0 kg.</FieldError>
        <FieldError match="stepMismatch">Use up to two decimal places, like 1.25.</FieldError>
        <FieldError match="badInput">Enter the weight as a number, like 1.25.</FieldError>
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
        <FieldDescription>Plans are changed elsewhere.</FieldDescription>
        <Input value="Starter" readOnly />
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Save settings
      </Button>
    </form>
  );
}
