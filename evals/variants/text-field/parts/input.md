# Input and Field

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

One line of text, with its label, hint and errors. `Input` is the control; `Field` wires it to its `FieldLabel`, `FieldDescription` and `FieldError`s.

## Not what you may remember

- Every field is a `Field` holding a `FieldLabel` and an `Input`. Not a `<label>` with `htmlFor`, not shadcn's `Label`, not a bare `<input>`.
- Errors are `FieldError`s, one per check, with `match`: `<FieldError match="valueMissing">Enter your email address.</FieldError>`. The field shows the right one itself when it fails. Don't keep error state of your own or draw red text yourself.
- The checks are the browser's: `required`, `type="email"`, `minLength`, `pattern` on the `Input`. A check of your own goes in `validate` on the `Field`, returning the message.
- It checks itself on leaving the field, then live as it's fixed; submitting checks every field and moves focus to the first that fails. Don't add onBlur validation.
- Mark optional fields with `<FieldLabel optional>`, never required ones: no asterisks.
- Icons, text and actions go inside through props: `icon={<Search />}`, `prefix="https://"`, `suffix="kg"`, `action={<Button … />}`. There's no InputGroup.
- `type="password"` brings its own show and hide button. Don't add one.
- Sizes are sm, md (the default) and lg, matching the Button's. `size` is not the HTML attribute.

## Rules

- Every Input has a FieldLabel. Where the purpose shows otherwise (a search box beside its button), give the Input an `aria-label` instead.
- className is for placement only; never colour, size, padding, corners or type.
- A hint goes in FieldDescription, above the control; it stays while an error shows.
- An error says how to fix it: "Enter an email address like name@example.com.", not "Invalid email".

## Use

```tsx
import { Field, FieldLabel, FieldDescription, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field name="email">
  <FieldLabel>Email</FieldLabel>
  <Input type="email" required autoComplete="email" />
  <FieldError match="valueMissing">Enter your email address.</FieldError>
</Field>
```

## Examples

### A delivery address: hints, an optional field and the browser's checks

```tsx
"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function AddressForm({ onSave }: { onSave: (data: FormData) => void }) {
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(new FormData(event.currentTarget));
      }}
    >
      <Field name="street">
        <FieldLabel>Street address</FieldLabel>
        <Input required autoComplete="street-address" />
        <FieldError match="valueMissing">Enter the street address.</FieldError>
      </Field>
      <Field name="flat">
        <FieldLabel optional>Flat or unit</FieldLabel>
        <Input autoComplete="address-line2" />
      </Field>
      <Field name="postcode">
        <FieldLabel>Postcode</FieldLabel>
        <FieldDescription>Five digits, like 10115.</FieldDescription>
        <Input required pattern="[0-9]{5}" inputMode="numeric" autoComplete="postal-code" />
        <FieldError match="valueMissing">Enter the postcode.</FieldError>
        <FieldError match="patternMismatch">Use five digits, like 10115.</FieldError>
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Save address
      </Button>
    </form>
  );
}
```

### A check of your own, and an error the server returns

```tsx
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function UsernameForm({ save }: { save: (username: string) => Promise<string | null> }) {
  const [taken, setTaken] = useState(false);
  return (
    <form
      className="flex max-w-form flex-col gap-group"
      onSubmit={async (event) => {
        event.preventDefault();
        const username = String(new FormData(event.currentTarget).get("username"));
        setTaken((await save(username)) === "taken");
      }}
    >
      <Field name="username" invalid={taken} validate={(value) => (value.includes(" ") ? "Use no spaces." : null)}>
        <FieldLabel>Username</FieldLabel>
        <Input required onChange={() => setTaken(false)} />
        <FieldError match="valueMissing">Choose a username.</FieldError>
        <FieldError match="customError">Use no spaces.</FieldError>
        <FieldError>That username is taken. Try another.</FieldError>
      </Field>
      <Button type="submit" variant="primary" className="self-start">
        Save
      </Button>
    </form>
  );
}
```

### A value to copy: read-only, with an action at its end

```tsx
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
```

## Props

Field:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` |  | The name its value is submitted under. |
| `invalid` | `boolean` |  | Marks it invalid from outside, such as an error the server returned. A FieldError with no match then shows. |
| `validate` | `(value: string) => string \| null \| undefined \| Promise<…>` |  | A check of your own, after the browser's: return the message when it fails, or nothing when it passes. |
| `validationMode` | `"onBlur" \| "onChange" \| "onSubmit"` | `"onBlur"` | When it checks itself: on leaving the field, then live as it's fixed. |
| `disabled` | `boolean` |  | Disables the field and everything in it. |

FieldLabel: `optional` adds "(optional)". FieldError: `match` names the check it's for (`"valueMissing"`, `"typeMismatch"`, `"patternMismatch"`, `"tooShort"`, `"tooLong"`, `"rangeUnderflow"`, `"rangeOverflow"`, `"customError"`…); with no match it shows for any failure, or when the Field is `invalid`.

Input:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | The control height: sm 32, md 40, lg 48, matching the Button's sizes. |
| `icon` | `IconElement` |  | An icon before the text. Example: `<Search />`. |
| `prefix` | `string` |  | Text inside the field, before what's typed: `"https://"`. |
| `suffix` | `string` |  | Text inside the field, after what's typed: `"kg"`. |
| `action` | `ReactElement` |  | One action at the end: a ghost xs icon Button. |
| `disabled` | `boolean` | `false` | Can't be used or focused. |
| `readOnly` | `boolean` | `false` | Shown and selectable, but can't be changed. |

Anything else passes to the `<input>`: `type`, `required`, `minLength`, `pattern`, `value`, `onChange`, `autoComplete`, `placeholder`…

## Built in; don't rebuild

- The label, hint and error are tied to the control for screen readers, and an error is announced when it appears.
- On leaving a field it checks itself; once an error shows it updates as you type; submitting shows every error and focuses the first field that fails.
- `type="password"` has its own show and hide button.
- On touch screens the text is 16px, so phones don't zoom in.
- Focus: the system's violet ring on the field's edge, red while the field is invalid.
- Motion: an error's space opens, then the message slides in from the field and fades in; leaving reverses it. With reduced motion it only fades. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Button (`@/components/ui/button`, guide `button.md`): the form's submit, and actions inside a field.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set, fields in a form), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

The full reference for the system is its llms.txt.
