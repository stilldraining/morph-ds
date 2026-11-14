"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** An invoice's due date. Until morph-ds has its Date picker, the Input with type="date". */
export function DueDate(props: { name: string }) {
  return (
    <Field name={props.name}>
      <FieldLabel>Due date</FieldLabel>
      <FieldDescription>Payment is due by this date.</FieldDescription>
      <Input type="date" name={props.name} required />
      <FieldError match="valueMissing">Choose a due date.</FieldError>
    </Field>
  );
}
