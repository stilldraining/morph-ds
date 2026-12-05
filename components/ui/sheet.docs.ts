import type { ComponentDocs } from "@/lib/docs";

export const sheetDocs: ComponentDocs = {
  name: "Sheet",
  summary: "A panel that slides in from the edge of the screen for a task that needs room.",
  aliases: ["drawer", "side panel", "slide-over", "off-canvas", "bottom sheet"],
  jobs: ["edit a record without leaving the page", "show filters or settings", "show an item's full details"],
  changes: [
    {
      version: "0.2.0",
      date: "2026-12-05",
      note: "Moves on the sheet and scrim roles in CSS, which Base UI switches, as shadcn's Base UI parts do; on phones it's Base UI's Drawer, swiped down from its handle and closing past half its height or on a flick. The scrim clears with the sheet, and the page no longer shifts as it opens.",
    },
    { version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." },
  ],
  use: [
    "Editing something, its full details, filters or settings: a task that belongs to this page but needs room.",
    "Parts follow shadcn's names: Sheet, SheetTrigger around one Button, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose.",
    'SheetContent takes side ("right" by default, "left", "top", "bottom") and size for left and right sheets: sm 320, md 480 (default), lg 640.',
    "On phones it's always a bottom sheet, which can be dragged down to close.",
  ],
  instead: [
    {
      when: "A quick decision or confirmation",
      use: "Alert dialog",
      until: "ask in place where the action is (as the Button guide shows), or a bottom Sheet for something longer",
    },
    { when: "Going somewhere", use: "a page" },
    { when: "Something kept beside the work all the time", use: "Docked panel" },
    { when: "A short message", use: "Toast" },
  ],
  motion: {
    feeling: "Arrives from its edge with purpose, settles without a bounce, and leaves quicker than it came.",
    moves: [
      { part: "sheet", trigger: "opening", change: "slides in from its edge on a spring, fading in as it starts", role: "sheet", audit: "open the sheet" },
      {
        part: "the page behind",
        trigger: "opening and closing",
        change: "dims under the scrim, and back, clearing with the sheet as it leaves",
        role: "scrim",
        audit: "open the sheet",
      },
      {
        part: "content",
        trigger: "opening",
        change: "arrives with the sheet, all at once: a form is ready when the sheet lands",
        role: "none",
        audit: "open the sheet",
      },
      {
        part: "sheet",
        trigger: "Esc, close, Cancel or a click on the dimmed page",
        change: "slides back to its edge",
        role: "sheet",
        audit: "close it with Esc",
      },
      {
        part: "bottom sheet",
        trigger: "swiping it down from its handle",
        change: "follows the finger, the scrim clearing with it; past half its height or flicked it closes, otherwise springs back",
        role: "sheet",
        audit: "drag it down far: it closes",
      },
    ],
    reduced: "It fades in and out where it rests; the scrim still fades.",
    donts: [
      "Don't stagger the content: people act on a sheet's content straight away.",
      "Don't float it away from the edge: floating sheets are a morph treatment, not the base.",
    ],
  },
  keyboard: [
    { keys: ["Enter"], does: "On the trigger, opens the sheet; focus moves to its first field or control." },
    { keys: ["Tab"], does: "Moves through the sheet; the page behind can't be reached while it's open." },
    { keys: ["Esc"], does: "Closes it; focus returns to what opened it." },
  ],
  accessibility: [
    "Modal, on Base UI's Dialog: the page behind is blocked and hidden from screen readers; it's named by SheetTitle and described by SheetDescription.",
    "Focus moves to the first field or control (an element marked data-autofocus wins; opened by touch, the sheet itself), and returns to the trigger on closing.",
    "Menus and tooltips opened inside it sit above it; toasts render inside its layer while it's open, so their buttons still work, and move out of its way.",
    "The page behind doesn't scroll while it's open.",
  ],
  rules: [
    { rule: "Every sheet has a SheetTitle, even when it's visually obvious." },
    { rule: "Put the actions in SheetFooter, the main one last; Cancel wraps in SheetClose." },
    { rule: "One sheet at a time: don't open a sheet from a sheet." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  related: [
    { name: "Toast", when: "Moves inside and out of its way while it's open" },
    { name: "Menu", when: "Opens above it from inside" },
    { name: "Button", when: "The trigger and the footer's actions" },
  ],
  morph: ["Flush or floating (inset from the edges, with round corners)", "Scrim strength", "The page behind shrinking slightly", "Bounce on arrival"],
  preview: {
    controls: [
      {
        key: "side",
        name: "Side",
        options: [
          { value: "right", label: "Right", explain: "The usual side, for details and edits next to what they're about." },
          { value: "left", label: "Left", explain: "For navigation or filters that belong at the start of the page." },
          { value: "bottom", label: "Bottom", explain: "Comes up from the bottom across the whole width. On phones every sheet does this." },
          { value: "top", label: "Top", explain: "Comes down from the top across the whole width." },
        ],
      },
      {
        key: "size",
        name: "Size",
        options: [
          {
            value: "sm",
            label: "Small",
            explain: "Narrow, 320px, for a few settings. Size only affects sheets on the left or right.",
          },
          { value: "md", label: "Medium", explain: "480px, the usual width, for a simple form." },
          { value: "lg", label: "Large", explain: "640px, for something to read." },
        ],
      },
    ],
    start: { side: "right", size: "md" },
    phone: "On phones every sheet comes up from the bottom, with a handle to drag it down.",
    tools: {
      slow: "Motion at quarter speed. Press Preview live to watch the sheet slide in as the page behind it dims.",
      reduced: "For people who ask for less movement: the sheet fades in and out without sliding.",
      taps: "The close button and the buttons at the bottom are easy to tap, at least 44px.",
    },
  },
  usage:
    'import { Button } from "@/components/ui/button"\nimport { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"\n\n<Sheet>\n  <SheetTrigger>\n    <Button>Filters</Button>\n  </SheetTrigger>\n  <SheetContent>\n    <SheetHeader>\n      <SheetTitle>Filters</SheetTitle>\n    </SheetHeader>\n    {/* the body */}\n  </SheetContent>\n</Sheet>',
  notLike: [
    "SheetTrigger and SheetClose each wrap one of the system's Buttons: <SheetClose><Button>Cancel</Button></SheetClose>. There's no asChild.",
    "Every sheet has a SheetTitle, inside SheetHeader: it names the dialog. SheetDescription is optional.",
    'SheetContent takes side ("right" by default, "left", "top", "bottom"), size for left and right sheets ("sm", "md" the default, "lg") and showClose. Don\'t set its width, padding, background or a close button of your own.',
    "The body between SheetHeader and SheetFooter scrolls by itself; header and footer stay put. Put the content straight in; don't wrap it in a ScrollArea or set heights.",
    "Controlled with open and onOpenChange on Sheet. To close after saving, set open to false; SheetClose closes it from a Button.",
    "On phones it's always a bottom sheet you can swipe down: don't build a mobile version.",
    "Its motion, scrim, focus handling and scroll lock come with it. Don't animate it or add an overlay.",
  ],
  examples: [
    {
      title: "Editing a record in a sheet: a form, saved from the footer",
      code: `"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function EditContact({ contact, onSave }: { contact: { name: string; phone: string }; onSave: (data: FormData) => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <Button size="sm">Edit</Button>
      </SheetTrigger>
      <SheetContent size="sm">
        <form
          className="contents"
          onSubmit={async (event) => {
            event.preventDefault();
            setSaving(true);
            try {
              await onSave(new FormData(event.currentTarget));
              setOpen(false);
            } finally {
              setSaving(false);
            }
          }}
        >
          <SheetHeader>
            <SheetTitle>Edit contact</SheetTitle>
            <SheetDescription>Changes show for everyone on the account.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-group">
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input name="name" defaultValue={contact.name} required autoComplete="name" />
              <FieldError match="valueMissing">Enter a name.</FieldError>
            </Field>
            <Field name="phone">
              <FieldLabel optional>Phone</FieldLabel>
              <Input name="phone" type="tel" defaultValue={contact.phone} autoComplete="tel" />
            </Field>
          </div>
          <SheetFooter>
            <SheetClose>
              <Button>Cancel</Button>
            </SheetClose>
            <Button type="submit" variant="primary" loading={saving}>
              Save
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}`,
    },
    {
      title: "Details from the left, opened from a list row",
      code: `"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type Order = { id: string; placed: string; lines: { name: string; qty: number }[] };

export function OrderDetails({ order }: { order: Order }) {
  return (
    <Sheet>
      <SheetTrigger>
        <Button variant="ghost" size="sm">
          View order
        </Button>
      </SheetTrigger>
      <SheetContent side="left" size="md">
        <SheetHeader>
          <SheetTitle>Order {order.id}</SheetTitle>
        </SheetHeader>
        <p className="text-body-sm text-fg-secondary">Placed {order.placed}</p>
        <ul className="flex flex-col gap-related text-body-md text-fg-default">
          {order.lines.map((l) => (
            <li key={l.name} className="flex justify-between">
              <span>{l.name}</span>
              <span className="text-fg-secondary">× {l.qty}</span>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}`,
    },
  ],
};
