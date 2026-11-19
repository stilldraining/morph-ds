import type { ComponentDocs } from "@/lib/docs";

export const stepsDocs: ComponentDocs = {
  name: "Steps",
  summary: "Numbered steps to follow in order: setting something up, installing, connecting a service.",
  aliases: ["numbered steps", "instructions", "setup steps", "how-to steps", "ordered steps", "installation steps", "step list"],
  jobs: ["walk someone through setting something up", "show installation steps", "explain what to do, in order"],
  changes: [{ version: "0.1.0", date: "2026-11-13", note: "First version, before the first release." }],
  use: [
    "Instructions to follow in order, each with a title, an optional line under it and its content: a command, a code block, a link, a form.",
    "Built like a list: Steps around each Step. Numbers come from the order, so a step can be added or removed without renumbering.",
    "It answers to its own width: from 448px each number sits beside its title; narrower, it stands above its title, so the whole step keeps the list's edge.",
    `To hang the numbers in a page's margin, so titles share the heading's left edge, give the list className="-ml-10" (placement only) wherever that 40px of margin exists, as the component page does from tablet width.`,
  ],
  instead: [
    { when: "A form in stages, with progress and Back and Next", use: "Stepper" },
    { when: "An onboarding or setup checklist that ticks off what's done", use: "Stepper" },
    { when: "Items in no particular order", use: "a list" },
    { when: "One command to run", use: "Command line" },
  ],
  motion: {
    feeling: "Still. It's read and followed, not touched.",
    moves: [],
    reduced: "Nothing changes: it never moves.",
    donts: ["Don't animate the steps in, or tick them off as someone scrolls: it's instructions, not progress."],
  },
  keyboard: [],
  accessibility: [
    "It's an ordered list, so screen readers say how many steps there are and which one they're in.",
    "The drawn numbers are hidden from screen readers: the list already numbers its items.",
    "Each title is a heading (h3 by default; titleAs fits it to the page's heading order), so the steps can be jumped between.",
  ],
  contrast: [
    { label: "Number", fg: "fg-secondary", on: ["lift-hover"], needs: 4.5 },
    { label: "Title", fg: "fg-default", needs: 4.5 },
    { label: "Description", fg: "fg-secondary", needs: 4.5 },
  ],
  rules: [
    { rule: 'Each step is something to do, titled with what to do: "Add it to your project", not "Installation".' },
    { rule: "className is for placement only (margin, such as -ml-10 to hang the numbers in a page's margin); never colour, size or corners.", checkedBy: 22 },
  ],
  preview: {
    controls: [],
    start: {},
    tools: {
      narrow: "A 320px space, as in a side panel: the numbers stand above their titles. From 448px they sit beside them.",
    },
  },
  related: [
    { name: "Install command", when: "The install command inside a step" },
    { name: "Code block", when: "The code or file inside a step" },
    { name: "Card", when: "One thing on its own, rather than things to do in order" },
  ],
  morph: ["Number: filled circle, outline or bare figure", "A line joining the numbers", "Gap between steps (density)"],
  usage: `import { Step, Steps } from "@/components/ui/steps"

<Steps>
  <Step title="Create a key" description="In Settings, under API keys." />
  <Step title="Add it to your environment" description="As ACME_KEY, then restart the server." />
</Steps>`,
  notLike: [
    "It's Steps around Step, and the numbers come from the order: don't pass a number or a step index, and don't draw your own circles.",
    "title is a prop, a string; description is the line under it; the step's content is its children.",
    "It isn't a stepper: there's no current step, no progress, no Back or Next. A form in stages is the Stepper (planned).",
    "It isn't a checklist either: nothing is ticked off as done. An onboarding or setup checklist that tracks progress is the Stepper (planned).",
    `It lays itself out by its own width (numbers beside titles from 448px, above them when narrower): don't switch layouts at screen sizes. Heading level: titleAs="h2" (h3 by default).`,
  ],
  examples: [
    {
      title: "Connecting a service: a command, then a key",
      code: `import { CodeBlock } from "@/components/ui/code-block";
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
}`,
    },
    {
      title: "Setting up webhooks under a page heading, titles as h2",
      code: `import { Step, Steps } from "@/components/ui/steps";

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
}`,
    },
  ],
};
