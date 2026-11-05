// Generated from components/ui/breadcrumb.docs.ts by npm run guides:build: example 1, "A page header: the trail, then the page's title". Don't edit.
import { Breadcrumb } from "@/components/ui/breadcrumb";

export function InvoiceHeader({ number }: { number: string }) {
  return (
    <header className="flex flex-col gap-related">
      <Breadcrumb
        items={[
          { label: "Billing", href: "/billing" },
          { label: "Invoices", href: "/billing/invoices" },
          { label: number },
        ]}
      />
      <h1 className="text-title-sm text-fg-default">{number}</h1>
    </header>
  );
}
