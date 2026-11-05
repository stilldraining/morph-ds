import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export type RecentInvoice = { id: string; customer: string; status: string; amount: string };

/** The latest invoices, one row each. The caption is visible, so the name reaches everyone. */
export function RecentInvoices(props: { invoices: { id: string; customer: string; status: string; amount: string }[] }) {
  return (
    <Table>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableHead>{invoice.id}</TableHead>
            <TableCell>{invoice.customer}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell className="text-right">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
