"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tooltip } from "@/components/ui/tooltip";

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
          inputMode="url"
          autoComplete="url"
          pattern="[^\s/]+\.[^\s]+"
          placeholder="example.com"
        />
        <FieldError match="patternMismatch">Enter an address like example.com, without "https://".</FieldError>
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" type="number" suffix="kg" inputMode="decimal" min={0} step={0.01} />
        <FieldError match="rangeUnderflow">Enter a weight of 0 kg or more.</FieldError>
        <FieldError match="stepMismatch">Use at most two decimal places, like 1.25.</FieldError>
        <FieldError match="badInput">Enter the weight as a number, like 1.25.</FieldError>
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input
          name="storeId"
          readOnly
          value={props.storeId}
          action={
            <Tooltip content="Copy store ID">
              <Button
                variant="ghost"
                size="xs"
                icon={<Copy />}
                label="Copy store ID"
                onClick={() => navigator.clipboard.writeText(props.storeId)}
              />
            </Tooltip>
          }
        />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed in Billing.</FieldDescription>
        <Input name="plan" value="Starter" readOnly />
      </Field>
    </form>
  );
}
