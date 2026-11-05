"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { toast } from "@/components/ui/toast";

export function ShopSettings(props: { storeId: string }) {
  const [website, setWebsite] = React.useState("");
  const [weight, setWeight] = React.useState("");

  async function copyStoreId() {
    try {
      await navigator.clipboard.writeText(props.storeId);
      toast("Store ID copied", { });
    } catch {
      toast("Couldn't copy the store ID");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <TextField
        label="Website"
        type="text"
        inputMode="url"
        prefix="https://"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />
      <TextField
        label="Parcel weight"
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        suffix="kg"
        name="parcelWeight"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <TextField
        label="Store ID"
        name="storeId"
        readOnly
        value={props.storeId}
        action={<Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={copyStoreId} />}
      />
      <TextField label="Plan" name="plan" value="Starter" disabled readOnly hint="Plans are changed elsewhere." />
    </div>
  );
}
