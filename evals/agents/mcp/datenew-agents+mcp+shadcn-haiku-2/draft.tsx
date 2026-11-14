"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** The invoice's due date: required, with a hint and an error when it's empty. */
export function DueDate(props: { name: string }) {
  return (
    <Field name={props.name}>
      <FieldLabel>Due date</FieldLabel>
      <FieldDescription>Payment is due by this date.</FieldDescription>
      <Input type="date" required />
      <FieldError match="valueMissing">Choose a due date.</FieldError>
    </Field>
  );
}
