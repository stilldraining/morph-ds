"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex max-w-form flex-col gap-group">
      <TextField label="Website" name="website" type="text" prefix="https://" inputMode="url" autoComplete="url" />
      <TextField
        label="Parcel weight"
        name="parcelWeight"
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        suffix="kg"
        errors={{ rangeUnderflow: "Enter a weight of 0 kg or more.", badInput: "Enter a number, like 1.5." }}
      />
      <TextField
        label="Store ID"
        name="storeId"
        readOnly
        value={props.storeId}
        action={<Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={() => navigator.clipboard.writeText(props.storeId)} />}
      />
      <TextField label="Plan" name="plan" disabled value="Starter" />
    </form>
  );
}
