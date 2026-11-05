"use client";

import { TextField } from "@/components/ui/text-field";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <TextField label="Website" name="website" type="text" inputMode="url" prefix="https://" />
      <TextField label="Parcel weight" name="parcelWeight" type="number" inputMode="decimal" min={0} step="any" suffix="kg" />
      <TextField label="Store ID" name="storeId" value={props.storeId} readOnly />
      <TextField label="Plan" name="plan" value="Starter" disabled />
    </form>
  );
}
