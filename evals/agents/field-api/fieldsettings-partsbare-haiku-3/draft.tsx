"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The settings of an online shop. The store ID is shown for copying; plans are changed elsewhere. */
export function ShopSettings(props: { storeId: string }) {
  const { storeId } = props;

  return (
    <form className="flex flex-col gap-section" onSubmit={(event) => event.preventDefault()}>
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input name="website" aria-label="Website" prefix="https://" type="url" placeholder="shop.example.com" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" aria-label="Parcel weight" suffix="kg" type="number" inputMode="decimal" min={0} step="any" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <FieldDescription>Copy this ID when contacting support or connecting an integration.</FieldDescription>
        <Input
          name="storeId"
          aria-label="Store ID"
          value={storeId}
          readOnly
          action={
            <Button
              variant="ghost"
              size="xs"
              icon={<Copy />}
              label="Copy store ID"
              onClick={() => void navigator.clipboard.writeText(storeId)}
            />
          }
        />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed from billing.</FieldDescription>
        <Input name="plan" aria-label="Plan" value="Starter" disabled readOnly />
      </Field>
    </form>
  );
}
