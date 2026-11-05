"use client";

import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ShopSettings(props: { storeId: string }) {
  const [website, setWebsite] = React.useState("");
  const [weight, setWeight] = React.useState("");

  return (
    <div className="flex flex-col gap-4">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input
          prefix="https://"
          type="text"
          inputMode="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input
          suffix="kg"
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input readOnly value={props.storeId} />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <Input disabled value="Starter" />
        <FieldDescription>Plans are changed elsewhere.</FieldDescription>
      </Field>
    </div>
  );
}
