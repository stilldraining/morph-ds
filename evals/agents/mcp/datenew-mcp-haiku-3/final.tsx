"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// Until the Date picker is built, this is the Input with type="date" inside a Field.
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
