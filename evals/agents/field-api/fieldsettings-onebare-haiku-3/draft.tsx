"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** The settings of an online shop: its address, parcel weight, store ID and plan. */
export function ShopSettings(props: { storeId: string }) {
  return (
    <form className="flex flex-col gap-section" onSubmit={(event) => event.preventDefault()}>
      <TextField
        name="website"
        label="Website"
        prefix="https://"
        placeholder="yourshop.com"
        inputMode="url"
        autoComplete="url"
        spellCheck={false}
      />

      <TextField
        name="parcelWeight"
        label="Parcel weight"
        type="number"
        min={0}
        step="any"
        inputMode="decimal"
        placeholder="0"
        suffix="kg"
      />

      <TextField
        name="storeId"
        label="Store ID"
        value={props.storeId}
        readOnly
        spellCheck={false}
        action={
          <Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={() => navigator.clipboard.writeText(props.storeId)} />
        }
      />

      <TextField name="plan" label="Plan" value="Starter" disabled hint="Plans are changed elsewhere." />
    </form>
  );
}
