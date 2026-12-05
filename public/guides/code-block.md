# Code block

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

Code people read and copy, coloured with the system's syntax tokens.

Also called: code snippet, pre, syntax highlighting, copy code, snippet, source code, code sample. Use it to: show code people read and copy; show a file with its changed lines marked; show the code under a preview.

Version 0.2.1, stamp `a18b327d`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- CodeBlock is an async server component that colours code with Shiki on the server. Don't add a highlighter, a theme, a copy button or <pre><code> of your own; never pass a Shiki theme.
- Pass the code as the code prop, a string, not as children. lang is a Shiki language ("tsx" by default); title is the file name in the header.
- There's no tabs or commands prop: an install command for every package manager is InstallCommand, from @/components/ui/install-command.
- There's no line form: one command on its own line is CommandLine, from @/components/ui/command-line.
- Code inside a sentence or a table cell is <Code>, from @/components/ui/code: a lozenge, not a CodeBlock and not a bare <code>. A key on the keyboard is Kbd.
- Under Next's cacheComponents, render it inside a "use cache" scope: Shiki reads the clock, which a prerender refuses outside a cache.

## Rules

- Give a file's code its file name as title; leave it out for a snippet, and the language shows.
- Highlight only the lines the text around it talks about.
- Colours come from the --code-* tokens; never pass a Shiki theme.
- className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type. The rule check enforces it (rule 22).

## Use

```tsx
import { CodeBlock } from "@/components/ui/code-block"

<CodeBlock code={source} lang="ts" title="lib/format.ts" />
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

### Setup steps: install, then the file to add

```tsx
import { CodeBlock } from "@/components/ui/code-block";
import { InstallCommand } from "@/components/ui/install-command";

const config = `import { defineConfig } from "@acme/storage";

export default defineConfig({ bucket: process.env.ACME_BUCKET });`;

export async function StorageSetup() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <InstallCommand commands={{ pnpm: "pnpm add @acme/storage", npm: "npm install @acme/storage", yarn: "yarn add @acme/storage", bun: "bun add @acme/storage" }} />
      <CodeBlock code={config} lang="ts" title="storage.config.ts" highlight={[3]} copiedNote="Paste it into a new file at your project's root." />
    </div>
  );
}
```

### A long file, numbered, folded to a short peek

```tsx
import { CodeBlock } from "@/components/ui/code-block";

export async function SchemaFile({ source }: { source: string }) {
  return <CodeBlock code={source} lang="sql" title="db/schema.sql" lineNumbers peek={8} />;
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `code` | `string` | required | The code to show, as plain text. It is highlighted for you. |
| `lang` | `string` | `"tsx"` | A Shiki language: "tsx" (default), "ts", "css", "bash", "json"... |
| `title` | `string` |  | The file name in the header; the language when left out. |
| `highlight` | `number[]` |  | Lines to highlight, from 1. |
| `peek` | `number \| false` |  | Long code shows this many lines, fading at the foot, with "Show all". false shows it all. |
| `lineNumbers` | `boolean` |  | Numbers each line, in tertiary text. |
| `attached` | `boolean` |  | Under a preview, on its solid surface: no header, folded to 128px with "View code" in the middle. |
| `copiedNote` | `string` |  | After a copy, a toast says this: where to paste it. Example: `"Paste it into the file where it goes."`. |

## Built in; don't rebuild

- Copy is a named button; "Copied" is announced politely when it works.
- Show all says whether the block is open (aria-expanded).
- Every syntax colour is at least 4.5:1 on a code block over the recess and surfaces 0 to 3 (the contrast check measures it).
- The code is real text in a <pre>: it can be selected, searched and read by screen readers.
- Keys: Tab: reaches copy, the code itself (so a long line can scroll sideways with the arrow keys) and Show all (View code when attached); Enter: on copy, copies the code; on Show all or View code, opens the block and moves focus to copy.
- Motion: crossfades to a tick, and back after two seconds (copying); the Toast arrives, saying where to paste it (copying, with copiedNote); opens to its full height and stays open; the fade goes; focus moves to copy (Show all, or View code when attached); fades out as the code opens (View code). With reduced motion: the height jumps; the crossfades stay. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Install command (`@/components/ui/install-command`, guide `install-command.md`): an install command for every package manager.
- Command line (`@/components/ui/command-line`, guide `command-line.md`): one command on its own line.
- Code (`@/components/ui/code`, guide `code.md`): code inside a sentence.
- Card (`@/components/ui/card`, guide `card.md`): the same see-through lift ground.

Use something else:

- A key to press: Kbd.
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

It brings the theme and `components/ui/code-block-frame.tsx`, `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `components/ui/icon.tsx`, `components/ui/button.tsx`, `components/ui/toast.tsx`, `lib/overlays.ts`, `components/ui/copy-button.tsx`, `lib/highlight.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `lucide-react@1.50.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, `@base-ui/react@1.9.0`, `shiki@4.5.0`, `@shikijs/transformers@4.5.0`, then copy `components/ui/code-block.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.2.1 (2026-12-05): Show all and View code open at once: what opened them fades where it was, focus moves to copy straight away, and the fade at the foot shortens to nothing as the code grows instead of snapping off at the end.
- 0.2.0 (2026-11-19): Install commands moved to InstallCommand, the one-line form to CommandLine and Code to its own file (components/ui/code.tsx).
- 0.1.0 (2026-11-06): First version, before the first release.
