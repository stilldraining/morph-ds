# Segmented control

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

One choice out of a few, all visible at once, that takes effect immediately.

Also called: segmented button, toggle group, button toggle, view switcher. Use it to: switch between a few views; choose one of two to five options that take effect at once.

Version 0.1.0, stamp `175cb776`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- One component fed an options list, not ToggleGroup and ToggleGroupItem, and not Tabs: <SegmentedControl options={[{ value, label }]} />.
- label is required: it names the group for screen readers. Every option has a label too, even an icon-only one (iconOnly: true), which reads it out.
- It's controlled: value and onValueChange, with the option values' own type. There's no type="single" or "multiple": it's always one choice.
- An option's icon is an element (icon: <LayoutGrid />). A short label can carry spokenLabel: { value: "sm", label: "S", spokenLabel: "Small" }.
- size is sm (32, the default), md or lg, matching Buttons of the same size. Its track, pill and motion come with it: don't style the chosen option.
- It's for a choice that takes effect at once, like a view or a filter. For switching between panels of content, it changes what you render; there's no TabsContent.

## Rules

- Two to five options; more belongs in a select.
- Every group has a label; every icon-only option has a label.
- className is for placement only (margin, and flex or grid placement); never colour, width, corners, padding or type. Choose a size. The rule check enforces it (rule 22).

## Use

```tsx
import { SegmentedControl } from "@/components/ui/segmented-control"

<SegmentedControl
  label="Period"
  value={period}
  onValueChange={setPeriod}
  options={[
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
  ]}
/>
```

## Examples

### A chart's period, with the parent holding the choice

```tsx
"use client";

import { SegmentedControl } from "@/components/ui/segmented-control";

export type Range = "7d" | "30d" | "90d";

export function RangePicker({ range, onRangeChange }: { range: Range; onRangeChange: (range: Range) => void }) {
  return (
    <SegmentedControl
      label="Range"
      value={range}
      onValueChange={onRangeChange}
      options={[
        { value: "7d", label: "7 days" },
        { value: "30d", label: "30 days" },
        { value: "90d", label: "90 days" },
      ]}
    />
  );
}
```

### A toolbar's alignment: plain, icon-only, beside its buttons

```tsx
"use client";

import { useState } from "react";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

import { SegmentedControl } from "@/components/ui/segmented-control";

type Align = "left" | "center" | "right";

export function AlignTool() {
  const [align, setAlign] = useState<Align>("left");
  return (
    <SegmentedControl
      plain
      label="Text alignment"
      value={align}
      onValueChange={setAlign}
      options={[
        { value: "left", label: "Align left", icon: <AlignLeft />, iconOnly: true },
        { value: "center", label: "Align centre", icon: <AlignCenter />, iconOnly: true },
        { value: "right", label: "Align right", icon: <AlignRight />, iconOnly: true },
      ]}
    />
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | required | Names the group for screen readers: "Package manager". |
| `value` | `V` | required | The chosen option's value. Set it from onValueChange. |
| `onValueChange` | `(value: V) => void` | required | Called with the new value when an option is chosen. |
| `options` | `SegmentedControlOption<V>[]` | required | Two to five options. |
| `size` | `"sm" \| "md" \| "lg"` | `"sm"` | The control heights, matching Button: sm 32, md 40, lg 48. |
| `fullWidth` | `boolean` | `false` | Split the full width equally between the options. |
| `plain` | `boolean` | `false` | No track, for a toolbar whose own surface holds it. The options keep their size, so it is 4px shorter. |
| `disabled` | `boolean` | `false` | No option can be chosen. To turn off one option, set disabled on that option. |

## Built in; don't rebuild

- A radio group: screen readers hear "npm, radio button, 2 of 4, checked".
- The group needs a label; an icon-only option is read by its label.
- Unselected labels are secondary text (6.0:1 or more on the track); tertiary would fail from surface 3 up.
- Each option has the touch-sized tap area.
- Keys: Tab: moves into the group, onto the chosen option, and out again; ← + →: moves to the previous or next option and chooses it, wrapping round and skipping disabled ones; ↑ + ↓: the same as left and right.
- Motion: travels to the chosen option (shared layout) (choosing an option); secondary to default text (choosing, hover). With reduced motion: the pill jumps to the new choice; label colours still fade. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Button (`@/components/ui/button`, guide `button.md`): an action rather than a choice.
- Menu (`@/components/ui/dropdown-menu`, guide `dropdown-menu.md`): a choice among many.

Use something else:

- More than five options, or long labels: Select, which is planned; until then, a Menu of radio items whose trigger shows the current choice.
- Turning one thing on or off: Switch, which is planned; until then, a ghost toggle Button named for the setting.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add segmented-control
```

It brings the theme and `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `components/ui/icon.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `@base-ui/react@1.9.0`, `lucide-react@1.50.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/segmented-control.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-06): First version, before the first release.
