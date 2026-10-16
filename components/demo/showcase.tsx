"use client";

import * as React from "react";

import { ThemeToggle } from "@/components/demo/theme-toggle";
import { AgentPlan, type PlanTask } from "@/components/ui/agent-plan";
import { Button } from "@/components/ui/button";
import { ChainOfThought, type ReasoningStep } from "@/components/ui/chain-of-thought";
import { CitedAnswer, type SourceCitation } from "@/components/ui/cited-answer";
import { ContextWindow } from "@/components/ui/context-window";
import { InlineDiff, type DiffLine } from "@/components/ui/inline-diff";
import { ToolCallCard, type ToolCallStatus } from "@/components/ui/tool-call-card";

const typeScale = [
  { className: "text-h1", label: "H1", spec: "80px · off-scale hero" },
  { className: "text-h2", label: "H2", spec: "48.83px · 16×1.25⁵" },
  { className: "text-h3", label: "H3", spec: "39.06px · 16×1.25⁴" },
  { className: "text-h4", label: "H4", spec: "31.25px · 16×1.25³" },
  { className: "text-h5", label: "H5", spec: "25px · 16×1.25²" },
  { className: "text-body-lg", label: "Large body", spec: "20px · 16×1.25" },
  { className: "text-body", label: "Body", spec: "16px · base" },
  { className: "text-caption", label: "Caption", spec: "12px · uppercase" },
];

const brandSteps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;
const brandSwatch: Record<(typeof brandSteps)[number], string> = {
  50: "bg-brand-50", 100: "bg-brand-100", 200: "bg-brand-200", 300: "bg-brand-300", 400: "bg-brand-400",
  500: "bg-brand-500", 600: "bg-brand-600", 700: "bg-brand-700", 800: "bg-brand-800", 900: "bg-brand-900",
};

const semanticPairs = [
  { name: "surface / fg", className: "bg-surface text-fg ring-1 ring-line" },
  { name: "surface-raised / fg-muted", className: "bg-surface-raised text-fg-muted" },
  { name: "action / action-fg", className: "bg-action text-action-fg" },
  { name: "info-soft / info", className: "bg-info-soft text-info" },
  { name: "success-soft / success", className: "bg-success-soft text-success" },
  { name: "warning-soft / warning", className: "bg-warning-soft text-warning" },
  { name: "danger-soft / danger", className: "bg-danger-soft text-danger" },
  { name: "danger-solid / white", className: "bg-danger-solid text-white" },
];

const reasoningSteps: ReasoningStep[] = [
  {
    id: "understand",
    label: "Parse the user request",
    status: "complete",
    durationMs: 420,
    tokensConsumed: 312,
    details: "User wants failing checkout tests fixed without changing the public API.",
  },
  {
    id: "investigate",
    label: "Locate the failing code path",
    status: "complete",
    durationMs: 1840,
    tokensConsumed: 0,
    subSteps: [
      { id: "grep", label: "Search for calculateTotal callers", status: "complete", durationMs: 210, tokensConsumed: 96 },
      {
        id: "read",
        label: "Read cart/totals.ts",
        status: "complete",
        durationMs: 640,
        tokensConsumed: 1204,
        details: "Discount is applied after tax; tests expect it before.",
      },
    ],
  },
  { id: "patch", label: "Draft the fix", status: "in-progress", details: "Moving discount ahead of tax in calculateTotal." },
  { id: "verify", label: "Run the test suite", status: "pending" },
];

const planTasks: PlanTask[] = [
  { id: "t1", title: "Reproduce the failing test", status: "completed" },
  { id: "t2", title: "Patch calculateTotal", description: "Apply discount before tax.", status: "active", estimatedDurationMs: 45_000 },
  { id: "t3", title: "Run unit and e2e tests", status: "queued", estimatedDurationMs: 180_000 },
  { id: "t4", title: "Update changelog", status: "skipped" },
];

const diffLines: DiffLine[] = [
  { originalLineNumber: 12, newLineNumber: 12, type: "neutral", content: "export function calculateTotal(cart: Cart) {" },
  { originalLineNumber: 13, newLineNumber: 13, type: "neutral", content: "  const subtotal = sum(cart.items);" },
  { originalLineNumber: 14, type: "delete", content: "  const taxed = subtotal * (1 + cart.taxRate);" },
  { originalLineNumber: 15, type: "delete", content: "  return taxed - cart.discount;" },
  { newLineNumber: 14, type: "add", content: "  const discounted = Math.max(subtotal - cart.discount, 0);" },
  { newLineNumber: 15, type: "add", content: "  return discounted * (1 + cart.taxRate);" },
  { originalLineNumber: 16, newLineNumber: 16, type: "neutral", content: "}" },
];

const citations: SourceCitation[] = [
  {
    id: 1,
    title: "WCAG 2.2 — Contrast (Minimum)",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
    snippet: "Text and images of text have a contrast ratio of at least 4.5:1.",
    author: "W3C",
  },
  {
    id: 2,
    title: "ARIA Authoring Practices — Disclosure Pattern",
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/",
    snippet: "A disclosure is a widget that enables content to be either collapsed (hidden) or expanded (visible).",
    author: "W3C WAI",
  },
];

const streamChunks = ["{\n", '  "passed": 41,\n', '  "failed": 0,\n', '  "durationMs": 2380\n', "}"];

function useSimulatedToolRun() {
  const [status, setStatus] = React.useState<ToolCallStatus>("idle");
  const [output, setOutput] = React.useState<string | undefined>(undefined);
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);

  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function run() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setOutput(undefined);
    setStatus("executing");
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    streamChunks.forEach((_, i) =>
      at(700 + i * 450, () => {
        setStatus("streaming");
        setOutput(streamChunks.slice(0, i + 1).join(""));
      })
    );
    at(700 + streamChunks.length * 450, () => setStatus("completed"));
  }

  return { status, output, run };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const id = React.useId();
  return (
    <section aria-labelledby={id} className="space-y-4">
      <h2 id={id} className="text-h5">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Showcase() {
  const toolRun = useSimulatedToolRun();
  const [currentTask, setCurrentTask] = React.useState(1);
  const [diffDecision, setDiffDecision] = React.useState<string | null>(null);

  return (
    <div className="mx-auto max-w-5xl space-y-14 px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <p className="text-caption text-fg-muted">Registry · shadcn · Tailwind v4</p>
          <h1 className="text-h3 sm:text-h2">AI-native design system</h1>
          <p className="text-body-lg text-fg-muted">
            Agent UI components you install as source. Built from the blueprint, with its accessibility and
            dependency gaps fixed.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/r/registry.json"
            className="text-sm font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
          >
            registry.json
          </a>
          <a
            href="/llms.txt"
            className="text-sm font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
          >
            llms.txt
          </a>
          <ThemeToggle />
        </div>
      </header>

      <Section title="Type scale">
        <div className="divide-y divide-line overflow-hidden rounded-lg border border-line">
          {typeScale.map((t) => (
            <div key={t.label} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="w-40 shrink-0 font-mono text-xs text-fg-muted">
                {t.label} · {t.spec}
              </span>
              <span className={`${t.className} min-w-0 break-words`}>Agents that show their work</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Color">
        <div className="grid grid-cols-5 overflow-hidden rounded-lg ring-1 ring-line sm:grid-cols-10">
          {brandSteps.map((step) => (
            <div key={step} className={`${brandSwatch[step]} h-14 p-1.5`}>
              <span className={`font-mono text-[10px] ${step >= 600 ? "text-white" : "text-black"}`}>{step}</span>
            </div>
          ))}
        </div>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4">
          {semanticPairs.map((p) => (
            <li key={p.name} className={`rounded-md p-3 font-mono text-xs ${p.className}`}>
              {p.name}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Button">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Delete branch</Button>
          <Button isLoading>Saving</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </div>
      </Section>

      <Section title="Tool call card">
        <div className="space-y-3">
          <Button size="sm" onClick={toolRun.run} isLoading={toolRun.status === "executing" || toolRun.status === "streaming"}>
            Run simulated tool call
          </Button>
          <ToolCallCard
            toolName="run_tests"
            callId="call_live"
            status={toolRun.status}
            callerId="test-runner subagent"
            inputArgs={{ suite: "checkout", watch: false }}
            outputPayload={toolRun.output}
            durationMs={toolRun.status === "completed" ? 2380 : undefined}
          />
          <ToolCallCard
            toolName="write_file"
            callId="call_failed"
            status="failed"
            durationMs={84}
            inputArgs={{ path: "cart/totals.ts", bytes: 1830 }}
            errorDetails="EACCES: permission denied, open 'cart/totals.ts'"
            onRetry={(id) => console.log("retry", id)}
            defaultOpen={false}
          />
        </div>
      </Section>

      <div className="grid gap-14 lg:grid-cols-2 lg:gap-6">
        <Section title="Chain of thought">
          <ChainOfThought steps={reasoningSteps} isThinking totalTokens={1612} />
        </Section>
        <Section title="Agent plan">
          <AgentPlan
            planId="fix-checkout"
            title="Fix checkout totals"
            tasks={planTasks}
            currentTaskIndex={currentTask}
            onTaskClick={(id) => setCurrentTask(planTasks.findIndex((t) => t.id === id))}
          />
        </Section>
      </div>

      <Section title="Context window">
        <div className="grid gap-3 md:grid-cols-2">
          <ContextWindow
            tokensUsed={92_400}
            tokenCapacity={200_000}
            breakdown={{ systemTokens: 14_200, conversationTokens: 61_800, memoryTokens: 16_400, freeTokens: 107_600 }}
          />
          <ContextWindow label="Context window (near limit)" tokensUsed={184_000} tokenCapacity={200_000} />
        </div>
      </Section>

      <Section title="Inline diff">
        <InlineDiff
          filePath="cart/totals.ts"
          language="typescript"
          lines={diffLines}
          onAcceptChange={() => setDiffDecision("accepted")}
          onRejectChange={() => setDiffDecision("rejected")}
        />
        <p role="status" className="text-sm text-fg-muted">
          {diffDecision && `Change ${diffDecision}.`}
        </p>
      </Section>

      <Section title="Cited answer">
        <div className="rounded-lg border border-line p-4">
          <CitedAnswer
            content={
              "Body text should meet a contrast ratio of at least 4.5:1 against its background [1]. Every token pair in this theme is checked against that threshold.\n\nCollapsible panels follow the disclosure pattern: the toggle is a real button that reports aria-expanded and points at the panel it controls [2]."
            }
            citations={citations}
          />
        </div>
      </Section>
    </div>
  );
}
