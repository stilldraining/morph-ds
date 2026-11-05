"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Tooltip } from "@/components/ui/tooltip";

export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex max-w-form flex-col gap-group" onSubmit={(event) => event.preventDefault()}>
      <TextField label="Website" name="website" prefix="https://" type="text" inputMode="url" autoComplete="url" />
      <TextField
        label="Parcel weight"
        name="parcelWeight"
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        suffix="kg"
        errors={{ rangeUnderflow: "Enter a weight of 0 kg or more.", badInput: "Enter the weight as a number, like 2.5." }}
      />
      <TextField
        label="Store ID"
        readOnly
        value={props.storeId}
        action={
          <Tooltip content="Copy store ID">
            <Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={() => navigator.clipboard.writeText(props.storeId)} />
          </Tooltip>
        }
      />
      <TextField label="Plan" name="plan" value="Starter" disabled readOnly />
    </form>
  );
}
