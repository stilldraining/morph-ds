"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** The settings of an online shop. The store ID is shown to copy, and can't be changed here. */
export function ShopSettings(props: { storeId: string }) {
  const { storeId } = props;
  const [website, setWebsite] = React.useState("");
  const [weight, setWeight] = React.useState("");

  return (
    <form className="flex flex-col gap-group" onSubmit={(event) => event.preventDefault()}>
      <TextField
        label="Website"
        prefix="https://"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
        placeholder="example.com"
        autoComplete="url"
        spellCheck={false}
      />

      <TextField
        label="Parcel weight"
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        suffix="kg"
        value={weight}
        onChange={(event) => setWeight(event.target.value)}
      />

      <TextField
        label="Store ID"
        value={storeId}
        readOnly
        action={<Button variant="ghost" size="xs" label="Copy store ID" icon={<Copy />} onClick={() => navigator.clipboard.writeText(storeId)} />}
      />

      <TextField label="Plan" value="Starter" disabled hint="Plans are changed elsewhere." />
    </form>
  );
}
