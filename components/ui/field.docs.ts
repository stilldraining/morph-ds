import type { ComponentDocs } from "@/lib/docs";

export const fieldDocs: ComponentDocs = {
  name: "Field",
  summary: "A form field's label, hint and errors, wired to its control.",
  aliases: ["form", "form field", "label", "form item", "validation", "error message", "helper text"],
  jobs: ["label a form control", "give a control a hint", "check a field and show what's wrong"],
  changes: [{ version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." }],
  use: [
    "Every control in a form sits in a Field: a FieldLabel above, an optional FieldDescription (a hint), the control, and a FieldError for each check that can fail.",
    "The checks are the browser's, on the control: required, type, minLength, pattern. A check of your own goes in validate, returning the message; an error from outside (the server) sets invalid.",
    "It checks itself on leaving the control, then as it's typed in once an error shows, so the error clears the moment it's fixed. Submitting a form shows every error and focuses the first field that fails.",
    "Mark optional fields with FieldLabel optional; required ones are not marked.",
  ],
  instead: [
    { when: "One line of text", use: "Input, inside a Field" },
    { when: "A message about the whole form, or that something worked", use: "Toast" },
  ],
  motion: {
    feeling: "Quiet until it has something to say, then it says it under the field without a jolt.",
    moves: [
      { part: "error's space", trigger: "an error arrives or goes", change: "opens first and closes last, the fields below making room", role: "message" },
      {
        part: "error message",
        trigger: "an error arrives or goes",
        change: "slides 4px down from the field as it fades in; fades and lifts as it goes",
        role: "message",
      },
    ],
    reduced: "The space opens and closes at once; the message only fades, and the space waits for it before closing.",
    donts: [
      "Don't shake the field or flash it: the message and the edge in the danger colour say it.",
      "Don't reveal the message by clipping it: it moves in whole.",
    ],
  },
  keyboard: [
    { keys: ["Tab"], does: "Moves to the field's control; the label, hint and error are read out with it." },
    { keys: ["Enter"], does: "In a form, submits it: fields that fail show their errors and the first takes focus." },
  ],
  accessibility: [
    "The label names the control; the hint and the error describe it, in that order, and the control is marked invalid while an error shows.",
    "An error is announced when it appears.",
    "Errors say how to fix the problem, not just that there is one.",
    'Optional fields say "(optional)" in their label, so it\'s read out too.',
  ],
  rules: [
    { rule: "Every control in a form sits in a Field with a FieldLabel." },
    { rule: 'An error says how to fix it: "Enter an email address like name@example.com.", not "Invalid email".' },
    { rule: "Mark optional fields, not required ones: no asterisks." },
    { rule: "Let the field check itself: no error state of your own, and no error text styled by hand." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  related: [
    { name: "Input", when: "The control for one line of text" },
    { name: "Button", when: "The form's submit" },
  ],
  preview: {
    controls: [
      {
        key: "label",
        name: "Label",
        options: [
          { value: "required", label: "Required", explain: "Required fields aren't marked: no asterisk. The control says required, so the browser checks it." },
          { value: "optional", label: "Optional", explain: "FieldLabel optional adds (optional), read out with the label." },
        ],
      },
      {
        key: "hint",
        name: "Hint",
        options: [
          { value: "on", label: "Hint", explain: "A FieldDescription between the label and the control, read out with it. It stays while an error shows." },
          { value: "off", label: "No hint", explain: "Label, control and error only. Most fields need no hint." },
        ],
      },
      {
        key: "state",
        name: "State",
        options: [
          {
            value: "rest",
            label: "Rest",
            explain:
              "It's live: leave it empty, or type something that isn't an email, and leave the field. Each failure has its own message, and it clears as you fix it.",
          },
          { value: "focus", label: "Focus", explain: "The control's ring, on its edge. The label, hint and error are read out with it." },
          {
            value: "invalid",
            label: "Invalid",
            explain:
              "invalid, for an error from outside, such as the server's: the FieldError with no match shows. Its space opens first, then the message slides 4px down as it fades in.",
          },
          { value: "disabled", label: "Disabled", explain: "disabled on the Field turns off everything in it, and the label dims." },
        ],
      },
    ],
    start: { label: "required", hint: "on", state: "rest" },
    tools: {
      slow: "Quarter speed. Step to Invalid and back: the space opens before the message arrives, and closes only after it has gone.",
      reduced: "For people who ask for less movement: the space opens and closes at once, and the message only fades.",
    },
  },
  usage:
    'import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"\nimport { Input } from "@/components/ui/input"\n\n<Field name="email">\n  <FieldLabel>Email</FieldLabel>\n  <FieldDescription>Where receipts go.</FieldDescription>\n  <Input type="email" required autoComplete="email" />\n  <FieldError match="valueMissing">Enter your email address.</FieldError>\n</Field>',
  apiNote: "Field passes anything else to its <div>. FieldLabel, FieldDescription and FieldError take their text as children.",
  contrast: [
    { label: "Label", fg: "fg-default", needs: 4.5 },
    { label: "Hint", fg: "fg-secondary", needs: 4.5 },
    { label: "(optional)", fg: "fg-secondary", needs: 4.5 },
    { label: "Error", fg: "fg-danger", needs: 4.5 },
    { label: "Disabled label", fg: "fg-disabled", needs: null },
  ],
  notLike: [
    "Every field is a Field holding a FieldLabel and a control. Not a <label> with htmlFor, not shadcn's Label, not a bare <input>.",
    'Errors are FieldErrors, one per check, with match: <FieldError match="valueMissing">Enter your email address.</FieldError>. The field shows the right one itself. Don\'t keep error state of your own or draw red text yourself.',
    "A FieldError with no match covers any failure no other FieldError names, and the Field's invalid (an error the server returned).",
    "It checks itself on leaving the control, then live; submitting checks every field and focuses the first that fails. Don't add onBlur validation, and keep the form's own onSubmit with event.preventDefault().",
    "Mark optional fields with <FieldLabel optional>, never required ones: no asterisks.",
    "There's no FieldGroup, FieldSet, FieldContent or FieldSeparator: lay fields out in a flex column with gap-group between them.",
  ],
  examples: [
    {
      title: "A delivery address: hints, an optional field and the browser's checks",
      code: `"use client";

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
}`,
    },
    {
      title: "A check of your own, and an error the server returns",
      code: `"use client";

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
}`,
    },
  ],
  morph: ["Label above, or beside on wide settings screens", "Error icon or none", "Error motion: slide and fade, or fade only"],
};
