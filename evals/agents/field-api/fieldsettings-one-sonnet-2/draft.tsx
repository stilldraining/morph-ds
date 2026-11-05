"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex max-w-form flex-col gap-group" onSubmit={(event) => event.preventDefault()}>
      <TextField
        label="Website"
        name="website"
        prefix="https://"
        autoComplete="url"
        required
        errors={{ valueMissing: "Enter your shop's website address." }}
      />
      <TextField
        label="Parcel weight"
        name="parcelWeight"
        type="number"
        inputMode="decimal"
        suffix="kg"
        min={0}
        step="any"
        required
        errors={{ valueMissing: "Enter the parcel weight.", rangeUnderflow: "Enter a weight of 0 or more." }}
      />
      <TextField
        label="Store ID"
        readOnly
        value={props.storeId}
        action={<Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={() => navigator.clipboard.writeText(props.storeId)} />}
      />
      <TextField label="Plan" hint="Plans are changed elsewhere." disabled value="Starter" />
    </form>
  );
}
