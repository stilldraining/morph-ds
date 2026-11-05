"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div className="flex max-w-form flex-col gap-group">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input
          name="website"
          prefix="https://"
          inputMode="url"
          autoComplete="url"
          pattern="[^\s/]+\.[^\s]+"
          placeholder="example.com"
        />
        <FieldError match="patternMismatch">Enter an address like example.com, without "https://".</FieldError>
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input name="parcelWeight" type="number" inputMode="decimal" min={0} step={0.01} suffix="kg" />
        <FieldError match="badInput">Enter the weight as a number, like 1.5.</FieldError>
        <FieldError match="rangeUnderflow">Enter a weight of 0 kg or more.</FieldError>
        <FieldError match="stepMismatch">Use at most two decimal places, like 1.25.</FieldError>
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
              label={copied ? "Store ID copied" : "Copy store ID"}
              onClick={() => navigator.clipboard.writeText(props.storeId).then(() => setCopied(true))}
            />
          }
        />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed in billing.</FieldDescription>
        <Input value="Starter" readOnly />
      </Field>
    </div>
  );
}
