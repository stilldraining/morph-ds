"use client";

import * as React from "react";

import { TintToggle } from "@/components/demo/tint-toggle";
import { AgentPlan, type PlanTask } from "@/components/ui/agent-plan";
import { ApprovalCard } from "@/components/ui/approval-card";
import { Button } from "@/components/ui/button";
import { ChatComposer } from "@/components/ui/chat-composer";
import { ChainOfThought, type ReasoningStep } from "@/components/ui/chain-of-thought";
import { CitedAnswer, type SourceCitation } from "@/components/ui/cited-answer";
import { ContextWindow } from "@/components/ui/context-window";
import { DecisionInbox, type PendingDecision } from "@/components/ui/decision-inbox";
import { InlineDiff, type DiffLine } from "@/components/ui/inline-diff";
import { MemoryPanel, type MemoryEntry } from "@/components/ui/memory-panel";
import { PromptComposer } from "@/components/ui/prompt-composer";
import { ReasoningDisplay } from "@/components/ui/reasoning-display";
import { StackTrace, type StackFrame } from "@/components/ui/stack-trace";
import { Terminal, type TerminalLog } from "@/components/ui/terminal";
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

const levels = [
  { n: 0, dp: "0dp", role: "App canvas", className: "bg-surface-0" },
  { n: 1, dp: "1dp", role: "Cards and panels", className: "bg-surface-1" },
  { n: 2, dp: "3dp", role: "Inputs, controls, code", className: "bg-surface-2" },
  { n: 3, dp: "6dp", role: "Dialogs and drawers", className: "bg-surface-3" },
  { n: 4, dp: "8dp", role: "Popovers and menus", className: "bg-surface-4" },
] as const;

const statusPairs = [
  { name: "action", className: "bg-action text-action-fg" },
  { name: "success", className: "bg-success-soft text-success" },
  { name: "warning", className: "bg-warning-soft text-warning" },
  { name: "danger", className: "bg-danger-soft text-danger" },
  { name: "info", className: "bg-info-soft text-info" },
  { name: "danger fill", className: "bg-danger text-surface-0" },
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

const thoughtText =
  "The failing test expects the discount before tax.\nChecking every caller of calculateTotal for the same assumption.\nOnly checkout uses it, so the change is contained.";

function useSimulatedReasoning() {
  const [isReasoning, setIsReasoning] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(3200);
  const [thought, setThought] = React.useState(thoughtText);
  const timer = React.useRef<ReturnType<typeof setInterval>>(undefined);

  React.useEffect(() => () => clearInterval(timer.current), []);

  function run() {
    clearInterval(timer.current);
    const words = thoughtText.split(" ");
    const start = Date.now();
    let shown = 0;
    setIsReasoning(true);
    setThought("");
    timer.current = setInterval(() => {
      shown = Math.min(shown + 2, words.length);
      setElapsed(Date.now() - start);
      setThought(words.slice(0, shown).join(" "));
      if (shown === words.length) {
        clearInterval(timer.current);
        setIsReasoning(false);
      }
    }, 150);
  }

  return { isReasoning, elapsed, thought, run };
}

const inboxSeed: PendingDecision[] = [
  { id: "d1", timestamp: new Date("2026-10-16T09:12:00Z"), title: "Drop table sessions_old", riskLevel: "critical", payloadPreview: "DROP TABLE sessions_old;" },
  { id: "d2", timestamp: new Date("2026-10-16T09:14:00Z"), title: "Push to main", riskLevel: "high", payloadPreview: "git push origin fix/checkout:main" },
  { id: "d3", timestamp: new Date("2026-10-16T09:15:00Z"), title: "Install date-fns", riskLevel: "medium", payloadPreview: "npm install date-fns@4.1.0" },
  { id: "d4", timestamp: new Date("2026-10-16T09:18:00Z"), title: "Read .env.example", riskLevel: "low", payloadPreview: "fs.readFile('.env.example')" },
  { id: "d5", timestamp: new Date("2026-10-16T09:20:00Z"), title: "Rotate production API key", riskLevel: "critical", payloadPreview: "POST /v1/keys/rotate { env: 'production' }" },
];

const memorySeed: MemoryEntry[] = [
  { id: "m1", key: "preferred_language", value: "TypeScript, strict mode", category: "user_preference", createdAt: new Date("2026-09-02T10:00:00Z") },
  { id: "m2", key: "tone", value: "Short answers. No emoji.", category: "user_preference", createdAt: new Date("2026-09-10T10:00:00Z") },
  { id: "m3", key: "test_command", value: "npm run test -- --run", category: "project_fact", createdAt: new Date("2026-10-01T10:00:00Z") },
  { id: "m4", key: "deploy_target", value: "Vercel, region iad1", category: "project_fact", createdAt: new Date("2026-10-03T10:00:00Z") },
  { id: "m5", key: "never_push_main", value: "Always open a PR; never push directly to main.", category: "system_instruction", createdAt: new Date("2026-08-20T10:00:00Z") },
];

const logBase = Date.parse("2026-10-16T09:30:00Z");
const logScript: Omit<TerminalLog, "id" | "timestamp">[] = [
  { stream: "system", message: "$ npm run test -- --run checkout" },
  { stream: "stdout", message: "> vitest run checkout" },
  { stream: "stdout", message: " RUN  v3.2.4 /workspace/shop" },
  { stream: "stdout", message: " ✓ cart/totals.test.ts (12 tests) 38ms" },
  { stream: "stderr", message: "(node:4182) ExperimentalWarning: VM Modules is an experimental feature" },
  { stream: "stdout", message: " ✓ checkout/flow.test.ts (29 tests) 412ms" },
  { stream: "stdout", message: " Test Files  2 passed (2)" },
  { stream: "stdout", message: "      Tests  41 passed (41)" },
  { stream: "system", message: "Process exited with code 0 in 2.38s" },
];
const toLog = (i: number): TerminalLog => ({ ...logScript[i % logScript.length], id: `log-${i}`, timestamp: new Date(logBase + i * 137) });

function useSimulatedLogs() {
  const [logs, setLogs] = React.useState<TerminalLog[]>(() => logScript.slice(0, 4).map((_, i) => toLog(i)));
  const timer = React.useRef<ReturnType<typeof setInterval>>(undefined);
  React.useEffect(() => () => clearInterval(timer.current), []);

  function stream() {
    clearInterval(timer.current);
    let added = 0;
    timer.current = setInterval(() => {
      setLogs((prev) => [...prev, toLog(prev.length)]);
      if (++added >= 12) clearInterval(timer.current);
    }, 300);
  }

  return { logs, stream, clear: () => setLogs([]) };
}

const stackFrames: StackFrame[] = [
  { id: "f0", functionName: "applyDiscount", filePath: "src/cart/totals.ts", lineNumber: 14, columnNumber: 22, isApplicationCode: true, contextSnippet: "13 |   const subtotal = sum(cart.items);\n14 |   const discounted = subtotal - cart.discount.amount;\n   |                                              ^\n15 |   return discounted * (1 + cart.taxRate);" },
  { id: "f1", functionName: "calculateTotal", filePath: "src/cart/totals.ts", lineNumber: 28, columnNumber: 10, isApplicationCode: true, contextSnippet: "27 | export function calculateTotal(cart: Cart) {\n28 |   return applyDiscount(cart);\n29 | }" },
  { id: "f2", functionName: "renderWithHooks", filePath: "node_modules/react-dom/cjs/react-dom-client.development.js", lineNumber: 5529, columnNumber: 22, isApplicationCode: false },
  { id: "f3", functionName: "updateFunctionComponent", filePath: "node_modules/react-dom/cjs/react-dom-client.development.js", lineNumber: 8897, columnNumber: 19, isApplicationCode: false },
  { id: "f4", functionName: "CheckoutSummary", filePath: "src/checkout/summary.tsx", lineNumber: 41, columnNumber: 17, isApplicationCode: true, contextSnippet: "40 |   const { cart } = useCart();\n41 |   const total = calculateTotal(cart);\n42 |   return <Price value={total} />;" },
  { id: "f5", functionName: "beginWork", filePath: "node_modules/react-dom/cjs/react-dom-client.development.js", lineNumber: 10551, columnNumber: 16, isApplicationCode: false },
  { id: "f6", functionName: "performUnitOfWork", filePath: "node_modules/react-dom/cjs/react-dom-client.development.js", lineNumber: 15178, columnNumber: 7, isApplicationCode: false },
];

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// Read the clock on the client only: Date.now() during prerender would bake one
// expiry time into the static page.
let firstExpiry: Date | undefined;
const getFirstExpiry = () => (firstExpiry ??= new Date(Date.now() + 5 * 60_000));
const subscribeToNothing = () => () => {};

function ApprovalDemo() {
  const [round, setRound] = React.useState(0);
  const initialExpiry = React.useSyncExternalStore(subscribeToNothing, getFirstExpiry, () => undefined);
  const [resetExpiry, setResetExpiry] = React.useState<Date>();
  const expiresAt = resetExpiry ?? initialExpiry;
  const [log, setLog] = React.useState("");

  function reset() {
    setResetExpiry(new Date(Date.now() + 5 * 60_000));
    setRound((r) => r + 1);
    setLog("");
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-2">
        <ApprovalCard
          key={`high-${round}`}
          actionId="act_push"
          title="Push fix/checkout to main"
          description="The agent wants to push 3 commits directly to the protected main branch."
          riskLevel="high"
          mutationDiff={{ path: "refs/heads/main", changeSummary: "3 commits, 2 files changed (+14 −6)" }}
          expiresAt={expiresAt}
          onApprove={async (id) => {
            await wait(1200);
            setLog(`Approved ${id}`);
          }}
          onReject={async (id, reason) => {
            await wait(800);
            setLog(`Rejected ${id}${reason ? `: ${reason}` : ""}`);
          }}
        />
        <ApprovalCard
          key={`critical-${round}`}
          actionId="act_drop"
          title="Drop table sessions_old"
          description="Permanently deletes 1.2M rows from the production database."
          riskLevel="critical"
          mutationDiff={{ path: "postgres://prod/app.sessions_old", changeSummary: "DROP TABLE, 1,204,331 rows" }}
          onApprove={(id) => setLog(`Approved ${id}`)}
          onReject={(id, reason) => setLog(`Rejected ${id}${reason ? `: ${reason}` : ""}`)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" variant="secondary" onClick={reset}>
          Reset approval demos
        </Button>
        <p role="status" className="text-sm text-foreground-secondary">
          {log}
        </p>
      </div>
    </div>
  );
}

function AgentInputDemos() {
  const [submitted, setSubmitted] = React.useState("");
  const [chat, setChat] = React.useState<string[]>([]);
  const [isStreaming, setIsStreaming] = React.useState(false);
  const streamTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(streamTimer.current), []);

  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-6">
      <Section title="Prompt composer">
        <PromptComposer
          templateId="tpl_review"
          initialValue={"Review {{file}} for {{concern}}.\nReply as a checklist for {{audience}}."}
          variables={[
            { key: "file", label: "File", defaultValue: "src/cart/totals.ts" },
            { key: "concern", label: "Concern", defaultValue: "rounding errors" },
            { key: "audience", label: "Audience" },
          ]}
          onSubmit={setSubmitted}
          onSaveTemplate={(draft) => console.log("save template", draft)}
        />
        {submitted && (
          <pre className="rounded bg-surface-2 p-2 font-mono text-xs whitespace-pre-wrap">{submitted}</pre>
        )}
      </Section>
      <Section title="Chat composer">
        {chat.length > 0 && (
          <ul aria-label="Sent messages" className="space-y-1 text-sm">
            {chat.map((m, i) => (
              <li key={i} className="rounded-md bg-surface-2 px-3 py-2 whitespace-pre-wrap">
                {m}
              </li>
            ))}
          </ul>
        )}
        <ChatComposer
          isStreaming={isStreaming}
          onStopStreaming={() => {
            clearTimeout(streamTimer.current);
            setIsStreaming(false);
          }}
          onSubmit={(message, files) => {
            setChat((prev) => [...prev, [message, ...files.map((f) => `Attached: ${f.name}`)].filter(Boolean).join("\n")]);
            setIsStreaming(true);
            streamTimer.current = setTimeout(() => setIsStreaming(false), 4000);
          }}
        />
        <p className="text-xs text-foreground-secondary">Sending simulates a 4-second streamed reply, so the Stop button appears.</p>
      </Section>
    </div>
  );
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
  const reasoning = useSimulatedReasoning();
  const terminal = useSimulatedLogs();
  const [inbox, setInbox] = React.useState(inboxSeed);
  const [inboxMessage, setInboxMessage] = React.useState("");
  const [memories, setMemories] = React.useState(memorySeed);
  const [frameMessage, setFrameMessage] = React.useState("");

  return (
    <div className="mx-auto max-w-5xl space-y-14 px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <p className="text-caption text-foreground-secondary">Dark only · shadcn registry · Tailwind v4</p>
          <h1 className="text-h3 sm:text-h2">AI-native design system</h1>
          <p className="text-body-lg text-foreground-secondary">
            Agent UI components you install as source. Surfaces rise by lightness, never by shadow: the closer a
            surface is to you, the lighter it is.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/r/registry.json"
            className="rounded text-sm font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-interactive-focus"
          >
            registry.json
          </a>
          <a
            href="/llms.txt"
            className="rounded text-sm font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-interactive-focus"
          >
            llms.txt
          </a>
          <TintToggle />
        </div>
      </header>

      <Section title="Type scale">
        <div className="divide-y divide-surface-3 overflow-hidden rounded-lg border border-surface-3">
          {typeScale.map((t) => (
            <div key={t.label} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="w-40 shrink-0 font-mono text-xs text-foreground-secondary">
                {t.label} · {t.spec}
              </span>
              <span className={`${t.className} min-w-0 break-words`}>Agents that show their work</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Elevation">
        <p className="max-w-prose text-foreground-secondary">
          Each level is about 1.1:1 lighter than the one below. Nothing casts a shadow, so the only cue is the
          step in lightness.
        </p>
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Levels stacked the way a real screen stacks them. */}
          <div className="space-y-3 rounded-lg bg-surface-0 p-4">
            <p className="text-caption text-foreground-secondary">Level 0 · canvas</p>
            <div className="space-y-3 rounded-lg border border-surface-2 bg-surface-1 p-4">
              <p className="text-caption text-foreground-secondary">Level 1 · card</p>
              <div className="space-y-3 rounded-md border border-surface-3 bg-surface-2 p-3">
                <p className="text-caption text-foreground-secondary">Level 2 · input or control</p>
                <div className="space-y-3 rounded-md border border-surface-4 bg-surface-3 p-3">
                  <p className="text-caption text-foreground-secondary">Level 3 · dialog</p>
                  <div className="rounded-md border border-surface-3 bg-surface-4 p-3">
                    <p className="text-caption text-foreground-secondary">Level 4 · popover</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ul className="divide-y divide-surface-3 overflow-hidden rounded-lg border border-surface-3">
            {levels.map((level) => (
              <li key={level.n} className="flex items-center gap-3 p-3">
                <span className={`${level.className} size-10 shrink-0 rounded-md border border-surface-3`} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">
                    Level {level.n} · {level.role}
                  </span>
                  <span className="block font-mono text-xs text-foreground-secondary">
                    bg-surface-{level.n} · {level.dp}
                  </span>
                </span>
              </li>
            ))}
            <li className="flex items-center gap-3 p-3">
              <span className="size-10 shrink-0 rounded-md border-2 border-interactive-focus bg-surface-4" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">Level 5 · focus</span>
                <span className="block font-mono text-xs text-foreground-secondary">
                  bg-surface-5 · 12dp · level 4 plus the focus ring
                </span>
              </span>
            </li>
          </ul>
        </div>
      </Section>

      <Section title="Text on every level">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {levels.map((level) => (
            <div key={level.n} className={`${level.className} space-y-1 rounded-lg border border-surface-3 p-3 text-sm`}>
              <p className="text-caption text-foreground-secondary">Level {level.n}</p>
              <p className="text-foreground-primary">Primary text</p>
              <p className="text-foreground-secondary">Secondary text</p>
              <p className="text-foreground-muted">Muted, non-essential</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Brand and status">
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
          {brandSteps.map((step) => (
            <div key={step} className="space-y-1">
              <div className={`${brandSwatch[step]} h-12 rounded-md`} />
              <p className="text-center font-mono text-xs text-foreground-secondary">{step}</p>
            </div>
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
          {statusPairs.map((p) => (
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
        <p role="status" className="text-sm text-foreground-secondary">
          {diffDecision && `Change ${diffDecision}.`}
        </p>
      </Section>

      <Section title="Cited answer">
        <div className="rounded-lg border border-surface-3 p-4">
          <CitedAnswer
            content={
              "Body text should meet a contrast ratio of at least 4.5:1 against its background [1]. Every token pair in this theme is checked against that threshold.\n\nCollapsible panels follow the disclosure pattern: the toggle is a real button that reports aria-expanded and points at the panel it controls [2]."
            }
            citations={citations}
          />
        </div>
      </Section>

      <Section title="Reasoning display">
        <div className="space-y-3">
          <Button size="sm" onClick={reasoning.run} isLoading={reasoning.isReasoning}>
            Run simulated reasoning
          </Button>
          <ReasoningDisplay
            isReasoning={reasoning.isReasoning}
            elapsedTimeMs={reasoning.elapsed}
            currentThought={reasoning.thought}
            defaultOpen
          />
          <ReasoningDisplay isReasoning={false} elapsedTimeMs={12_400} currentThought={thoughtText} />
        </div>
      </Section>

      <Section title="Approval card">
        <ApprovalDemo />
      </Section>

      <Section title="Decision inbox">
        <DecisionInbox
          decisions={inbox}
          onBatchApprove={(ids) => setInbox((prev) => prev.filter((d) => !ids.includes(d.id)))}
          onBatchReject={(ids) => setInbox((prev) => prev.filter((d) => !ids.includes(d.id)))}
          onSelectDecision={(id) => setInboxMessage(`Opened ${inbox.find((d) => d.id === id)?.title}`)}
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" variant="secondary" onClick={() => setInbox(inboxSeed)}>
            Reset inbox
          </Button>
          <p role="status" className="text-sm text-foreground-secondary">
            {inboxMessage}
          </p>
        </div>
      </Section>

      <Section title="Memory panel">
        <MemoryPanel
          memories={memories}
          onDeleteMemory={(id) => setMemories((prev) => prev.filter((m) => m.id !== id))}
          onEditMemory={(id, value) => setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, value } : m)))}
          onClearCategory={(category) => setMemories((prev) => prev.filter((m) => m.category !== category))}
        />
        <Button size="sm" variant="secondary" onClick={() => setMemories(memorySeed)}>
          Reset memories
        </Button>
      </Section>

      <Section title="Terminal">
        <div className="space-y-3">
          <Button size="sm" onClick={terminal.stream}>
            Stream 12 lines
          </Button>
          <Terminal logs={terminal.logs} onClear={terminal.clear} maxHeight="14rem" />
        </div>
      </Section>

      <Section title="Stack trace">
        <StackTrace
          errorType="TypeError"
          errorMessage="Cannot read properties of undefined (reading 'amount')"
          frames={stackFrames}
          onFrameClick={(frame) => setFrameMessage(`Open ${frame.filePath}:${frame.lineNumber}`)}
        />
        <p role="status" className="text-sm text-foreground-secondary">
          {frameMessage}
        </p>
      </Section>

      <AgentInputDemos />
    </div>
  );
}
