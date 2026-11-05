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
        <Input prefix="https://" inputMode="url" autoComplete="url" />
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" suffix="kg" min={0} step="any" inputMode="decimal" />
        <FieldError match="rangeUnderflow">Enter a weight of 0 or more.</FieldError>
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
        <Input defaultValue="Starter" />
      </Field>
    </form>
  );
}
