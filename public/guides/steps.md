# Steps

> For AI tools: this guide is the source of truth for this component. Where it differs from what you remember, follow it. The rest of the system (type, spacing, colour) is summed up near the end.

Numbered steps to follow in order: setting something up, installing, connecting a service.

Also called: numbered steps, instructions, setup steps, how-to steps, ordered steps, installation steps, step list. Use it to: walk someone through setting something up; show installation steps; explain what to do, in order.

Version 0.1.0, stamp `1d61f1f0`: the stamp is in the comment at the top of the component beside this guide. If the two differ, the component has changed since this guide was written, and where they disagree, the component's code is what runs.

## Not what you may remember

- It's Steps around Step, and the numbers come from the order: don't pass a number or a step index, and don't draw your own circles.
- title is a prop, a string; description is the line under it; the step's content is its children.
- It isn't a stepper: there's no current step, no progress, no Back or Next. A form in stages is the Stepper (planned).
- It isn't a checklist either: nothing is ticked off as done. An onboarding or setup checklist that tracks progress is the Stepper (planned).
- It lays itself out by its own width (numbers beside titles from 448px, above them when narrower): don't switch layouts at screen sizes. Heading level: titleAs="h2" (h3 by default).

## Rules

- Each step is something to do, titled with what to do: "Add it to your project", not "Installation".
- className is for placement only (margin, such as -ml-10 to hang the numbers in a page's margin); never colour, size or corners. The rule check enforces it (rule 22).

## Use

```tsx
import { Step, Steps } from "@/components/ui/steps"

<Steps>
  <Step title="Create a key" description="In Settings, under API keys." />
  <Step title="Add it to your environment" description="As ACME_KEY, then restart the server." />
</Steps>
```

## Examples

### Connecting a service: a command, then a key

```tsx
import { CodeBlock } from "@/components/ui/code-block";
import { InstallCommand } from "@/components/ui/install-command";
import { Step, Steps } from "@/components/ui/steps";

export async function ConnectStorage() {
  return (
    <Steps>
      <Step title="Install the client" description="It talks to the bucket for you.">
        <InstallCommand commands={{ pnpm: "pnpm add @acme/storage", npm: "npm install @acme/storage", yarn: "yarn add @acme/storage", bun: "bun add @acme/storage" }} />
      </Step>
      <Step title="Add your key" description="Copy it from Settings, under Storage, into .env.local.">
        <CodeBlock code={"ACME_STORAGE_KEY=sk_live_..."} lang="bash" title=".env.local" />
      </Step>
      <Step title="Restart the server" description="It reads the key when it starts." />
    </Steps>
  );
}
```

### Setting up webhooks under a page heading, titles as h2

```tsx
import { Step, Steps } from "@/components/ui/steps";

export function ReceiveEvents() {
  return (
    <article className="mx-auto flex max-w-reading flex-col gap-section px-gutter">
      <h1 className="text-title-md text-fg-default">Receive events</h1>
      <Steps>
        <Step titleAs="h2" title="Add an endpoint" description="A POST route in your app that answers 200 within five seconds." />
        <Step titleAs="h2" title="Copy the signing secret" description="From Settings, under Webhooks, into your environment as ACME_WEBHOOK_SECRET." />
        <Step titleAs="h2" title="Send a test event" description="From the same page; it shows what your endpoint answered." />
      </Steps>
    </article>
  );
}
```

## Props

### Step

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | required | What to do, in a few words. |
| `description` | `React.ReactNode` |  | A line under the title: why, or what it needs. |
| `titleAs` | `"h2" \| "h3" \| "h4" \| "p"` |  | The title's element, for the page's heading order. |

## Built in; don't rebuild

- It's an ordered list, so screen readers say how many steps there are and which one they're in.
- The drawn numbers are hidden from screen readers: the list already numbers its items.
- Each title is a heading (h3 by default; titleAs fits it to the page's heading order), so the steps can be jumped between.
- Contrast meets WCAG 2.2 AA in every state, on every surface, in both of the system's (dark) themes; the closest is number at 5.46:1 against 4.5:1. Don't change its colours.

## Related

- Install command (`@/components/ui/install-command`, guide `install-command.md`): the install command inside a step.
- Code block (`@/components/ui/code-block`, guide `code-block.md`): the code or file inside a step.
- Card (`@/components/ui/card`, guide `card.md`): one thing on its own, rather than things to do in order.

Use something else:

- A form in stages, with progress and Back and Next: Stepper, which is planned; until then, a line such as "Step 2 of 4" in text-body-sm secondary text above the title.
- An onboarding or setup checklist that ticks off what's done: Stepper, which is planned; until then, a line such as "Step 2 of 4" in text-body-sm secondary text above the title.
- Items in no particular order: a list.
- One command to run: Command line.

## The system around it

Style what sits around it with the system's names, never Tailwind's own scale or colours (no text-xl, gap-4 or bg-zinc-900):

- Type roles: `text-display-lg/md/sm`, `text-title-md/sm`, `text-heading-md/sm`, `text-body-lg/md/sm`, `text-label-lg/md/sm`, `text-caption`, `text-code-md/sm`. A heading is `text-heading-md` or `text-title-sm`; text is `text-body-md` or `text-body-sm`.
- Text colour: `text-fg-default`, `text-fg-secondary`, `text-fg-tertiary`, `text-fg-disabled`, `text-fg-brand`, `text-fg-positive`, `text-fg-warning`, `text-fg-danger`.
- Space between things: `gap-related` (8px: a label and its control, buttons side by side), `gap-group` (16px: items in a set), `gap-section` (sections of a page). Page edges: `px-gutter`. Widths: `max-w-reading`, `max-w-form`.
- Surfaces and edges: `bg-surface-recess`, `bg-surface-0` to `-4`, `bg-lift` for a see-through card; `border-line-subtle`, `border-line-default`, `border-line-strong`; corners `rounded-inline`, `rounded-control`, `rounded-card`, `rounded-overlay`, `rounded-panel`.

Before finishing, run `npx morph-ds check`: it checks the project's code against the system's rules and lists each problem with its fix. Every token is defined in `morph-ds.css`, beside the project's own stylesheet.

## Install

```bash
npx morph-ds add steps
```

It brings the theme and `lib/cn.ts`, into the project's own folders (the `ui` and `lib` aliases in `components.json`, else `components/ui` and `lib`), with this guide beside the component; a JavaScript project gets them as `.jsx` and `.js` files, and this guide with JavaScript examples. It needs React 19 and Tailwind 4, and reads the system's registry from `components.json`: `"registries": { "@morph-ds": "<registry URL>/r/{name}.json" }` (or `--registry`). Without the CLI: install `clsx@2.1.1`, `tailwind-merge@3.7.0`, then copy `components/ui/steps.tsx` and those files, and the theme's tokens into `app/globals.css`. Those are TypeScript; a JavaScript project uses the command, which brings JavaScript copies.

## Changes

- 0.1.0 (2026-11-13): First version, before the first release.
