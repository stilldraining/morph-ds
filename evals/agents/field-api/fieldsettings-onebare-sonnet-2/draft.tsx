"use client";

import * as React from "react";

import { TextField } from "@/components/ui/text-field";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <TextField label="Website" name="website" prefix="https://" inputMode="url" autoComplete="url" />
      <TextField label="Parcel weight" name="parcelWeight" type="number" min={0} step="any" inputMode="decimal" suffix="kg" />
      <TextField label="Store ID" name="storeId" value={props.storeId} readOnly />
      <TextField label="Plan" name="plan" value="Starter" disabled hint="Plans are changed elsewhere." />
    </form>
  );
}
