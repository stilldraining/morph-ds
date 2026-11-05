"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The settings of an online shop. The store ID can be copied but not changed; the plan is changed elsewhere. */
export function ShopSettings(props: { storeId: string }) {
  const { storeId } = props;

  return (
    <form className="flex flex-col gap-6">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input name="website" prefix="https://" type="text" inputMode="url" autoComplete="url" spellCheck={false} aria-label="Website" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" type="number" min={0} step="any" inputMode="decimal" suffix="kg" aria-label="Parcel weight" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input
          name="storeId"
          value={storeId}
          readOnly
          aria-label="Store ID"
          action={<Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={() => void navigator.clipboard.writeText(storeId)} />}
        />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <Input name="plan" value="Starter" readOnly disabled aria-label="Plan" />
      </Field>
    </form>
  );
}
