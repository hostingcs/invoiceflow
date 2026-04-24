import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/dashboard/page-header";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Users, FileText, Mail, Sparkles } from "lucide-react";

export default async function AdminHomePage() {
  await requireAdmin();

  const [
    userCount,
    proCount,
    invoiceCount,
    clientCount,
    totalRevenue,
    paidCount,
    emailCount,
    recentUsers,
    recentInvoices,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { plan: "pro" } }),
    prisma.invoice.count(),
    prisma.client.count(),
    prisma.invoice.aggregate({
      where: { status: "paid" },
      _sum: { total: true },
    }),
    prisma.invoice.count({ where: { status: "paid" } }),
    prisma.emailLog.count(),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, email: true, name: true, plan: true, createdAt: true },
    }),
    prisma.invoice.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { user: { select: { email: true, name: true } } },
    }),
  ]);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <PageHeader
        title="Control center"
        description="Overview of every user, invoice, and email on the platform."
      />

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Users" value={String(userCount)} sub={`${proCount} on Pro`} icon={Users} />
        <Stat
          label="Invoices"
          value={String(invoiceCount)}
          sub={`${paidCount} paid`}
          icon={FileText}
        />
        <Stat
          label="Paid revenue"
          value={formatCurrency(totalRevenue._sum.total ?? 0, "USD")}
          sub="across all users"
          icon={Sparkles}
          accent="emerald"
        />
        <Stat label="Emails sent" value={String(emailCount)} sub="all time" icon={Mail} />
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-ink-200 bg-white">
          <div className="p-5 border-b border-ink-100 flex items-center justify-between">
            <h2 className="font-semibold text-ink-900">Recent signups</h2>
            <Link
              href="/admin/users"
              className="text-sm text-brand-700 hover:underline inline-flex items-center gap-1"
            >
              All users <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ul className="divide-y divide-ink-100">
            {recentUsers.length === 0 ? (
              <li className="p-6 text-sm text-ink-500">No users yet.</li>
            ) : (
              recentUsers.map((u) => (
                <li key={u.id} className="flex items-center gap-3 p-4">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-200 to-brand-400 flex items-center justify-center text-sm font-medium text-white">
                    {(u.name ?? u.email)[0]?.toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-ink-900 truncate">
                      {u.name ?? "—"}
                    </div>
                    <div className="text-xs text-ink-500 truncate">{u.email}</div>
                  </div>
                  <Badge variant={u.plan === "pro" ? "brand" : "default"}>
                    {u.plan}
                  </Badge>
                  <div className="text-xs text-ink-500 tabular-nums">
                    {formatDate(u.createdAt)}
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-ink-200 bg-white">
          <div className="p-5 border-b border-ink-100 flex items-center justify-between">
            <h2 className="font-semibold text-ink-900">Recent invoices</h2>
            <Link
              href="/admin/invoices"
              className="text-sm text-brand-700 hover:underline inline-flex items-center gap-1"
            >
              All invoices <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ul className="divide-y divide-ink-100">
            {recentInvoices.length === 0 ? (
              <li className="p-6 text-sm text-ink-500">No invoices yet.</li>
            ) : (
              recentInvoices.map((inv) => (
                <li key={inv.id} className="flex items-center gap-3 p-4">
                  <div className="h-9 w-9 rounded-xl bg-ink-100 flex items-center justify-center text-ink-500">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-ink-900 truncate">
                      {inv.number}
                    </div>
                    <div className="text-xs text-ink-500 truncate">
                      {inv.user.name ?? inv.user.email}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-ink-900">
                      {formatCurrency(inv.total, inv.currency)}
                    </div>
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
                      className="capitalize mt-1"
                    >
                      {inv.status}
                    </Badge>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: "emerald";
}) {
  return (
    <div className="relative rounded-2xl border border-ink-200 bg-white p-5 overflow-hidden">
      <div
        className={`absolute top-5 right-5 h-9 w-9 rounded-xl flex items-center justify-center ${
          accent === "emerald" ? "bg-emerald-50 text-emerald-600" : "bg-ink-100 text-ink-500"
        }`}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="text-sm text-ink-500">{label}</div>
      <div className="mt-2 font-display text-3xl tracking-tight text-ink-900">
        {value}
      </div>
      <div className="mt-1 text-xs text-ink-500">{sub}</div>
    </div>
  );
}
