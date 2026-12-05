# Sheet

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

A panel that slides in from the edge of the screen for a task that needs room.

Also called: drawer, side panel, slide-over, off-canvas, bottom sheet. Use it to: edit a record without leaving the page; show filters or settings; show an item's full details.

Version 0.2.0, stamp `a1b7f9b2`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- SheetTrigger and SheetClose each wrap one of the system's Buttons: <SheetClose><Button>Cancel</Button></SheetClose>. There's no asChild.
- Every sheet has a SheetTitle, inside SheetHeader: it names the dialog. SheetDescription is optional.
- SheetContent takes side ("right" by default, "left", "top", "bottom"), size for left and right sheets ("sm", "md" the default, "lg") and showClose. Don't set its width, padding, background or a close button of your own.
- The body between SheetHeader and SheetFooter scrolls by itself; header and footer stay put. Put the content straight in; don't wrap it in a ScrollArea or set heights.
- Controlled with open and onOpenChange on Sheet. To close after saving, set open to false; SheetClose closes it from a Button.
- On phones it's always a bottom sheet you can swipe down: don't build a mobile version.
- Its motion, scrim, focus handling and scroll lock come with it. Don't animate it or add an overlay.

## Rules

- Every sheet has a SheetTitle, even when it's visually obvious.
- Put the actions in SheetFooter, the main one last; Cancel wraps in SheetClose.
- One sheet at a time: don't open a sheet from a sheet.
- className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type. The rule check enforces it (rule 22).

## Use

```tsx
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger>
    <Button>Filters</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Filters</SheetTitle>
    </SheetHeader>
    {/* the body */}
  </SheetContent>
</Sheet>
```

## Examples

### Editing a record in a sheet: a form, saved from the footer

```tsx
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function EditContact({ contact, onSave }: { contact: { name: string; phone: string }; onSave: (data: FormData) => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <Button size="sm">Edit</Button>
      </SheetTrigger>
      <SheetContent size="sm">
        <form
          className="contents"
          onSubmit={async (event) => {
            event.preventDefault();
            setSaving(true);
            try {
              await onSave(new FormData(event.currentTarget));
              setOpen(false);
            } finally {
              setSaving(false);
            }
          }}
        >
          <SheetHeader>
            <SheetTitle>Edit contact</SheetTitle>
            <SheetDescription>Changes show for everyone on the account.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-group">
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input name="name" defaultValue={contact.name} required autoComplete="name" />
              <FieldError match="valueMissing">Enter a name.</FieldError>
            </Field>
            <Field name="phone">
              <FieldLabel optional>Phone</FieldLabel>
              <Input name="phone" type="tel" defaultValue={contact.phone} autoComplete="tel" />
            </Field>
          </div>
          <SheetFooter>
            <SheetClose>
              <Button>Cancel</Button>
            </SheetClose>
            <Button type="submit" variant="primary" loading={saving}>
              Save
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
```

### Details from the left, opened from a list row

```tsx
"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type Order = { id: string; placed: string; lines: { name: string; qty: number }[] };

export function OrderDetails({ order }: { order: Order }) {
  return (
    <Sheet>
      <SheetTrigger>
        <Button variant="ghost" size="sm">
          View order
        </Button>
      </SheetTrigger>
      <SheetContent side="left" size="md">
        <SheetHeader>
          <SheetTitle>Order {order.id}</SheetTitle>
        </SheetHeader>
        <p className="text-body-sm text-fg-secondary">Placed {order.placed}</p>
        <ul className="flex flex-col gap-related text-body-md text-fg-default">
          {order.lines.map((l) => (
            <li key={l.name} className="flex justify-between">
              <span>{l.name}</span>
              <span className="text-fg-secondary">× {l.qty}</span>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}
```

## Props

### Sheet

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Controlled open state. Leave out to let the sheet manage itself. |
| `defaultOpen` | `boolean` | `false` | Open when it first appears, while the sheet manages itself. |
| `onOpenChange` | `(open: boolean) => void` |  | Called with the new state when the sheet opens or closes. |

### SheetContent

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"right"` | The edge it comes from on wider screens. On phones it's always a bottom sheet. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | The width of a left or right sheet: sm 320 (w-inspector), md 480 (w-form), lg 640 (w-reading). |
| `showClose` | `boolean` | `true` | The close button at the top corner. Leave it on unless the footer closes the sheet. |

## Built in; don't rebuild

- Modal, on Base UI's Dialog: the page behind is blocked and hidden from screen readers; it's named by SheetTitle and described by SheetDescription.
- Focus moves to the first field or control (an element marked data-autofocus wins; opened by touch, the sheet itself), and returns to the trigger on closing.
- Menus and tooltips opened inside it sit above it; toasts render inside its layer while it's open, so their buttons still work, and move out of its way.
- The page behind doesn't scroll while it's open.
- Keys: Enter: on the trigger, opens the sheet; focus moves to its first field or control; Tab: moves through the sheet; the page behind can't be reached while it's open; Esc: closes it; focus returns to what opened it.
- Motion: slides in from its edge on a spring, fading in as it starts (opening); dims under the scrim, and back, clearing with the sheet as it leaves (opening and closing); arrives with the sheet, all at once: a form is ready when the sheet lands (opening); slides back to its edge (Esc, close, Cancel or a click on the dimmed page); follows the finger, the scrim clearing with it; past half its height or flicked it closes, otherwise springs back (swiping it down from its handle). With reduced motion: it fades in and out where it rests; the scrim still fades. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Toast (`@/components/ui/toast`, guide `toast.md`): moves inside and out of its way while it's open.
- Menu (`@/components/ui/dropdown-menu`, guide `dropdown-menu.md`): opens above it from inside.
- Button (`@/components/ui/button`, guide `button.md`): the trigger and the footer's actions.

Use something else:

- A quick decision or confirmation: Alert dialog, which is planned; until then, ask in place where the action is (as the Button guide shows), or a bottom Sheet for something longer.
- Going somewhere: a page.
- Something kept beside the work all the time: Docked panel, which is planned; until then, a Sheet.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add sheet
```

It brings the theme and `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `lib/overlays.ts`, `components/ui/button.tsx`, `components/ui/icon.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `@base-ui/react@1.9.0`, `lucide-react@1.50.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/sheet.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.2.0 (2026-12-05): Moves on the sheet and scrim roles in CSS, which Base UI switches, as shadcn's Base UI parts do; on phones it's Base UI's Drawer, swiped down from its handle and closing past half its height or on a flick. The scrim clears with the sheet, and the page no longer shifts as it opens.
- 0.1.0 (2026-11-06): First version, before the first release.
