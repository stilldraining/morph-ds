"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyStoreId() {
    await navigator.clipboard.writeText(props.storeId);
    setCopied(true);
  }

  return (
    <div className="flex flex-col gap-group">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input type="text" inputMode="url" prefix="https://" placeholder="example.com" autoComplete="url" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" inputMode="decimal" min={0} step="any" suffix="kg" />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input
          readOnly
          value={props.storeId}
          action={
            <Button
              variant="ghost"
              size="xs"
              icon={copied ? <Check /> : <Copy />}
              label={copied ? "Copied" : "Copy store ID"}
              onClick={copyStoreId}
            />
          }
        />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed in billing.</FieldDescription>
        <Input disabled value="Starter" />
      </Field>
    </div>
  );
}
