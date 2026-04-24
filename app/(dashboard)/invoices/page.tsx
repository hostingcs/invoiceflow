import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/dashboard/page-header";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Plus, FileText, ArrowRight } from "lucide-react";

export default async function InvoicesPage() {
  const user = await requireUser();
  const invoices = await prisma.invoice.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { client: true },
  });

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <PageHeader
        title="Invoices"
        description="Every invoice you've created, with totals and status."
        actions={
          <Link href="/invoices/new">
            <Button variant="brand">
              <Plus />
              New invoice
            </Button>
          </Link>
        }
      />

      {invoices.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-ink-200 bg-white p-16 text-center">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-to-b from-brand-50 to-brand-100 flex items-center justify-center text-brand-600">
            <FileText className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-display text-3xl tracking-tight text-ink-900">
            Let&apos;s send your first invoice.
          </h2>
          <p className="mt-2 text-ink-500 max-w-sm mx-auto">
            Describe the work, add a client, and hit send — we handle the
            typography.
          </p>
          <Link href="/invoices/new" className="mt-6 inline-block">
            <Button variant="brand" size="lg">
              <Plus />
              Create your first invoice
            </Button>
          </Link>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-ink-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-ink-50/70 text-xs font-medium uppercase tracking-wider text-ink-500">
                <th className="text-left px-5 py-3.5">Invoice</th>
                <th className="text-left px-5 py-3.5">Client</th>
                <th className="text-left px-5 py-3.5">Issued</th>
                <th className="text-left px-5 py-3.5">Due</th>
                <th className="text-left px-5 py-3.5">Status</th>
                <th className="text-right px-5 py-3.5">Total</th>
                <th className="px-5 py-3.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {invoices.map((inv) => (
                <tr
                  key={inv.id}
                  className="hover:bg-ink-50/40 transition-colors"
                >
                  <td className="px-5 py-4 font-medium text-ink-900">
                    <Link href={`/invoices/${inv.id}`}>{inv.number}</Link>
                  </td>
                  <td className="px-5 py-4 text-ink-700">
                    {inv.client?.name ?? (
                      <span className="text-ink-400 italic">No client</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-ink-600">
                    {formatDate(inv.issueDate)}
                  </td>
                  <td className="px-5 py-4 text-ink-600">
                    {formatDate(inv.dueDate)}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={inv.status} />
                  </td>
                  <td className="px-5 py-4 text-right font-medium text-ink-900">
                    {formatCurrency(inv.total, inv.currency)}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/invoices/${inv.id}`}
                      className="inline-flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900"
                    >
                      Open <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, "default" | "success" | "warning" | "danger" | "brand"> = {
    draft: "default",
    sent: "brand",
    paid: "success",
    overdue: "danger",
  };
  return (
    <Badge variant={map[status] ?? "default"} className="capitalize">
      {status}
    </Badge>
  );
}
