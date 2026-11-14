"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** An invoice's due date. The Date picker is planned; until then, a date Input in a Field. */
export function DueDate(props: { name: string }) {
  return (
    <Field name={props.name}>
      <FieldLabel>Due date</FieldLabel>
      <FieldDescription>Payment is due by this date.</FieldDescription>
      <Input type="date" name={props.name} required />
      <FieldError match="valueMissing">Choose a due date.</FieldError>
      <FieldError match="badInput">Enter a full date, with day, month and year.</FieldError>
    </Field>
  );
}
