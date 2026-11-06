# Code block

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

Code people read and copy, coloured with the system's syntax tokens.

Also called: code snippet, pre, syntax highlighting, terminal command, copy code. Use it to: show code people read and copy; show an install command.

Version 0.1.0, stamp `71ea2477`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- CodeBlock is an async server component that colours code with Shiki on the server. Don't add a highlighter, a theme, a copy button or <pre><code> of your own; never pass a Shiki theme.
- Pass the code as the code prop, a string, not as children. lang is a Shiki language ("tsx" by default); title is the file name in the header.
- Install commands are commands={{ pnpm, npm, yarn, bun }}, one string each: the header switches between them. Don't build tabs for them.
- Code inside a sentence or a table cell is <Code>, a lozenge, not a CodeBlock and not a bare <code>. A key on the keyboard is Kbd.
- Under Next's cacheComponents, render it inside a "use cache" scope: Shiki reads the clock, which a prerender refuses outside a cache.

## Rules

- Give a file's code its file name as title; leave it out for a snippet, and the language shows.
- Highlight only the lines the text around it talks about.
- Install commands use commands, so the reader's package manager is remembered across the page.
- Colours come from the --code-* tokens; never pass a Shiki theme.

## Use

```tsx
import { Code, CodeBlock } from "@/components/ui/code-block"

<div className="flex flex-col gap-related">
  <CodeBlock code={source} lang="ts" title="lib/format.ts" />
  <p>Call <Code>formatBytes()</Code> with a number of bytes.</p>
</div>
```

## Examples

### A file with the changed lines marked

```tsx
import { CodeBlock } from "@/components/ui/code-block";

const source = `export function total(items: { price: number; qty: number }[]) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0); // [!code --]
  return items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.qty, 0) / 100; // [!code ++]
}`;

export async function RoundingFix() {
  return <CodeBlock code={source} lang="ts" title="lib/cart.ts" />;
}
```

### Install steps: the command for every package manager, then code in a sentence

```tsx
import { Code, CodeBlock } from "@/components/ui/code-block";

export async function InstallSteps() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <CodeBlock commands={{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }} />
      <p className="text-body-md text-fg-secondary">
        Then import <Code>z</Code> from <Code>zod</Code> where you check input.
      </p>
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `peek` | `number \| false` |  | Long code shows this many lines, fading at the foot, with "Show all". false shows it all. |
| `lineNumbers` | `boolean` |  | Numbers each line, in tertiary text. |
| `attached` | `boolean` |  | Under a preview, on its solid surface: no header, folded to 128px with "View code" in the middle. |
| `code` | `string` |  | The code to show, as plain text. It is highlighted for you. |
| `lang` | `string` |  | A Shiki language: "tsx" (default), "ts", "css", "bash", "json"... |
| `title` | `string` |  | The file name in the header; the language when left out. |
| `highlight` | `readonly number[]` |  | Lines to highlight, from 1. |
| `commands` | `Record<PackageManager, string>` |  | Install commands, one per package manager; the header switches between them and remembers the choice. |

## Built in; don't rebuild

- Copy is a named button; "Copied" is announced politely when it works.
- Show all says whether the block is open (aria-expanded).
- Every syntax colour is at least 4.5:1 on a code block over the recess and surfaces 0 to 3 (the contrast check measures it).
- The code is real text in a <pre>: it can be selected, searched and read by screen readers.
- Keys: Tab: reaches copy, the package manager choice, the code itself (so a long line can scroll sideways with the arrow keys) and Show all (View code when attached); Enter: on copy, copies the code; on Show all or View code, opens the block and moves focus to copy; ← + →: in the package manager choice, moves between managers.
- Motion: crossfades to a tick, and back after two seconds (copying); opens to its full height and stays open; the fade goes; focus moves to copy (Show all, or View code when attached); slides to the choice (choosing a package manager); the new command fades in (choosing a package manager). With reduced motion: the height jumps; the crossfades stay. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Kbd (`@/components/ui/kbd`, guide `kbd.md`): keys, not code.
- Segmented control (`@/components/ui/segmented-control`, guide `segmented-control.md`): the package manager choice.
- Card (`@/components/ui/card`, guide `card.md`): the same see-through lift ground.

Use something else:

- A command, prop or file name inside a sentence: Code.
- Code people edit: an editor (not part of the system).

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add code-block
```

It brings the theme and `components/ui/code-block-frame.tsx`, `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `components/ui/icon.tsx`, `components/ui/button.tsx`, `components/ui/segmented-control.tsx`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `lucide-react@1.50.0`, `motion@14.0.0`, `shiki@4.5.0`, `@shikijs/transformers@4.5.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, `@base-ui/react@1.9.0`, then copy `components/ui/code-block.tsx` and those files, and the theme's tokens into `app/globals.css`.

## Changes

- 0.1.0 (2026-11-06): First version, before the first release.
