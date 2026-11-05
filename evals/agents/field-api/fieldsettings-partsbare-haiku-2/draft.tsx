"use client";

import * as React from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The settings of an online shop. The store ID is shown for copying; the plan is changed elsewhere. */
export function ShopSettings(props: { storeId: string }) {
  const [website, setWebsite] = React.useState("");
  const [parcelWeight, setParcelWeight] = React.useState("");

  return (
    <div className="flex flex-col gap-section">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input
          type="text"
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          prefix="https://"
          placeholder="shop.example.com"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          suffix="kg"
          value={parcelWeight}
          onChange={(event) => setParcelWeight(event.target.value)}
        />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <FieldDescription>Copy this ID when contacting support. It can't be changed.</FieldDescription>
        <Input
          type="text"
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
        <Input type="text" value="Starter" readOnly disabled />
      </Field>
    </div>
  );
}
