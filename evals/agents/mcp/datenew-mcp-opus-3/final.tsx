"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** An invoice's due date. The Date picker is planned; until then, a date Input in a Field. */
export function DueDate({ name }: { name: string }) {
  return (
    <Field name={name}>
      <FieldLabel>Due date</FieldLabel>
      <FieldDescription>Payment is due by this date.</FieldDescription>
      <Input type="date" name={name} required />
      <FieldError match="valueMissing">Choose a due date.</FieldError>
    </Field>
  );
}
