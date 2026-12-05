# Install command

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

The install command for every package manager, with the reader's choice remembered across the page.

Also called: package manager tabs, install tabs, npm command, install snippet, package install, pnpm npm yarn bun. Use it to: show how to install a package; let people pick their package manager; show a setup command for every package manager.

Version 0.1.1, stamp `9f36e7fb`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- Don't build Tabs, or a Segmented control over a CodeBlock, for package managers: this is that, and it remembers the reader's choice across the page.
- It replaces CodeBlock's commands prop: there is no <CodeBlock commands>.
- commands takes all four managers, pnpm, npm, yarn and bun, one string each; there's no packages shortcut.
- An async server component, as CodeBlock: under Next's cacheComponents, render it inside a "use cache" scope.

## Rules

- Give all four package managers; the switch always offers them all.
- Install commands use InstallCommand, so the reader's package manager is remembered across the page; never build tabs for them.
- className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type. The rule check enforces it (rule 22).

## Use

```tsx
import { InstallCommand } from "@/components/ui/install-command"

<InstallCommand commands={{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }} />
```

## Examples

### Install a package, then use it

```tsx
import { Code } from "@/components/ui/code";
import { InstallCommand } from "@/components/ui/install-command";

export async function InstallZod() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <InstallCommand
        commands={{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }}
        copiedNote="Paste it into your project's terminal."
      />
      <p className="text-body-md text-fg-secondary">
        Then import <Code>z</Code> where you check input.
      </p>
    </div>
  );
}
```

### A command to run with the package manager's runner

```tsx
import { InstallCommand } from "@/components/ui/install-command";

export async function CreateApp() {
  return (
    <InstallCommand
      commands={{ pnpm: "pnpm create acme-app", npm: "npm create acme-app", yarn: "yarn create acme-app", bun: "bun create acme-app" }}
    />
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `commands` | `Record<PackageManager, string>` | required | The command for each package manager, one string each. Example: `{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }`. |
| `copiedNote` | `string` |  | After a copy, a toast says this: where to paste it. Example: `"Paste it into your project's terminal."`. |

## Built in; don't rebuild

- The switch is a radio group named "Package manager".
- Copy is a named button, "Copy the command"; "Copied" is announced politely when it works.
- Every syntax colour is at least 4.5:1 on the card over the recess and surfaces 0 to 3 (the contrast check measures it).
- Keys: Tab: reaches the package manager choice, then copy, then the command (so a long one can scroll sideways with the arrow keys); ← + →: in the package manager choice, moves between managers; Enter: on copy, copies the command.
- Motion: the Segmented control's pill slides to the choice (choosing a package manager); the new command fades in (choosing a package manager); crossfades to a tick, and back after two seconds (copying); the Toast arrives, saying where to paste it (copying, with copiedNote). With reduced motion: the pill jumps; the crossfades stay. That needs `<MotionRoot>` from `@/components/ui/motion-root` once, in the root layout.

## Related

- Command line (`@/components/ui/command-line`, guide `command-line.md`): one command, or an install line that follows this choice.
- Code block (`@/components/ui/code-block`, guide `code-block.md`): code to read.
- Segmented control (`@/components/ui/segmented-control`, guide `segmented-control.md`): the package manager switch.
- Steps (`@/components/ui/steps`, guide `steps.md`): install as the first of several steps.

Use something else:

- Views other than package managers to switch between: Tabs, which is planned; until then, a SegmentedControl above the views, for two to five of them.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add install-command
```

It brings the theme and `components/ui/install-command-frame.tsx`, `lib/cn.ts`, `lib/motion.ts`, `lib/motion-tokens.ts`, `components/ui/icon.tsx`, `components/ui/segmented-control.tsx`, `components/ui/toast.tsx`, `components/ui/button.tsx`, `lib/overlays.ts`, `components/ui/copy-button.tsx`, `lib/highlight.ts`, `lib/package-manager.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `lucide-react@1.50.0`, `motion@14.0.0`, `clsx@2.1.1`, `tailwind-merge@3.7.0`, `@base-ui/react@1.9.0`, `shiki@4.5.0`, `@shikijs/transformers@4.5.0`, then copy `components/ui/install-command.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.1 (2026-12-05): A switch crossfades the old command into the new one in place, so the card never changes height and the pill no longer dips below its row.
- 0.1.0 (2026-11-19): First version, before the first release: the Code block's commands, as a component of its own.
