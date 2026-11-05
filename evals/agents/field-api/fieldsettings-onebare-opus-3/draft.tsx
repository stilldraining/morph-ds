"use client";

import { TextField } from "@/components/ui/text-field";

/** The shop's settings: its website, parcel weight, store ID and plan. */
export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex flex-col gap-group">
      <TextField label="Website" name="website" type="text" inputMode="url" autoComplete="url" prefix="https://" />
      <TextField label="Parcel weight" name="parcelWeight" type="number" inputMode="decimal" min={0} step="any" suffix="kg" />
      {/* Read-only, not disabled: it can still be focused, selected and copied. */}
      <TextField label="Store ID" name="storeId" value={props.storeId} readOnly />
      <TextField label="Plan" name="plan" value="Starter" hint="Plans are changed elsewhere." disabled />
    </div>
  );
}
