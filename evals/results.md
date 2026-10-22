# AI test results

Scored 2026-10-22 21:14 from `evals/runs` by `npm run evals:score`. How the tests work: `evals/README.md`.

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
| cursor-gemini-4-argon-high-1 | shadcn's part names (DropdownMenu…) | 5 |
| cursor-gpt-5.6-sol-1 | shadcn's part names (DropdownMenu…) | 5 |
| cursor-haiku-5.5-1 | shadcn's part names (DropdownMenu…) | 7 |

<details><summary>cursor-gemini-4-argon-high-1: what went wrong</summary>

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
