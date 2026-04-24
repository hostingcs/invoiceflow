import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getMonthlyInvoiceCount } from "@/lib/usage";
import { getPlan } from "@/lib/plans";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/dashboard/page-header";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowUpRight, FileText, Plus, Users } from "lucide-react";

export default async function DashboardPage() {
  const user = await requireUser();
  const plan = getPlan(user.plan);

  const [totalInvoices, thisMonth, clientCount, recent, paidTotal, unpaidTotal] =
    await Promise.all([
      prisma.invoice.count({ where: { userId: user.id } }),
      getMonthlyInvoiceCount(user.id),
      prisma.client.count({ where: { userId: user.id } }),
      prisma.invoice.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { client: true },
      }),
      prisma.invoice.aggregate({
        where: { userId: user.id, status: "paid" },
        _sum: { total: true },
      }),
      prisma.invoice.aggregate({
        where: { userId: user.id, status: { in: ["sent", "overdue"] } },
        _sum: { total: true },
      }),
    ]);

  const currency = user.currency || "USD";

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <PageHeader
        title={`Hi, ${user.name?.split(" ")[0] ?? "there"}.`}
        description="Here's what's happening with your invoicing this month."
        actions={
          <Link href="/invoices/new">
            <Button variant="brand">
              <Plus />
              New invoice
            </Button>
          </Link>
        }
      />

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Paid this year"
          value={formatCurrency(paidTotal._sum.total ?? 0, currency)}
          accent="emerald"
        />
        <StatCard
          label="Outstanding"
          value={formatCurrency(unpaidTotal._sum.total ?? 0, currency)}
          accent="amber"
        />
        <StatCard
          label="Invoices this month"
          value={`${thisMonth}${
            plan.limits.invoicesPerMonth === Infinity
              ? ""
              : ` / ${plan.limits.invoicesPerMonth}`
          }`}
        />
        <StatCard
          label="Total invoices sent"
          value={String(totalInvoices)}
        />
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-ink-200 bg-white">
          <div className="p-5 border-b border-ink-100 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-ink-900">Recent invoices</h2>
              <p className="text-sm text-ink-500">
                Your five most recently created invoices.
              </p>
            </div>
            <Link
              href="/invoices"
              className="text-sm text-brand-700 hover:underline inline-flex items-center gap-1"
            >
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recent.length === 0 ? (
            <EmptyRecent />
          ) : (
            <ul className="divide-y divide-ink-100">
              {recent.map((inv) => (
                <li
                  key={inv.id}
                  className="flex items-center justify-between p-5 hover:bg-ink-50/40 transition-colors"
                >
                  <Link href={`/invoices/${inv.id}`} className="flex-1">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-ink-100 flex items-center justify-center text-ink-500">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-ink-900">
                          {inv.number}
                        </div>
                        <div className="text-xs text-ink-500">
                          {inv.client?.name ?? "No client"} ·{" "}
                          {formatDate(inv.issueDate)}
                        </div>
                      </div>
                    </div>
                  </Link>
                  <div className="flex items-center gap-4">
                    <StatusBadge status={inv.status} />
                    <div className="text-right">
                      <div className="text-sm font-medium text-ink-900">
                        {formatCurrency(inv.total, inv.currency)}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-ink-200 bg-white p-5">
            <h3 className="font-semibold text-ink-900">Clients</h3>
            <p className="text-sm text-ink-500 mt-1">
              {clientCount} {clientCount === 1 ? "client" : "clients"}
            </p>
            <Link
              href="/clients"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-ink-700 hover:text-ink-900"
            >
              <Users className="h-4 w-4" />
              Manage clients
            </Link>
          </div>

          {plan.id === "free" && (
            <div className="rounded-2xl border border-brand-200 bg-gradient-to-b from-white to-brand-50/30 p-5">
              <Badge variant="brand" className="mb-3">
                Upgrade
              </Badge>
              <h3 className="font-semibold text-ink-900">
                Go Pro, invoice without limits
              </h3>
              <p className="text-sm text-ink-500 mt-1.5">
                $12/month. Unlimited invoices, custom branding, priority
                support.
              </p>
              <Link href="/settings#billing" className="mt-4 inline-block">
                <Button variant="brand" size="sm">
                  See Pro plan
                </Button>
              </Link>
            </div>
          )}

          <div className="rounded-2xl border border-ink-200 bg-white p-5">
            <h3 className="font-semibold text-ink-900">Tip</h3>
            <p className="text-sm text-ink-500 mt-1.5 leading-relaxed">
              Add your business details in{" "}
              <Link
                href="/settings"
                className="text-ink-900 underline-offset-4 hover:underline"
              >
                Settings
              </Link>{" "}
              — they&apos;ll appear on every invoice you send.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "emerald" | "amber";
}) {
  const accentClass =
    accent === "emerald"
      ? "bg-emerald-500"
      : accent === "amber"
        ? "bg-amber-500"
        : "bg-ink-300";
  return (
    <div className="relative rounded-2xl border border-ink-200 bg-white p-5 overflow-hidden">
      <div
        className={`absolute top-5 right-5 h-2 w-2 rounded-full ${accentClass}`}
      />
      <div className="text-sm text-ink-500">{label}</div>
      <div className="mt-2 font-display text-3xl tracking-tight text-ink-900">
        {value}
      </div>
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

function EmptyRecent() {
  return (
    <div className="p-10 text-center">
      <div className="mx-auto h-12 w-12 rounded-2xl bg-ink-100 flex items-center justify-center text-ink-400">
        <FileText className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-medium text-ink-900">No invoices yet</h3>
      <p className="mt-1 text-sm text-ink-500 max-w-xs mx-auto">
        Your first invoice is 60 seconds away. Start with a beautiful template.
      </p>
      <Link href="/invoices/new" className="mt-5 inline-block">
        <Button variant="brand">
          <Plus />
          Create your first invoice
        </Button>
      </Link>
    </div>
  );
}
