# Field

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

A form field's label, hint and errors, wired to its control.

Also called: form, form field, label, form item, validation, error message, helper text. Use it to: label a form control; give a control a hint; check a field and show what's wrong.

Version 0.1.1, stamp `feab40ad`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- Every field is a Field holding a FieldLabel and a control. Not a <label> with htmlFor, not shadcn's Label, not a bare <input>.
- Errors are FieldErrors, one per check, with match: <FieldError match="valueMissing">Enter your email address.</FieldError>. The field shows the right one itself. Don't keep error state of your own or draw red text yourself.
- A FieldError with no match covers any failure no other FieldError names, and the Field's invalid (an error the server returned).
- It checks itself on leaving the control, then live; submitting checks every field and focuses the first that fails. Don't add onBlur validation, and keep the form's own onSubmit with event.preventDefault().
- Mark optional fields with <FieldLabel optional>, never required ones: no asterisks.
- There's no FieldGroup, FieldSet, FieldContent or FieldSeparator: lay fields out in a flex column with gap-group between them.

## Rules

- Every control in a form sits in a Field with a FieldLabel.
- An error says how to fix it: "Enter an email address like name@example.com.", not "Invalid email".
- Mark optional fields, not required ones: no asterisks.
- Let the field check itself: no error state of your own, and no error text styled by hand.
- className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type. The rule check enforces it (rule 22).

## Use

```tsx
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field name="email">
  <FieldLabel>Email</FieldLabel>
  <FieldDescription>Where receipts go.</FieldDescription>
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
        <Input name="street" required autoComplete="street-address" />
        <FieldError match="valueMissing">Enter the street address.</FieldError>
      </Field>
      <Field name="flat">
        <FieldLabel optional>Flat or unit</FieldLabel>
        <Input name="flat" autoComplete="address-line2" />
      </Field>
      <Field name="postcode">
        <FieldLabel>Postcode</FieldLabel>
        <FieldDescription>Five digits, like 10115.</FieldDescription>
        <Input name="postcode" required pattern="[0-9]{5}" inputMode="numeric" autoComplete="postal-code" />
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

export function UsernameForm({ save }: { save: (username: string) => Promise<"saved" | "taken"> }) {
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
        <Input name="username" required onChange={() => setTaken(false)} />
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

## Props

### Field

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` |  | The name its value is submitted under. |
| `invalid` | `boolean` | `false` | Marks it invalid from outside, such as an error the server returned. A FieldError with no match then shows. |
| `validate` | `(value: string) => string \| null \| undefined \| Promise<string \| null \| undefined>` |  | A check of your own, after the browser's: return the message when it fails, or nothing when it passes. |
| `validationMode` | `"onBlur" \| "onChange" \| "onSubmit"` | `"onBlur"` | When it checks itself: "onBlur" (the default: on leaving the field, then live once an error shows), "onChange" or "onSubmit". |
| `disabled` | `boolean` | `false` | Disables the field and everything in it. |

### FieldLabel

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `optional` | `boolean` | `false` | Adds "(optional)". Required fields are not marked. |

### FieldError

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `match` | `"valueMissing" \| "typeMismatch" \| "patternMismatch" \| "tooShort" \| "tooLong" \| "rangeUnderflow" \| "rangeOverflow" \| "stepMismatch" \| "badInput" \| "customError"` |  | The check it's for. With none, it covers any failure no other FieldError names, and the Field's own invalid. |

Field passes anything else to its <div>. FieldLabel, FieldDescription and FieldError take their text as children.

## Built in; don't rebuild

- The label names the control; the hint and the error describe it, in that order, and the control is marked invalid while an error shows.
- An error is announced when it appears.
- Errors say how to fix the problem, not just that there is one.
- Optional fields say "(optional)" in their label, so it's read out too.
- Keys: Tab: moves to the field's control; the label, hint and error are read out with it; Enter: in a form, submits it: fields that fail show their errors and the first takes focus.
- Motion: opens first and closes last, the fields below making room (an error arrives or goes); slides 4px down from the field as it fades in; fades and lifts as it goes (an error arrives or goes). With reduced motion: the space opens and closes at once; the message only fades, and the space waits for it before closing. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.
- Contrast meets WCAG 2.2 AA in every state, on every surface, in both of the system's (dark) themes; the closest is error at 6.32:1 against 4.5:1. Don't change its colours.

## Related

- Input (`@/components/ui/input`, guide `input.md`): the control for one line of text.
- Button (`@/components/ui/button`, guide `button.md`): the form's submit.

Use something else:

- One line of text: Input, inside a Field.
- A message about the whole form, or that something worked: Toast.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add field
```

It brings the theme and `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `components/ui/icon.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `@base-ui/react@1.9.0`, `lucide-react@1.50.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/field.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.1 (2026-12-05): The error's space and words are ordered by Motion itself (AnimatePresence and its variants), not by code waiting for each animation to end: the same motion, and an error that comes back as it leaves turns around.
- 0.1.0 (2026-11-06): First version, before the first release.
