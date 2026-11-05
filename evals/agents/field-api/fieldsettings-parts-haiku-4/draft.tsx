"use client";

import { Copy } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  const [website, setWebsite] = useState("");
  const [parcelWeight, setParcelWeight] = useState("");

  return (
    <div className="flex max-w-form flex-col gap-group">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input prefix="https://" inputMode="url" value={website} onChange={(event) => setWebsite(event.target.value)} />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <FieldDescription>The weight of a typical parcel you send.</FieldDescription>
        <Input
          type="number"
          min={0}
          step="any"
          inputMode="decimal"
          suffix="kg"
          value={parcelWeight}
          onChange={(event) => setParcelWeight(event.target.value)}
        />
        <FieldError match="badInput">Enter the weight as a number, like 1.5.</FieldError>
        <FieldError match="rangeUnderflow">Enter a weight of 0 kg or more.</FieldError>
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <FieldDescription>Copy this when you contact support. It can't be changed.</FieldDescription>
        <Input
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
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed in billing.</FieldDescription>
        <Input value="Starter" disabled />
      </Field>
    </div>
  );
}
