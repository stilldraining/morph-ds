# Command line

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

One command to paste into a terminal, on its own line, with copy.

Also called: terminal command, copy command, shell command, one-line command, command snippet, cli command. Use it to: show a command to paste into a terminal; show a command in a header, a card or an empty state; show an install command on one line.

Version 0.1.0, stamp `852a6c7a`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- Pass the command as command, a string, not as children: <CommandLine command="npm run db:migrate" />. There's no lang: it is always a shell command, with "$" drawn before it.
- It isn't shadcn's Command (a command palette). It is one line of shell to copy.
- It replaces CodeBlock's line form: there is no <CodeBlock line>.
- Don't build a box with a copy button, or an Input with one, for a command: this is that, with the copy, the tick and the announcement built in.
- For install commands the reader switches between package managers, use InstallCommand; CommandLine's commands only follows the choice made there.

## Rules

- A command standing on its own is a CommandLine; never a hand-made box, or an Input with a copy button.
- Give the command alone: the "$" is drawn for you.
- Say what running it does in hint, and where to paste it in copiedNote, when the reader may not know.
- className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type. The rule check enforces it (rule 22).

## Use

```tsx
import { CommandLine } from "@/components/ui/command-line"

<CommandLine command="npm run db:migrate" />
```

## Examples

### A command saying what it does and where to paste it

```tsx
import { CommandLine } from "@/components/ui/command-line";

export function MigrateHint() {
  return (
    <div className="flex max-w-reading flex-col items-start gap-related">
      <p className="text-body-md text-fg-secondary">Your database is behind this version. Run the migrations, then reload.</p>
      <CommandLine
        command="npm run db:migrate"
        hint="Brings the database up to this version. Safe to run twice."
        copiedNote="Paste it into a terminal in the project's folder."
      />
    </div>
  );
}
```

### An install line in a page header, following the reader's package manager

```tsx
import { CommandLine } from "@/components/ui/command-line";

export function PackageHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-related">
      <h1 className="text-title-md text-fg-default">@acme/storage</h1>
      <CommandLine
        label="Install"
        commands={{ pnpm: "pnpm add @acme/storage", npm: "npm install @acme/storage", yarn: "yarn add @acme/storage", bun: "bun add @acme/storage" }}
        copiedNote="Paste it into your project's terminal."
      />
    </header>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` |  | A word before the command, such as "Install". Not copied. |
| `hint` | `string` |  | A tooltip on the command, saying what running it does. |
| `copiedNote` | `string` |  | After a copy, a toast says this: where to paste it. Example: `"Paste it into your project's terminal."`. |
| `command` | `string` |  | The command, as plain text. |
| `commands` | `Record<PackageManager, string>` |  | An install command per package manager: it shows the one the reader chose on any InstallCommand, and follows a change. |

## Built in; don't rebuild

- Copy is a named button, "Copy the command"; "Copied" is announced politely when it works.
- The label and the "$" are interface, not the command: a hand-selected command copies without them, and copy copies the command alone.
- With a hint, the command takes focus, so the tooltip reaches keyboard users too.
- Keys: Tab: reaches the command when it has a hint (showing the tooltip), then copy; Enter: on copy, copies the command.
- Motion: crossfades to a tick, and back after two seconds (copying); the Toast arrives, saying where to paste it (copying, with copiedNote); the Tooltip's own entrance and timing (hovering or focusing the command). With reduced motion: the crossfade stays; the hint follows the Tooltip's own reduced motion. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Install command (`@/components/ui/install-command`, guide `install-command.md`): install commands with the package manager switch.
- Code block (`@/components/ui/code-block`, guide `code-block.md`): several lines of code.
- Code (`@/components/ui/code`, guide `code.md`): a command inside a sentence.
- Tooltip (`@/components/ui/tooltip`, guide `tooltip.md`): the hint.

Use something else:

- A key to press: Kbd.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add command-line
```

It brings the theme and `lib/cn.ts`, `components/ui/tooltip.tsx`, `lib/motion.ts`, `lib/motion-tokens.ts`, `lib/anchor.ts`, `components/ui/kbd.tsx`, `lib/overlays.ts`, `components/ui/toast.tsx`, `components/ui/button.tsx`, `components/ui/icon.tsx`, `components/ui/copy-button.tsx`, `lib/package-manager.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `clsx@2.1.1`, `tailwind-merge@3.7.0`, `@base-ui/react@1.9.0`, `motion@14.0.0`, `lucide-react@1.50.0`, then copy `components/ui/command-line.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-19): First version, before the first release: the Code block's line form, as a component of its own.
