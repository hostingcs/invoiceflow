import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function AdminInvoicesPage() {
  await requireAdmin();
  const invoices = await prisma.invoice.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { email: true, name: true } },
      client: { select: { name: true } },
    },
    take: 200,
  });
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <PageHeader
        title="All invoices"
        description="Every invoice created across all accounts. Click to open in the owner's context."
      />
      <div className="mt-8 rounded-2xl border border-ink-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-ink-50/70 text-xs font-medium uppercase tracking-wider text-ink-500">
              <th className="text-left px-5 py-3.5">Invoice</th>
              <th className="text-left px-5 py-3.5">Owner</th>
              <th className="text-left px-5 py-3.5">Client</th>
              <th className="text-left px-5 py-3.5">Issued</th>
              <th className="text-left px-5 py-3.5">Status</th>
              <th className="text-right px-5 py-3.5">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {invoices.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-ink-500">
                  No invoices yet.
                </td>
              </tr>
            ) : (
              invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-ink-50/40">
                  <td className="px-5 py-3 font-medium text-ink-900">
                    <Link href={`/invoices/${inv.id}`}>{inv.number}</Link>
                  </td>
                  <td className="px-5 py-3 text-ink-700">
                    {inv.user.name ?? inv.user.email}
                  </td>
                  <td className="px-5 py-3 text-ink-700">
                    {inv.client?.name ?? (
                      <span className="italic text-ink-400">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-ink-600">
                    {formatDate(inv.issueDate)}
                  </td>
                  <td className="px-5 py-3">
                    <Badge
                      variant={
                        inv.status === "paid"
                          ? "success"
                          : inv.status === "sent"
                            ? "brand"
                            : inv.status === "overdue"
                              ? "danger"
                              : "default"
                      }
                      className="capitalize"
                    >
                      {inv.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-right font-medium text-ink-900 tabular-nums">
                    {formatCurrency(inv.total, inv.currency)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
