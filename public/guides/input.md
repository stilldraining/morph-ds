# Input

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

One line of text: a name, an email address, a search.

Also called: text field, text input, textbox, search box, email field, password field. Use it to: take one line of text; search; enter an email address or a password.

Version 0.1.0, stamp `10cfa14e`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- It's not shadcn's Input with a Label beside it: put it in a Field with a FieldLabel (see field.md).
- Icons, text and actions go inside through props: icon={<Search />}, prefix="https://", suffix="kg", action={<Button variant="ghost" size="xs" … />}. There's no InputGroup.
- type="password" brings its own show and hide button. Don't add one.
- Sizes are sm, md (the default) and lg, matching the Button's. size is not the HTML attribute.
- Don't style its focus, border or error yourself: the frame does it, and takes the danger colour while the field is invalid.

## Rules

- A line of text is always the Input, never a raw text <input>, once the project has it. The rule check enforces it (rule 21).
- Every Input has a FieldLabel, or aria-label when it stands alone.
- className is for placement only (margin, width, flex); never colour, size, padding, corners or type. Choose a size. The rule check enforces it (rule 22).
- Hand icons over as elements, icon={<Search />}, never as bare icons. The rule check enforces it (rule 10).

## Use

```tsx
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field name="name">
  <FieldLabel>Name</FieldLabel>
  <Input required autoComplete="name" />
</Field>
```

## Examples

### A search box with its button: an icon, a clear action and no visible label

```tsx
"use client";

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

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | The control height: sm 32, md 40 (the default), lg 48, matching the Button's sizes. |
| `icon` | `IconElement` |  | An icon before the text, as an element. Example: `<Search />`. |
| `prefix` | `string` |  | Text shown inside the field, before what's typed: "https://". |
| `suffix` | `string` |  | Text shown inside the field, after what's typed: "kg". |
| `action` | `React.ReactElement` |  | One action at the end: a ghost xs icon Button, such as Clear. A password field brings its own. Example: `<Button variant="ghost" size="xs" icon={<X />} label="Clear" />`. |

Anything else passes to the <input>: type, required, minLength, pattern, value, onChange, autoComplete, placeholder…

## Built in; don't rebuild

- Named by its FieldLabel, or by aria-label when it stands alone.
- The edge measures 3:1 or better against the surface, so the field can be found by its edge alone.
- On touch screens the text is 16px, so phones don't zoom in on focus.
- Focus shows on every focus, from the pointer too: the ring sits on the edge.
- Keys: Tab: moves into the field and shows the focus ring; Tab again reaches its action, if it has one; Enter: submits the form it's in.
- Motion: the edge and fill change colour (hover, invalid, disabled); appears on the edge at once, in the danger colour while the field is invalid (focus). With reduced motion: nothing changes: it only changes colour. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.
- Contrast meets WCAG 2.2 AA in every state, on every surface, in both of the system's (dark) themes; the closest is edge at 3.37:1 against 3:1. Don't change its colours.

## Related

- Field (`@/components/ui/field`, guide `field.md`): its label, hint and errors.
- Button (`@/components/ui/button`, guide `button.md`): the form's submit, and the action inside a field.

Use something else:

- One choice out of a few: Segmented control.
- Several lines of text: Textarea, which is planned; until then, a plain <textarea> in a Field, styled like the Input.
- One choice out of many: Select, which is planned; until then, a Menu of radio items whose trigger shows the current choice.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add input
```

It brings the theme and `lib/cn.ts`, `components/ui/icon.tsx`, `components/ui/button.tsx`, `lib/motion.ts`, `lib/motion-tokens.ts`, `components/ui/field.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `@base-ui/react@1.9.0`, `lucide-react@1.50.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, `motion@14.0.0`, then copy `components/ui/input.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-06): First version, before the first release.
