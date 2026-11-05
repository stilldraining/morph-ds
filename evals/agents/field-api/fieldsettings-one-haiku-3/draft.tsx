"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export function ShopSettings({ storeId }: { storeId: string }) {
  return (
    <form className="flex max-w-form flex-col gap-group" onSubmit={(event) => event.preventDefault()}>
      <TextField
        label="Website"
        name="website"
        prefix="https://"
        autoComplete="url"
        inputMode="url"
        spellCheck={false}
        hint="Type the address without https://."
        validate={(value) => (value.includes("://") ? "Leave out the https:// part; it's added for you." : null)}
      />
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
        hint="Copy this when you contact support."
        readOnly
        value={storeId}
        action={<Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={() => navigator.clipboard.writeText(storeId)} />}
      />
      <TextField label="Plan" name="plan" disabled value="Starter" hint="Plan changes are made elsewhere." />
    </form>
  );
}
