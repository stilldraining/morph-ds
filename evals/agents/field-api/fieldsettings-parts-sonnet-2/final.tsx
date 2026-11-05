"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex max-w-form flex-col gap-group" onSubmit={(event) => event.preventDefault()}>
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" type="text" inputMode="url" autoComplete="url" />
      </Field>
      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" inputMode="decimal" min={0} step="any" suffix="kg" />
      </Field>
      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <FieldDescription>This can't be changed.</FieldDescription>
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
    </form>
  );
}
