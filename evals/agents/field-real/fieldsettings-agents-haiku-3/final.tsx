"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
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
        <Input name="website" prefix="https://" autoComplete="url" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" type="number" min="0" step="any" inputMode="decimal" suffix="kg" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <FieldDescription>Shown so you can copy it. It can't be changed.</FieldDescription>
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
        <FieldDescription>Plans are changed elsewhere.</FieldDescription>
        <Input readOnly value="Starter" />
      </Field>
    </form>
  );
}
