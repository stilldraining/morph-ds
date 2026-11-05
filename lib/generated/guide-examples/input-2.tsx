// Generated from components/ui/input.docs.ts by npm run guides:build: example 2, "A value to copy: read-only, with an action at its end". Don't edit.
"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ApiKey({ value }: { value: string }) {
  return (
    <Field name="apiKey">
      <FieldLabel>API key</FieldLabel>
      <FieldDescription>Keep it secret: it gives full access.</FieldDescription>
      <Input
        readOnly
        value={value}
        action={<Button variant="ghost" size="xs" icon={<Copy />} label="Copy API key" onClick={() => navigator.clipboard.writeText(value)} />}
      />
    </Field>
  );
}
