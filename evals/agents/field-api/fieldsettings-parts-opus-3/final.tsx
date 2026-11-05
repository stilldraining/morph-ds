"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tooltip } from "@/components/ui/tooltip";

export function ShopSettings(props: { storeId: string }) {
  const { storeId } = props;
  return (
    <div className="flex max-w-form flex-col gap-group">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" inputMode="url" autoComplete="url" placeholder="shop.example.com" />
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" suffix="kg" inputMode="decimal" min={0} step="any" />
        <FieldError match="rangeUnderflow">Enter a weight of 0 kg or more.</FieldError>
        <FieldError match="badInput">Enter a number, like 1.5.</FieldError>
      </Field>
      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input
          readOnly
          value={storeId}
          action={
            <Tooltip content="Copy store ID">
              <Button
                variant="ghost"
                size="xs"
                icon={<Copy />}
                label="Copy store ID"
                onClick={() => navigator.clipboard.writeText(storeId)}
              />
            </Tooltip>
          }
        />
      </Field>
      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed in billing.</FieldDescription>
        <Input defaultValue="Starter" disabled />
      </Field>
    </div>
  );
}
