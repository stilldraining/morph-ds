"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** The settings of an online shop: its website, parcel weight, store ID and plan. */
export function ShopSettings(props: { storeId: string }) {
  const [website, setWebsite] = React.useState("");
  const [parcelWeight, setParcelWeight] = React.useState("");

  return (
    <div className="flex flex-col gap-4">
      <TextField
        label="Website"
        prefix="https://"
        placeholder="yourshop.com"
        inputMode="url"
        autoComplete="url"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
      />

      <TextField
        label="Parcel weight"
        type="number"
        min={0}
        step="any"
        inputMode="decimal"
        suffix="kg"
        value={parcelWeight}
        onChange={(event) => setParcelWeight(event.target.value)}
      />

      <TextField
        label="Store ID"
        value={props.storeId}
        readOnly
        action={
          <Button
            variant="ghost"
            size="xs"
            icon={<Copy />}
            label="Copy store ID"
            onClick={() => void navigator.clipboard.writeText(props.storeId)}
          />
        }
      />

      <TextField label="Plan" value="Starter" disabled readOnly />
    </div>
  );
}
