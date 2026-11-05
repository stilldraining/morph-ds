"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex max-w-form flex-col gap-group">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" inputMode="url" autoComplete="url" placeholder="yourshop.com" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <FieldDescription>The weight of a typical parcel you send.</FieldDescription>
        <Input type="number" min={0} step="any" suffix="kg" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <FieldDescription>Give this ID when you contact support. It can't be changed.</FieldDescription>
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
        <FieldDescription>To change your plan, go to billing.</FieldDescription>
        <Input value="Starter" readOnly />
      </Field>
    </div>
  );
}
