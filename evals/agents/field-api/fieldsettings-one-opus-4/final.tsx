"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export function ShopSettings(props: { storeId: string }) {
  return (
    <div className="flex max-w-form flex-col gap-group">
      <TextField
        label="Website"
        name="website"
        prefix="https://"
        inputMode="url"
        autoComplete="url"
        placeholder="example.com"
      />
      <TextField
        label="Parcel weight"
        name="parcelWeight"
        type="number"
        suffix="kg"
        min={0}
        step="any"
        inputMode="decimal"
        errors={{
          rangeUnderflow: "Enter a weight of 0 kg or more.",
          badInput: "Enter the weight as a number, like 1.5.",
        }}
      />
      <TextField
        label="Store ID"
        readOnly
        value={props.storeId}
        action={
          <Button
            variant="ghost"
            size="xs"
            icon={<Copy />}
            label="Copy store ID"
            onClick={() => navigator.clipboard.writeText(props.storeId)}
          />
        }
      />
      <TextField label="Plan" hint="Plans are changed elsewhere." disabled value="Starter" />
    </div>
  );
}
