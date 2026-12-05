import type { ComponentDocs } from "@/lib/docs";

export const toastDocs: ComponentDocs = {
  name: "Toast",
  summary: "A short message that arrives on its own, says what just happened, and leaves.",
  aliases: ["snackbar", "notification", "flash message", "sonner"],
  jobs: ["say an action worked", "offer Undo after an action", "report something that went wrong in the background"],
  changes: [
    {
      version: "0.1.1",
      date: "2026-12-05",
      note: "A toast tells its arrival from a later move by its place, not by waiting for its entrance to end, so one moved mid-entrance turns smoothly toward its new place. When a sheet that pushed the stack aside closes, its toasts stay where they were seen until they've gone, rather than jumping back to the corner, and the stack no longer shifts as the sheet lets the page scroll again.",
    },
    { version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." },
  ],
  use: [
    'Confirming something the person just did ("Saved"), or a background event worth knowing ("Upload finished").',
    'Put <Toaster /> once in the root layout, then call toast() from anywhere: toast("Saved"), toast.success, toast.warning, toast.error.',
    "One quick action, such as Undo, that is safe to miss and possible somewhere else too.",
    "Never the only place the information lives: it leaves by itself.",
  ],
  instead: [
    { when: "A problem with what someone typed", use: "FieldError, in a Field" },
    { when: "Anything that needs a decision", use: "Dialog", until: "ask in place where the action is (as the Button guide shows)" },
    { when: "Something that stays true for a while", use: "Alert" },
    { when: "Naming a control", use: "Tooltip" },
  ],
  motion: {
    feeling: "Arrives without interrupting, steps aside for the next, and is gone when it's done.",
    moves: [
      { part: "toast", trigger: "arriving", change: "rises from the bottom edge into place, fading in", role: "notify", audit: "a toast arrives" },
      {
        part: "toasts behind",
        trigger: "a newer one arrives",
        change: "step back as one: 12px up and 5% smaller each",
        role: "layout",
        audit: "three arrive and stack",
      },
      {
        part: "words of toasts behind",
        trigger: "a newer one arrives; the stack fans out",
        change: "fade out, leaving the card's edge; back in when the stack opens",
        role: "fade",
        audit: "three arrive and stack",
      },
      {
        part: "stack",
        trigger: "hover or focus",
        change: "fans out into a list 8px apart, and closes again on leaving",
        role: "layout",
        audit: "point at the stack: it fans out",
      },
      {
        part: "toast",
        trigger: "time, close, Esc or its action",
        change: "fades as it drifts 24px back toward its edge; the rest close the gap",
        role: "notify",
        audit: "close the newest",
      },
      {
        part: "toast",
        trigger: "swipe on touch, or drag with a mouse",
        change: "follows the pointer; past 45px or flicked it carries on off the edge, otherwise springs back",
        role: "notify",
        audit: "drag the newest away",
      },
    ],
    reduced: "Toasts fade in and out where they rest; the stack's moves and sizes change at once.",
    donts: [
      "Don't add a bounce: morph may offer one as a personality.",
      "Don't move focus to a toast when it arrives: it would pull people away from what they're doing.",
    ],
  },
  keyboard: [
    { keys: ["F8"], does: "Moves focus to the newest toast, opening the stack. F6 does the same (Base UI's key)." },
    { keys: ["Shift", "Tab"], does: "Moves to older toasts; Tab moves through a toast's buttons." },
    { keys: ["Esc"], does: "Closes the focused toast. Focus moves to the next one, or back to where it was before F8." },
  ],
  accessibility: [
    "The stack is a polite live region: a new toast is read when the person pauses. An error is read out at once, as an urgent announcement.",
    "Timing follows WCAG 2.2.1: plain 5s, with an action 10s, an error until closed; every timer pauses on hover, on focus and while the page is hidden.",
    "Default text 13.0:1 or more on surface 4, secondary 6.7:1 or more, intent icons 6.3:1 or more.",
    "The close and action buttons are 32px with the touch-sized tap area; one line of toast is 44px.",
    "Built on Base UI's Toast, which keeps the list, the timers and the announcements. While a sheet is open the page behind can't be reached, so the stack renders inside the sheet's layer and moves out of its way.",
  ],
  rules: [
    { rule: "One <Toaster /> per app, in the root layout inside <MotionRoot>." },
    { rule: "A title of a few words; a description of one sentence at most." },
    { rule: "At most one action, and it must also be possible somewhere else." },
    { rule: "Errors that block a task belong by the thing that failed, not only in a toast." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  related: [
    { name: "Button", when: "The action and close buttons inside it" },
    { name: "Tooltip", when: "The other overlay that comes and goes on its own" },
    { name: "Sheet", when: "Takes the toasts inside itself while it is open" },
  ],
  morph: ["Deck, list or one at a time", "Neutral or tinted by kind", "Corner", "How far the stack steps back", "Bounce on arrival"],
  apiNote:
    "It's called, not placed: `toast(title, options?)`, or `toast.success`, `toast.warning` and `toast.error` with the same arguments, each returning the toast's id; `toast.dismiss(id?)` closes one, or every toast without an id. Options: `description` (a second line, in secondary text) and `action` (`{ label, onClick }`: one quick action such as Undo, safe to miss and possible somewhere else too). Plain toasts stay 5s, with an action 10s; an error stays until it's closed. `<Toaster />` goes once in the root layout; its one prop, `label`, names the region for screen readers (\"Notifications\" by default).",
  preview: {
    controls: [
      {
        key: "kind",
        name: "Kind",
        options: [
          { value: "default", label: "Plain", explain: "Confirms something you just did. It goes after a few seconds." },
          { value: "success", label: "Success", explain: "Says something worked, with a green tick." },
          { value: "warning", label: "Warning", explain: "Something worth knowing soon. Nothing is broken yet." },
          { value: "error", label: "Error", explain: "Something went wrong. Screen readers read it at once, and it stays until it's closed." },
        ],
      },
      {
        key: "description",
        name: "Description",
        options: [
          { value: "on", label: "Line", explain: "A line of detail under the title." },
          { value: "off", label: "No line", explain: "The title alone." },
        ],
      },
      {
        key: "action",
        name: "Action",
        options: [
          { value: "on", label: "Action", explain: "One quick button, such as Undo. Pressing it also closes the toast." },
          { value: "off", label: "No action", explain: "Only the close button." },
        ],
      },
    ],
    start: { kind: "success", description: "on", action: "off" },
    tools: {
      slow: "Motion at quarter speed. Press Preview live a few times to watch toasts rise in and stack.",
      reduced: "For people who ask for less movement: toasts fade in and out without moving.",
      taps: "The close and action buttons are easy to tap, at least 44px.",
    },
  },
  usage: 'import { toast } from "@/components/ui/toast"\n\ntoast("Link copied")\ntoast.error("Couldn\'t send", { description: "You\'re offline." })',
  notLike: [
    "Sonner's shape: toast(title, options), toast.success, toast.warning, toast.error and toast.dismiss(id). There's no useToast hook, no toast({ title, variant }) object and no variant=\"destructive\".",
    "<Toaster /> goes once in the root layout, inside <MotionRoot>. Don't render it per page, and don't import Sonner.",
    "Options are description (a string) and action: { label, onClick }, at most one action. There's no duration, position, icon, cancel or promise option: how long it stays and where it sits come with it.",
    "toast() returns the toast's id, a string, for toast.dismiss(id).",
    "Not for form errors (a FieldError, in a Field) or anything that needs a decision. Its action must be possible somewhere else too.",
  ],
  examples: [
    {
      title: "After a request: success, or an error with a way to try again",
      code: `"use client";

import { Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function SendInvite({ email, send }: { email: string; send: (email: string) => Promise<void> }) {
  const [sending, setSending] = useState(false);
  const run = async () => {
    setSending(true);
    try {
      await send(email);
      toast.success("Invite sent", { description: email });
    } catch {
      toast.error("The invite didn't go", { description: "Check the address and your connection.", action: { label: "Send again", onClick: run } });
    } finally {
      setSending(false);
    }
  };
  return (
    <Button icon={<Send />} loading={sending} onClick={run}>
      Send invite
    </Button>
  );
}`,
    },
    {
      title: "Muting a thread, with a way back, and closing the toast once it's taken",
      code: `"use client";

import { BellOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function MuteThread({ subject, mute, unmute }: { subject: string; mute: () => Promise<void>; unmute: () => Promise<void> }) {
  return (
    <Button
      variant="ghost"
      icon={<BellOff />}
      onClick={async () => {
        await mute();
        const id = toast("Thread muted", {
          description: subject,
          action: {
            label: "Unmute",
            onClick: async () => {
              toast.dismiss(id);
              await unmute();
            },
          },
        });
      }}
    >
      Mute
    </Button>
  );
}`,
    },
  ],
};
