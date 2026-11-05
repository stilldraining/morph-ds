"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tooltip } from "@/components/ui/tooltip";

export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex max-w-form flex-col gap-group">
      <Field
        name="website"
        validate={(value) => (/^[a-z]+:\/\//i.test(value) ? "Leave out the https://, like shop.example.com." : null)}
      >
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" inputMode="url" autoComplete="url" placeholder="shop.example.com" required />
        <FieldError match="valueMissing">Enter your shop's web address, like shop.example.com.</FieldError>
        <FieldError match="customError">Leave out the https://, like shop.example.com.</FieldError>
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <FieldDescription>The usual weight of a packed order.</FieldDescription>
        <Input type="number" suffix="kg" inputMode="decimal" min={0.01} step={0.01} required />
        <FieldError match="valueMissing">Enter the parcel weight in kg, like 1.5.</FieldError>
        <FieldError match="badInput">Enter a number, like 1.5.</FieldError>
        <FieldError match="rangeUnderflow">Enter a weight above 0 kg.</FieldError>
        <FieldError match="stepMismatch">Use at most two decimal places, like 1.25.</FieldError>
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
        <Input readOnly value="Starter" />
      </Field>
    </div>
  );
}
