"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";

export function ShopSettings(props: { storeId: string }) {
  const copyStoreId = async () => {
    try {
      await navigator.clipboard.writeText(props.storeId);
      toast.success("Store ID copied");
    } catch {
      toast.error("Couldn't copy the store ID", { description: "Select it and copy it yourself." });
    }
  };

  return (
    <div className="flex max-w-form flex-col gap-group">
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        {/* Not type="url": what's typed follows the "https://" prefix, so it has no scheme of its own. */}
        <Input prefix="https://" inputMode="url" autoComplete="url" spellCheck={false} placeholder="example.com" />
      </Field>

      <Field name="parcelWeight">
        <FieldLabel>Parcel weight</FieldLabel>
        <Input type="number" suffix="kg" inputMode="decimal" min={0} step="any" />
        <FieldError match="rangeUnderflow">Enter a weight of 0 kg or more.</FieldError>
        <FieldError match="badInput">Enter the weight as a number, like 1.5.</FieldError>
      </Field>

      <Field name="storeId">
        <FieldLabel>Store ID</FieldLabel>
        <Input
          readOnly
          value={props.storeId}
          action={
            <Tooltip content="Copy store ID">
              <Button variant="ghost" size="xs" icon={<Copy />} label="Copy store ID" onClick={copyStoreId} />
            </Tooltip>
          }
        />
      </Field>

      <Field name="plan" disabled>
        <FieldLabel>Plan</FieldLabel>
        <FieldDescription>Plans are changed outside these settings.</FieldDescription>
        <Input disabled value="Starter" readOnly />
      </Field>
    </div>
  );
}
