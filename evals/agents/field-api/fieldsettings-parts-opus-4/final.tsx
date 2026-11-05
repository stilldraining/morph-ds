"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tooltip } from "@/components/ui/tooltip";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex max-w-form flex-col gap-group" onSubmit={(event) => event.preventDefault()}>
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" inputMode="url" autoComplete="url" placeholder="example.com" required />
        <FieldError match="valueMissing">Enter your shop's web address, like example.com.</FieldError>
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" suffix="kg" inputMode="decimal" min={0} step="any" required />
        <FieldError match="valueMissing">Enter the parcel weight in kilograms.</FieldError>
        <FieldError match="rangeUnderflow">Enter a weight of 0 kg or more.</FieldError>
        <FieldError match="badInput">Enter the weight as a number, like 1.5.</FieldError>
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input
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
        <Input disabled value="Starter" readOnly />
      </Field>

      <Button type="submit" variant="primary" className="self-start">
        Save settings
      </Button>
    </form>
  );
}
