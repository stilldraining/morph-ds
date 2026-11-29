"use client";

import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast, ToastPreview, type ToastKind } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";

import type { ComponentPreview, PreviewState, Token } from "./types";

/*
 * The stage changes the toast itself: its kind, its description and its action, held still on
 * the stage so every change shows at once. Preview live, under it, sends the real one as it's
 * set, and it arrives where every toast arrives, in the page's corner: press again and they
 * stack, point at the stack and it fans out. (A second stack on the stage would show every
 * toast twice: there's one stack per app.) Each kind says something real.
 */
const messages: Record<ToastKind, { trigger: string; title: string; description: string; action: string; call: string }> = {
  default: { trigger: "Archive", title: "Moved to Archive", description: "3 conversations.", action: "Undo", call: "toast" },
  success: { trigger: "Save", title: "Changes saved", description: "Your profile is up to date.", action: "View", call: "toast.success" },
  warning: { trigger: "Upload", title: "Storage almost full", description: "You've used 45 GB of 50 GB.", action: "Manage", call: "toast.warning" },
  error: { trigger: "Upload", title: "Couldn't upload report.pdf", description: "The file is over 25 MB.", action: "Retry", call: "toast.error" },
};

function send(s: PreviewState) {
  const kind = s.kind as ToastKind;
  const m = messages[kind];
  const options = {
    ...(s.description === "on" ? { description: m.description } : {}),
    ...(s.action === "on" ? { action: { label: m.action, onClick: () => {} } } : {}),
  };
  if (kind === "default") toast(m.title, options);
  else toast[kind](m.title, options);
}

function render(s: PreviewState) {
  const kind = s.kind as ToastKind;
  const m = messages[kind];
  return (
    <div className="flex w-full max-w-toast flex-col items-center gap-group">
      <div className="w-full">
        <ToastPreview
          kind={kind}
          title={m.title}
          description={s.description === "on" ? m.description : undefined}
          action={s.action === "on" ? { label: m.action, onClick: () => {} } : undefined}
        />
      </div>
      <Tooltip content="Sends the real one, as it's set, to the page's corner">
        <Button variant="ghost" size="sm" icon={<Play />} onClick={() => send(s)}>
          Preview live
        </Button>
      </Tooltip>
    </div>
  );
}

/** The example code, as coloured tokens: a button that sends the toast. */
function code(s: PreviewState): Token[][] {
  const m = messages[s.kind as ToastKind];
  const options: Token[][] = [];
  if (s.description === "on")
    options.push([
      ["          ", "plain"],
      ["description", "function"],
      [": ", "plain"],
      [`"${m.description}"`, "string"],
      [",", "plain"],
    ]);
  if (s.action === "on")
    options.push([
      ["          ", "plain"],
      ["action", "function"],
      [": { ", "plain"],
      ["label", "function"],
      [": ", "plain"],
      [`"${m.action}"`, "string"],
      [", ", "plain"],
      ["onClick", "function"],
      [": ", "plain"],
      [m.action.toLowerCase(), "plain"],
      [" },", "plain"],
    ]);
  const props = s.action === "on" ? `{ ${m.action.toLowerCase()} }: { ${m.action.toLowerCase()}: () => void }` : "";
  const importLine = (names: string, from: string): Token[] => [
    ["import", "keyword"],
    [` { ${names} } `, "plain"],
    ["from", "keyword"],
    [" ", "plain"],
    [`"${from}"`, "string"],
  ];
  const call: Token[] = [
    ["        ", "plain"],
    [m.call, "function"],
    ["(", "plain"],
    [`"${m.title}"`, "string"],
  ];
  return [
    [
      ['"use client"', "string"],
      [";", "plain"],
    ],
    [],
    importLine("Button", "@/components/ui/button"),
    importLine("toast", "@/components/ui/toast"),
    [],
    [["// <Toaster /> sits once in the root layout; toast() works from anywhere.", "comment"]],
    [
      ["export function", "keyword"],
      [" ", "plain"],
      [`${m.trigger}Button`, "function"],
      [`(${props}) {`, "plain"],
    ],
    [
      ["  return", "keyword"],
      [" (", "plain"],
    ],
    [
      ["    <", "plain"],
      ["Button", "constant"],
    ],
    [
      ["      ", "plain"],
      ["onClick", "function"],
      ["={() =>", "plain"],
    ],
    ...(options.length ? [[...call, [", {", "plain"]] as Token[], ...options, [["        })", "plain"]] as Token[]] : [[...call, [")", "plain"]] as Token[]]),
    [["      }", "plain"]],
    [["    >", "plain"]],
    [[`      ${m.trigger}`, "plain"]],
    [
      ["    </", "plain"],
      ["Button", "constant"],
      [">", "plain"],
    ],
    [["  );", "plain"]],
    [["}", "plain"]],
  ];
}

export const toastPreview: ComponentPreview = {
  render,
  code,
  file: "example.tsx",
  unavailable: () => undefined,
  settle: (s) => s,
  dock: [
    {
      key: "kind",
      kind: "swatches",
      swatch: {
        default: "bg-surface-4 border-line-default",
        success: "bg-positive border-transparent",
        warning: "bg-warning border-transparent",
        error: "bg-danger border-transparent",
      },
    },
    { key: "description", kind: "letters", letters: { on: "Line", off: "No line" } },
    { key: "action", kind: "letters", letters: { on: "Action", off: "No action" } },
  ],
};
