import type { ComponentDocs } from "@/lib/docs";

export const inputDocs: ComponentDocs = {
  name: "Input",
  summary: "One line of text: a name, an email address, a search.",
  aliases: ["text field", "text input", "textbox", "search box", "email field", "password field"],
  jobs: ["take one line of text", "search", "enter an email address or a password"],
  changes: [{ version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." }],
  use: [
    "Inside a Field, with a FieldLabel. Where the purpose shows otherwise (a search box beside its button), on its own with aria-label.",
    "size: sm 32, md 40 (default), lg 48, the Button's heights, so a field and a button in one row line up.",
    'icon before the text (icon={<Search />}), prefix and suffix for text inside it ("https://", "kg"), and action for one ghost xs icon Button at the end, such as Clear.',
    "type=\"password\" brings its own show and hide button. disabled can't be used; readOnly is shown and selectable but can't be changed.",
  ],
  instead: [
    { when: "One choice out of a few", use: "Segmented control" },
    { when: "Several lines of text", use: "Textarea" },
    { when: "One choice out of many", use: "Select" },
  ],
  motion: {
    feeling: "Still. Only its colours answer: the edge brightens under the pointer and the ring appears with focus.",
    moves: [
      { part: "edge and fill", trigger: "hover, invalid, disabled", change: "the edge and fill change colour", role: "state" },
      {
        part: "focus ring",
        trigger: "focus",
        change: "appears on the edge at once, in the danger colour while the field is invalid",
        role: "none",
      },
    ],
    reduced: "Nothing changes: it only changes colour.",
    donts: ["Don't animate the ring or the field's size.", "No floating label: the label stays above."],
  },
  keyboard: [
    { keys: ["Tab"], does: "Moves into the field and shows the focus ring; Tab again reaches its action, if it has one." },
    { keys: ["Enter"], does: "Submits the form it's in." },
  ],
  accessibility: [
    "Named by its FieldLabel, or by aria-label when it stands alone.",
    "The edge measures 3:1 or better against the surface, so the field can be found by its edge alone.",
    "On touch screens the text is 16px, so phones don't zoom in on focus.",
    "Focus shows on every focus, from the pointer too: the ring sits on the edge.",
  ],
  rules: [
    { rule: "A line of text is always the Input, never a raw text <input>, once the project has it.", checkedBy: 21 },
    { rule: "Every Input has a FieldLabel, or aria-label when it stands alone." },
    { rule: "className is for placement only (margin, width, flex); never colour, size, padding, corners or type. Choose a size.", checkedBy: 22 },
    { rule: "Hand icons over as elements, icon={<Search />}, never as bare icons.", checkedBy: 10 },
  ],
  related: [
    { name: "Field", when: "Its label, hint and errors" },
    { name: "Button", when: "The form's submit, and the action inside a field" },
  ],
  preview: {
    controls: [
      {
        key: "size",
        name: "Size",
        options: [
          { value: "sm", label: "Small", explain: "32px, for dense forms and toolbars." },
          { value: "md", label: "Medium", explain: "40px, the default: a medium button's height, so they line up in a row." },
          { value: "lg", label: "Large", explain: "48px, with 16px text, for a form a screen is about." },
        ],
      },
      {
        key: "inside",
        name: "Inside",
        options: [
          { value: "none", label: "Nothing", explain: "Just the text. Most fields are this." },
          { value: "icon", label: "An icon", short: "Icon", explain: "icon: before the text, in tertiary, for a search." },
          { value: "prefix", label: "A prefix", short: "Prefix", explain: "prefix: text inside, before what's typed. It isn't sent with the value." },
          { value: "suffix", label: "A suffix", short: "Suffix", explain: "suffix: text inside, after what's typed: a unit." },
          { value: "action", label: "An action", short: "Action", explain: "action: one ghost xs icon Button at the end. This one clears the field." },
          { value: "password", label: "A password", short: "Password", explain: "type=password brings its own button to show and hide what's typed." },
        ],
      },
      {
        key: "state",
        name: "State",
        options: [
          { value: "rest", label: "Rest", explain: "It's live: type in it. The ring shows on any focus, from the pointer too." },
          { value: "hover", label: "Hover", explain: "The edge brightens. Nothing moves." },
          { value: "focus", label: "Focus", explain: "The ring sits on the edge itself, at once, with no gap." },
          {
            value: "readonly",
            label: "Read-only",
            short: "Read",
            explain: "readOnly: shown and selectable, but it can't be changed. No fill, a quieter edge.",
          },
          { value: "disabled", label: "Disabled", explain: "It can't be used: no fill, dimmed text, and it leaves the tab order." },
        ],
      },
    ],
    start: { size: "md", inside: "icon", state: "rest" },
    tools: {
      slow: "Quarter speed. Point at the field: its edge brightens in 150ms. The ring has no motion: it's there at once.",
      reduced: "For people who ask for less movement. Nothing changes: a field only changes colour.",
      taps: "The whole field takes a tap. An action's button has its own 44px tap area.",
    },
  },
  usage:
    'import { Field, FieldLabel } from "@/components/ui/field"\nimport { Input } from "@/components/ui/input"\n\n<Field name="name">\n  <FieldLabel>Name</FieldLabel>\n  <Input required autoComplete="name" />\n</Field>',
  apiNote: "Anything else passes to the <input>: type, required, minLength, pattern, value, onChange, autoComplete, placeholder…",
  contrast: [
    { label: "Text", fg: "fg-default", on: ["surface-2"], needs: 4.5 },
    { label: "Placeholder, icon, prefix and suffix", fg: "fg-tertiary", on: ["surface-2"], needs: 4.5 },
    { label: "Edge", fg: "line-strong", needs: 3 },
    { label: "Focus ring", fg: "line-focus", needs: 3 },
    { label: "Invalid edge and ring", fg: "line-danger", needs: 3 },
    { label: "Disabled text", fg: "fg-disabled", needs: null },
  ],
  notLike: [
    "It's not shadcn's Input with a Label beside it: put it in a Field with a FieldLabel (see field.md).",
    'Icons, text and actions go inside through props: icon={<Search />}, prefix="https://", suffix="kg", action={<Button variant="ghost" size="xs" … />}. There\'s no InputGroup.',
    'type="password" brings its own show and hide button. Don\'t add one.',
    "Sizes are sm, md (the default) and lg, matching the Button's. size is not the HTML attribute.",
    "Don't style its focus, border or error yourself: the frame does it, and takes the danger colour while the field is invalid.",
  ],
  examples: [
    {
      title: "A search box with its button: an icon, a clear action and no visible label",
      code: `"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function OrderSearch({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = useState("");
  return (
    <form
      role="search"
      className="flex gap-related"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(query);
      }}
    >
      <Input
        type="search"
        aria-label="Search orders"
        icon={<Search />}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        action={query ? <Button variant="ghost" size="xs" icon={<X />} label="Clear search" onClick={() => setQuery("")} /> : undefined}
      />
      <Button type="submit">Search</Button>
    </form>
  );
}`,
    },
    {
      title: "A value to copy: read-only, with an action at its end",
      code: `"use client";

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
}`,
    },
  ],
  morph: ["Solid fill with an edge, or see-through", "Corner radius", "Focus ring on the edge or with a gap"],
};
