"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

/** The settings of an online shop. The store ID can be copied but not changed; the plan is changed elsewhere. */
export function ShopSettings(props: { storeId: string }) {
  const copyStoreId = async () => {
    try {
      await navigator.clipboard.writeText(props.storeId);
      toast.success("Store ID copied");
    } catch {
      toast.error("Couldn't copy the store ID");
    }
  };

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" type="text" inputMode="url" autoComplete="url" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input suffix="kg" type="number" inputMode="decimal" min={0} step="any" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input
          readOnly
          value={props.storeId}
          action={<Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={copyStoreId} />}
        />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <Input value="Starter" readOnly />
      </Field>
    </div>
  );
}
