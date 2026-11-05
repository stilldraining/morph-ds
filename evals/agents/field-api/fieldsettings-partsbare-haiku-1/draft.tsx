"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The settings of an online shop. The store ID is shown to copy; plans are changed elsewhere. */
export function ShopSettings(props: { storeId: string }) {
  const { storeId } = props;

  return (
    <form className="flex flex-col gap-section" onSubmit={(event) => event.preventDefault()}>
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input name="website" type="text" prefix="https://" placeholder="example.com" autoComplete="url" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" type="number" inputMode="decimal" min={0} step="any" suffix="kg" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <FieldDescription>Copy it to connect this shop to other services. It can't be changed.</FieldDescription>
        <Input
          name="storeId"
          type="text"
          value={storeId}
          readOnly
          action={
            <Button
              variant="ghost"
              size="xs"
              label="Copy store ID"
              icon={<Copy />}
              onClick={() => void navigator.clipboard.writeText(storeId)}
            />
          }
        />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed in billing settings.</FieldDescription>
        <Input name="plan" type="text" value="Starter" disabled readOnly />
      </Field>
    </form>
  );
}
