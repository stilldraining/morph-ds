"use client";

import { Ban, CircleCheck, Download, Ellipsis, Plus, Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/toast";

/* ---------- Your data and calls go here ---------- */

type Status = "draft" | "unpaid" | "overdue" | "paid" | "void";
type Invoice = { id: string; customer: string; due: string; amount: number; status: Status };

const start: Invoice[] = [
  { id: "INV-1042", customer: "Northwind Traders", due: "12 Nov", amount: 4200, status: "unpaid" },
  { id: "INV-1041", customer: "Juniper & Moss", due: "2 Nov", amount: 860.5, status: "overdue" },
  { id: "INV-1040", customer: "Halcyon Studio", due: "28 Oct", amount: 12750, status: "paid" },
  { id: "INV-1039", customer: "Fieldnote Press", due: "20 Oct", amount: 395, status: "paid" },
  { id: "INV-1038", customer: "Orbit Bicycles", due: "—", amount: 1980, status: "draft" },
];

const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

/* ---------- The page ---------- */

type Show = "all" | "unpaid" | "paid";
const shows: Record<Show, (i: Invoice) => boolean> = {
  all: () => true,
  unpaid: (i) => i.status === "unpaid" || i.status === "overdue",
  paid: (i) => i.status === "paid",
};
const statusText: Record<Status, string> = { draft: "Draft", unpaid: "Unpaid", overdue: "Overdue", paid: "Paid", void: "Void" };

export function InvoiceList() {
  const [invoices, setInvoices] = useState(start);
  const [show, setShow] = useState<Show>("all");
  const shown = invoices.filter(shows[show]);

  // A change people might regret is made at once, with a way back, rather than asked about first.
  const change = (id: string, status: Status, said: string) => {
    const before = invoices.find((i) => i.id === id)?.status;
    if (!before) return;
    setInvoices((all) => all.map((i) => (i.id === id ? { ...i, status } : i)));
    const toastId = toast(said, {
      description: id,
      action: {
        label: "Undo",
        onClick: () => {
          toast.dismiss(toastId);
          setInvoices((all) => all.map((i) => (i.id === id ? { ...i, status: before } : i)));
        },
      },
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-page flex-col gap-section px-gutter py-section">
      <header className="flex flex-wrap items-end justify-between gap-group">
        <div className="flex flex-col gap-related">
          <h1 className="text-title-sm text-fg-default">Invoices</h1>
          <p className="text-body-md text-fg-secondary">What you&apos;ve billed, and what&apos;s still to come in.</p>
        </div>
        <Button href="/invoices/new" variant="primary" icon={<Plus />}>
          New invoice
        </Button>
      </header>

      <div className="flex flex-col gap-group">
        <SegmentedControl
          label="Show"
          className="self-start"
          value={show}
          onValueChange={setShow}
          options={[
            { value: "all", label: "All" },
            { value: "unpaid", label: "Unpaid" },
            { value: "paid", label: "Paid" },
          ]}
        />

        {shown.length === 0 ? (
          // Nothing to show: say so where the rows would be, with the way out.
          <div className="flex flex-col items-center gap-related py-section text-center">
            <h2 className="text-heading-sm text-fg-default">No {show} invoices</h2>
            <p className="text-body-sm text-fg-secondary">They&apos;ll show here when there are some.</p>
            <Button variant="ghost" onClick={() => setShow("all")}>
              Show all invoices
            </Button>
          </div>
        ) : (
          <Table>
            <TableCaption hidden>Invoices</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="w-12">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((i) => (
                <TableRow key={i.id}>
                  <TableHead className="whitespace-nowrap">{i.id}</TableHead>
                  <TableCell>{i.customer}</TableCell>
                  <TableCell className="whitespace-nowrap">{i.due}</TableCell>
                  <TableCell className={i.status === "overdue" ? "text-fg-danger" : i.status === "paid" ? "text-fg-secondary" : undefined}>{statusText[i.status]}</TableCell>
                  <TableCell className="whitespace-nowrap text-right tabular-nums">{money.format(i.amount)}</TableCell>
                  <TableCell className="text-right">
                    <InvoiceActions invoice={i} onChange={change} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}

function InvoiceActions({ invoice, onChange }: { invoice: Invoice; onChange: (id: string, status: Status, said: string) => void }) {
  const open = invoice.status === "unpaid" || invoice.status === "overdue";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="sm" icon={<Ellipsis />} label={`Actions for ${invoice.id}`} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem icon={<Download />} onSelect={() => toast("Downloading", { description: `${invoice.id}.pdf` })}>
          Download PDF
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Send />} disabled={!open} description={open ? undefined : "Only unpaid invoices get reminders"} onSelect={() => toast.success("Reminder sent", { description: invoice.customer })}>
          Send reminder
        </DropdownMenuItem>
        <DropdownMenuItem icon={<CircleCheck />} disabled={!open} onSelect={() => onChange(invoice.id, "paid", "Marked as paid")}>
          Mark as paid
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" icon={<Ban />} disabled={invoice.status === "void" || invoice.status === "paid"} onSelect={() => onChange(invoice.id, "void", "Invoice voided")}>
          Void
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
