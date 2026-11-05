"use client";

import { TextField } from "@/components/ui/text-field";

export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex max-w-form flex-col gap-group">
      <TextField label="Website" name="website" type="url" prefix="https://" autoComplete="url" errors={{ typeMismatch: "Enter a website address, like example.com." }} />
      <TextField
        label="Parcel weight"
        name="parcelWeight"
        type="number"
        min={0}
        step="any"
        suffix="kg"
        inputMode="decimal"
        errors={{ rangeUnderflow: "Enter a weight of 0 kg or more.", badInput: "Enter a number, like 1.5." }}
      />
      <TextField label="Store ID" name="storeId" value={props.storeId} readOnly />
      <TextField label="Plan" name="plan" value="Starter" hint="Plans are changed elsewhere." disabled />
    </div>
  );
}
