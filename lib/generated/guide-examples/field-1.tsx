// Generated from components/ui/field.docs.ts by npm run guides:build: example 1, "A delivery address: hints, an optional field and the browser's checks". Don't edit.
"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function AddressForm({ onSave }: { onSave: (data: FormData) => void }) {
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(new FormData(event.currentTarget));
      }}
    >
      <Field name="street">
        <FieldLabel>Street address</FieldLabel>
        <Input name="street" required autoComplete="street-address" />
        <FieldError match="valueMissing">Enter the street address.</FieldError>
      </Field>
      <Field name="flat">
        <FieldLabel optional>Flat or unit</FieldLabel>
        <Input name="flat" autoComplete="address-line2" />
      </Field>
      <Field name="postcode">
        <FieldLabel>Postcode</FieldLabel>
        <FieldDescription>Five digits, like 10115.</FieldDescription>
        <Input name="postcode" required pattern="[0-9]{5}" inputMode="numeric" autoComplete="postal-code" />
        <FieldError match="valueMissing">Enter the postcode.</FieldError>
        <FieldError match="patternMismatch">Use five digits, like 10115.</FieldError>
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Save address
      </Button>
    </form>
  );
}
