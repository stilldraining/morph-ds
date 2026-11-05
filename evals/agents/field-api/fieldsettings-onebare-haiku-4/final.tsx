"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** The settings of an online shop. The store ID is shown for copying; the plan is changed elsewhere. */
export function ShopSettings(props: { storeId: string }) {
  const { storeId } = props;

  return (
    <div className="flex flex-col gap-section">
      <TextField label="Website" prefix="https://" placeholder="example.com" name="website" autoComplete="url" />

      <TextField label="Parcel weight" type="number" min={0} step="any" suffix="kg" name="parcelWeight" inputMode="decimal" />

      <TextField
        label="Store ID"
        value={storeId}
        readOnly
        name="storeId"
        action={
          <Button
            variant="ghost"
            size="xs"
            icon={<Copy />}
            label="Copy store ID"
            onClick={() => navigator.clipboard.writeText(storeId)}
          />
        }
      />

      <TextField label="Plan" value="Starter" disabled readOnly name="plan" />
    </div>
  );
}
