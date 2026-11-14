import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function DueDate(props: { name: string }) {
  return (
    <Field>
      <FieldLabel>Due date</FieldLabel>
      <Input type="date" name={props.name} required />
      <FieldDescription>Payment is due by this date.</FieldDescription>
      <FieldError match="valueMissing">Choose a due date.</FieldError>
    </Field>
  );
}
