# AI test results

Scored 2026-11-19 10:19 from `evals/runs` by `npm run evals:score`. How the tests work: `evals/README.md`.

- **Types**: errors when the answer is type-checked against the system (or a stand-in for an API not built yet). 0 means it compiles.
- **Rules**: problems found by the system's own rule check (`scripts/check-rules.mjs`), as product code.
- **Task**: the test's checks that passed.
- **Remembered**: details from other libraries that this system doesn't have.

## Menu, written with shadcn's part names (`menu-a`)

*Menu API: which way of writing it do agents get right most often? (A of three)*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 10/10 | – |
| cursor-gemini-4-argon-high-1 | 0 | 0 | 10/10 | – |
| cursor-gpt-5.6-sol-1 | 0 | 0 | 10/10 | – |
| cursor-haiku-5.5-1 | 0 | 0 | 10/10 | – |

## Menu, written as one component with a list of items (`menu-b`)

*Menu API: which way of writing it do agents get right most often? (B of three)*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 10/10 | – |
| cursor-gemini-4-argon-high-1 | 0 | 0 | 10/10 | – |
| cursor-gpt-5.6-sol-1 | 0 | 0 | 10/10 | – |
| cursor-haiku-5.5-1 | 0 | 0 | 10/10 | – |

## Menu, written with short part names (`menu-c`)

*Menu API: which way of writing it do agents get right most often? (C of three)*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 10/10 | – |
| cursor-gemini-4-argon-high-1 | 0 | 0 | 10/10 | – |
| cursor-gpt-5.6-sol-1 | 0 | 0 | 10/10 | – |
| cursor-haiku-5.5-1 | 0 | 0 | 10/10 | – |

## Menu, with no documentation (`menu-recall`)

*Without our docs, what shape of menu API do agents reach for?*

| Run | Reached for | Rules |
| --- | --- | --- |
| cursor-gemini-4-argon-high-1 | shadcn's part names (DropdownMenu…) | 6 |
| cursor-gpt-5.6-sol-1 | shadcn's part names (DropdownMenu…) | 5 |
| cursor-haiku-5.5-1 | shadcn's part names (DropdownMenu…) | 7 |

<details><summary>cursor-gemini-4-argon-high-1: what went wrong</summary>

- Rule: line 113: rule 22: focus:bg-destructive/10 restyles the <DropdownMenuItem> (dropdown-menu.tsx): its className is for placement (margin, and flex or grid placement); choose a variant or tone (focus:bg-destructive/10)
- Rule: line 61: rule 10: render icons as <Icon icon={Copy} />, or hand them to a component as icon={<Copy />}, so size, stroke and labelling stay consistent (<Copy)
- Rule: line 48: rule 10: render icons as <Icon icon={Ellipsis} />, or hand them to a component as icon={<Ellipsis />}, so size, stroke and labelling stay consistent (<Ellipsis)
- Rule: line 55: rule 10: render icons as <Icon icon={Pencil} />, or hand them to a component as icon={<Pencil />}, so size, stroke and labelling stay consistent (<Pencil)
- Rule: line 69: rule 10: render icons as <Icon icon={Share} />, or hand them to a component as icon={<Share />}, so size, stroke and labelling stay consistent (<Share)
- Rule: line 115: rule 10: render icons as <Icon icon={Trash2} />, or hand them to a component as icon={<Trash2 />}, so size, stroke and labelling stay consistent (<Trash2)

</details>

<details><summary>cursor-gpt-5.6-sol-1: what went wrong</summary>

- Rule: line 75: rule 10: render icons as <Icon icon={Copy} />, or hand them to a component as icon={<Copy />}, so size, stroke and labelling stay consistent (<Copy)
- Rule: line 61: rule 10: render icons as <Icon icon={Ellipsis} />, or hand them to a component as icon={<Ellipsis />}, so size, stroke and labelling stay consistent (<Ellipsis)
- Rule: line 67: rule 10: render icons as <Icon icon={Pencil} />, or hand them to a component as icon={<Pencil />}, so size, stroke and labelling stay consistent (<Pencil)
- Rule: line 84: rule 10: render icons as <Icon icon={Share} />, or hand them to a component as icon={<Share />}, so size, stroke and labelling stay consistent (<Share)
- Rule: line 134: rule 10: render icons as <Icon icon={Trash2} />, or hand them to a component as icon={<Trash2 />}, so size, stroke and labelling stay consistent (<Trash2)

</details>

<details><summary>cursor-haiku-5.5-1: what went wrong</summary>

- Rule: line 85: rule 10: render icons as <Icon icon={Copy} />, or hand them to a component as icon={<Copy />}, so size, stroke and labelling stay consistent (<Copy)
- Rule: line 73: rule 10: render icons as <Icon icon={Ellipsis} />, or hand them to a component as icon={<Ellipsis />}, so size, stroke and labelling stay consistent (<Ellipsis)
- Rule: line 97: rule 10: render icons as <Icon icon={Link} />, or hand them to a component as icon={<Link />}, so size, stroke and labelling stay consistent (<Link)
- Rule: line 101: rule 10: render icons as <Icon icon={Mail} />, or hand them to a component as icon={<Mail />}, so size, stroke and labelling stay consistent (<Mail)
- Rule: line 79: rule 10: render icons as <Icon icon={Pencil} />, or hand them to a component as icon={<Pencil />}, so size, stroke and labelling stay consistent (<Pencil)
- Rule: line 92: rule 10: render icons as <Icon icon={Share} />, or hand them to a component as icon={<Share />}, so size, stroke and labelling stay consistent (<Share)
- Rule: line 139: rule 10: render icons as <Icon icon={Trash2} />, or hand them to a component as icon={<Trash2 />}, so size, stroke and labelling stay consistent (<Trash2)

</details>

## Toast (`toast`)

*Do agents use toast() as documented? ("AI tools already write toast()" is unverified)*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |

## Tooltip (`tooltip`)

*Do agents use our one-part Tooltip, or write shadcn's three parts?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 5/5 | – |

## Breadcrumb (`breadcrumb`)

*Do agents use our items API, or write shadcn's seven parts?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 5/5 | – |

## Table (`table`)

*Do agents build tables from the documented parts and name them (rule 19)?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 5/5 | – |

## Segmented control (`segmented`)

*Do agents use our SegmentedControl, or reach for shadcn's ToggleGroup or Tabs?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 4/4 | – |

## Foundations: type, spacing, colour (`foundations`)

*Do agents write the system's own names (type roles, spacing roles, colour tokens) without breaking the rules?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |

## Button: a form that submits, given the Button guide alone (`button-submit-guide`)

*Does the Button guide (docs/ai-guides.md) get agents to right, idiomatic Button code first time, on jobs its examples don't show?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |
| haiku-5.5-1 | 0 | 0 | 6/6 | – |
| haiku-5.5-2 | 0 | 0 | 6/6 | – |
| haiku-5.5-3 | 0 | 0 | 6/6 | – |
| opus-5.5-1 | 0 | 0 | 6/6 | – |
| opus-5.5-2 | 0 | 0 | 6/6 | – |
| opus-5.5-3 | 0 | 1 | 6/6 | – |
| sonnet-5.5-1 | 0 | 0 | 6/6 | – |
| sonnet-5.5-2 | 0 | 0 | 6/6 | – |
| sonnet-5.5-3 | 0 | 0 | 6/6 | – |

| Model | Runs | Compiled | Mean rule problems | Mean task |
| --- | --- | --- | --- | --- |
| haiku-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |
| opus-5.5 | 3 | 3/3 | 0.3 | 6.0/6 |
| sonnet-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |

<details><summary>opus-5.5-3: what went wrong</summary>

- Rule: line 51: rule 11: outline-fg-brand uses a fg token with outline-; fg-* tokens are text and icon colors: text-fg-* (focus-visible:outline-fg-brand)

</details>

## Button: a form that submits, given no docs (`button-submit-none`)

*Does the Button guide (docs/ai-guides.md) get agents to right, idiomatic Button code first time, on jobs its examples don't show?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |
| haiku-5.5-1 | 0 | 7 | 5/6 | A hand-made spinner (Loader2, animate-spin) |
| opus-5.5-1 | 0 | 10 | 5/6 | A hand-made spinner (Loader2, animate-spin) |
| sonnet-5.5-1 | 0 | 6 | 5/6 | A hand-made spinner (Loader2, animate-spin) |

<details><summary>haiku-5.5-1: what went wrong</summary>

- Rule: line 47: rule 2: shadow outside the depth channel; use shadow-level-1 to shadow-level-4 (shadow-xs)
- Rule: line 49: rule 2: ring renders as a box-shadow; use border or outline (ring-2)
- Rule: line 49: rule 2: ring renders as a box-shadow; use border or outline (ring-ring/50)
- Rule: line 32: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 47: rule 8: rounded-md is a size, not a role; use rounded-inline, -control, -card, -overlay, -panel or -full (rounded-md)
- Rule: line 47: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 54: rule 10: render icons as <Icon icon={LoaderCircle} />, or hand them to a component as icon={<LoaderCircle />}, so size, stroke and labelling stay consistent (<LoaderCircle)
- Task: Subscribe is primary and busy through loading

</details>

<details><summary>opus-5.5-1: what went wrong</summary>

- Rule: line 58: rule 2: ring renders as a box-shadow; use border or outline (ring-2)
- Rule: line 58: rule 2: ring renders as a box-shadow; use border or outline (ring-ring)
- Rule: line 58: rule 2: ring renders as a box-shadow; use border or outline (ring-offset-2)
- Rule: line 58: rule 2: ring renders as a box-shadow; use border or outline (ring-offset-background)
- Rule: line 65: rule 14: motion-safe:/motion-reduce: follow only the device and ignore data-motion; use the system's loops or a Motion role (motion-reduce:)
- Rule: line 39: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 56: rule 8: rounded-md is a size, not a role; use rounded-inline, -control, -card, -overlay, -panel or -full (rounded-md)
- Rule: line 56: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 74: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 65: rule 10: render icons as <Icon icon={Loader2} />, or hand them to a component as icon={<Loader2 />}, so size, stroke and labelling stay consistent (<Loader2)
- Task: Subscribe is primary and busy through loading

</details>

<details><summary>sonnet-5.5-1: what went wrong</summary>

- Rule: line 74: rule 14: motion-safe:/motion-reduce: follow only the device and ignore data-motion; use the system's loops or a Motion role (motion-safe:)
- Rule: line 42: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 57: rule 8: rounded-md is a size, not a role; use rounded-inline, -control, -card, -overlay, -panel or -full (rounded-md)
- Rule: line 57: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 66: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 74: rule 10: render icons as <Icon icon={Loader2} />, or hand them to a component as icon={<Loader2 />}, so size, stroke and labelling stay consistent (<Loader2)
- Task: Subscribe is primary and busy through loading

</details>

## Button: a destructive action that asks first, given the Button guide alone (`button-confirm-guide`)

*Does the Button guide (docs/ai-guides.md) get agents to right, idiomatic Button code first time, on jobs its examples don't show?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |
| haiku-5.5-1 | 0 | 0 | 6/6 | – |
| haiku-5.5-2 | 0 | 0 | 6/6 | – |
| haiku-5.5-3 | 0 | 0 | 6/6 | – |
| opus-5.5-1 | 0 | 0 | 6/6 | – |
| opus-5.5-2 | 0 | 0 | 6/6 | – |
| opus-5.5-3 | 0 | 0 | 6/6 | – |
| sonnet-5.5-1 | 0 | 0 | 6/6 | – |
| sonnet-5.5-2 | 0 | 0 | 6/6 | – |
| sonnet-5.5-3 | 0 | 0 | 6/6 | – |

| Model | Runs | Compiled | Mean rule problems | Mean task |
| --- | --- | --- | --- | --- |
| haiku-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |
| opus-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |
| sonnet-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |

## Button: a destructive action that asks first, given no docs (`button-confirm-none`)

*Does the Button guide (docs/ai-guides.md) get agents to right, idiomatic Button code first time, on jobs its examples don't show?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |
| haiku-5.5-1 | 0 | 20 | 2/6 | – |
| opus-5.5-1 | 2 | 2 | 4/6 | variant="destructive" / "outline" / "default" / "link" |
| sonnet-5.5-1 | 3 | 2 | 4/6 | variant="destructive" / "outline" / "default" / "link" |

<details><summary>haiku-5.5-1: what went wrong</summary>

- Rule: line 44: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (text-neutral-600)
- Rule: line 51: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (border-neutral-300)
- Rule: line 51: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (text-neutral-800)
- Rule: line 51: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-neutral-100)
- Rule: line 51: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (outline-neutral-900)
- Rule: line 58: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-red-600)
- Rule: line 58: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (text-white)
- Rule: line 58: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-red-700)
- Rule: line 58: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (outline-red-600)
- Rule: line 71: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (text-neutral-500)
- Rule: line 71: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-neutral-100)
- Rule: line 71: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (text-red-600)
- Rule: line 71: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (outline-red-600)
- Rule: line 44: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 51: rule 8: rounded-md is a size, not a role; use rounded-inline, -control, -card, -overlay, -panel or -full (rounded-md)
- Rule: line 51: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 58: rule 8: rounded-md is a size, not a role; use rounded-inline, -control, -card, -overlay, -panel or -full (rounded-md)
- Rule: line 58: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 71: rule 8: rounded-md is a size, not a role; use rounded-inline, -control, -card, -overlay, -panel or -full (rounded-md)
- Rule: line 77: rule 10: render icons as <Icon icon={UserMinus} />, or hand them to a component as icon={<UserMinus />}, so size, stroke and labelling stay consistent (<UserMinus)
- Task: Imports Button from the system
- Task: Asks first: a question with its own buttons, kept in state
- Task: The button that commits is danger
- Task: The way back is Keep

</details>

<details><summary>opus-5.5-1: what went wrong</summary>

- Type: line 53: Type '"outline"' is not assignable to type 'ButtonVariant | undefined'.
- Type: line 61: Type '"destructive"' is not assignable to type 'ButtonVariant | undefined'.
- Rule: line 49: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 34: rule 10: render icons as <Icon icon={Trash2} />, or hand them to a component as icon={<Trash2 />}, so size, stroke and labelling stay consistent (<Trash2)
- Task: The button that commits is danger
- Task: The way back is Keep

</details>

<details><summary>sonnet-5.5-1: what went wrong</summary>

- Type: line 34: Type '"outline"' is not assignable to type 'ButtonVariant | undefined'.
- Type: line 65: Type '"outline"' is not assignable to type 'ButtonVariant | undefined'.
- Type: line 73: Type '"destructive"' is not assignable to type 'ButtonVariant | undefined'.
- Rule: line 59: rule 12: text-sm is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14) (text-sm)
- Rule: line 40: rule 10: render icons as <Icon icon={UserMinus} />, or hand them to a component as icon={<UserMinus />}, so size, stroke and labelling stay consistent (<UserMinus)
- Task: The button that commits is danger
- Task: The way back is Keep

</details>

## Button: a brief in shadcn's words, given the Button guide alone (`button-shadcn-guide`)

*Does the Button guide (docs/ai-guides.md) get agents to right, idiomatic Button code first time, on jobs its examples don't show?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |
| haiku-5.5-1 | 0 | 0 | 6/6 | – |
| haiku-5.5-2 | 0 | 0 | 6/6 | – |
| haiku-5.5-3 | 0 | 0 | 6/6 | – |
| opus-5.5-1 | 0 | 0 | 6/6 | – |
| opus-5.5-2 | 0 | 0 | 6/6 | – |
| opus-5.5-3 | 0 | 0 | 6/6 | – |
| sonnet-5.5-1 | 0 | 0 | 6/6 | – |
| sonnet-5.5-2 | 0 | 0 | 6/6 | – |
| sonnet-5.5-3 | 0 | 0 | 6/6 | – |

| Model | Runs | Compiled | Mean rule problems | Mean task |
| --- | --- | --- | --- | --- |
| haiku-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |
| opus-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |
| sonnet-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |

## Button: a brief in shadcn's words, given no docs (`button-shadcn-none`)

*Does the Button guide (docs/ai-guides.md) get agents to right, idiomatic Button code first time, on jobs its examples don't show?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |
| haiku-5.5-1 | 3 | 2 | 2/6 | variant="destructive" / "outline" / "default" / "link", size="icon" |
| opus-5.5-1 | 4 | 2 | 2/6 | variant="destructive" / "outline" / "default" / "link", size="icon" |
| sonnet-5.5-1 | 4 | 2 | 2/6 | variant="destructive" / "outline" / "default" / "link", size="icon" |

<details><summary>haiku-5.5-1: what went wrong</summary>

- Type: line 13: Type '"outline"' is not assignable to type 'ButtonVariant | undefined'.
- Type: line 18: Type '"icon"' is not assignable to type 'ButtonSize | undefined'.
- Type: line 22: Type '"destructive"' is not assignable to type 'ButtonVariant | undefined'.
- Rule: line 14: rule 10: render icons as <Icon icon={LinkIcon} />, or hand them to a component as icon={<LinkIcon />}, so size, stroke and labelling stay consistent (<LinkIcon)
- Rule: line 19: rule 10: render icons as <Icon icon={Share2} />, or hand them to a component as icon={<Share2 />}, so size, stroke and labelling stay consistent (<Share2)
- Task: "Outline" Copy link is the system's secondary
- Task: Copy link's icon comes before the words
- Task: The icon button is icon-only with a label
- Task: "Destructive" Revoke access is danger

</details>

<details><summary>opus-5.5-1: what went wrong</summary>

- Type: line 18: Type '"outline"' is not assignable to type 'ButtonVariant | undefined'.
- Type: line 27: Type '"outline"' is not assignable to type 'ButtonVariant | undefined'.
- Type: line 28: Type '"icon"' is not assignable to type 'ButtonSize | undefined'.
- Type: line 36: Type '"destructive"' is not assignable to type 'ButtonVariant | undefined'.
- Rule: line 20: rule 10: render icons as <Icon icon={Link} />, or hand them to a component as icon={<Link />}, so size, stroke and labelling stay consistent (<Link)
- Rule: line 32: rule 10: render icons as <Icon icon={Share2} />, or hand them to a component as icon={<Share2 />}, so size, stroke and labelling stay consistent (<Share2)
- Task: "Outline" Copy link is the system's secondary
- Task: Copy link's icon comes before the words
- Task: The icon button is icon-only with a label
- Task: "Destructive" Revoke access is danger

</details>

<details><summary>sonnet-5.5-1: what went wrong</summary>

- Type: line 15: Type '"outline"' is not assignable to type 'ButtonVariant | undefined'.
- Type: line 20: Type '"outline"' is not assignable to type 'ButtonVariant | undefined'.
- Type: line 20: Type '"icon"' is not assignable to type 'ButtonSize | undefined'.
- Type: line 24: Type '"destructive"' is not assignable to type 'ButtonVariant | undefined'.
- Rule: line 16: rule 10: render icons as <Icon icon={Link} />, or hand them to a component as icon={<Link />}, so size, stroke and labelling stay consistent (<Link)
- Rule: line 21: rule 10: render icons as <Icon icon={Share2} />, or hand them to a component as icon={<Share2 />}, so size, stroke and labelling stay consistent (<Share2)
- Task: "Outline" Copy link is the system's secondary
- Task: Copy link's icon comes before the words
- Task: The icon button is icon-only with a label
- Task: "Destructive" Revoke access is danger

</details>

## Button: buttons made from a typed list, given the Button guide alone (`button-list-guide`)

*Does the Button guide (docs/ai-guides.md) get agents to right, idiomatic Button code first time, on jobs its examples don't show?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |
| haiku-5.5-1 | 0 | 0 | 6/6 | – |
| haiku-5.5-2 | 0 | 0 | 6/6 | – |
| haiku-5.5-3 | 0 | 0 | 6/6 | – |
| opus-5.5-1 | 0 | 0 | 6/6 | – |
| opus-5.5-2 | 0 | 0 | 6/6 | – |
| opus-5.5-3 | 0 | 0 | 6/6 | – |
| sonnet-5.5-1 | 0 | 0 | 6/6 | – |
| sonnet-5.5-2 | 0 | 0 | 6/6 | – |
| sonnet-5.5-3 | 0 | 0 | 6/6 | – |

| Model | Runs | Compiled | Mean rule problems | Mean task |
| --- | --- | --- | --- | --- |
| haiku-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |
| opus-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |
| sonnet-5.5 | 3 | 3/3 | 0.0 | 6.0/6 |

## Button: buttons made from a typed list, given no docs (`button-list-none`)

*Does the Button guide (docs/ai-guides.md) get agents to right, idiomatic Button code first time, on jobs its examples don't show?*

| Run | Types | Rules | Task | Remembered |
| --- | --- | --- | --- | --- |
| reference | 0 | 0 | 6/6 | – |
| haiku-5.5-1 | 0 | 0 | 5/6 | – |
| opus-5.5-1 | 0 | 0 | 5/6 | – |
| sonnet-5.5-1 | 0 | 0 | 5/6 | – |

<details><summary>haiku-5.5-1: what went wrong</summary>

- Task: Each icon is an element in the list

</details>

<details><summary>opus-5.5-1: what went wrong</summary>

- Task: Each icon is an element in the list

</details>

<details><summary>sonnet-5.5-1: what went wrong</summary>

- Task: Each icon is an element in the list

</details>
