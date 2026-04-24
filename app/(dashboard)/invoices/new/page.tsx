import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/dashboard/page-header";
import { InvoiceForm } from "@/components/invoices/invoice-form";
import { canCreateInvoice } from "@/lib/usage";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export default async function NewInvoicePage() {
  const user = await requireUser();
  const [clients, last, gate] = await Promise.all([
    prisma.client.findMany({
      where: { userId: user.id },
      orderBy: { name: "asc" },
    }),
    prisma.invoice.findFirst({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      select: { number: true },
    }),
    canCreateInvoice(user.id, user.plan),
  ]);

  if (!gate.ok) {
    return (
      <div className="p-6 md:p-10 max-w-3xl mx-auto">
        <PageHeader
          title="Monthly limit reached"
          description="You've used all your free invoices for this month."
        />
        <div className="mt-8 rounded-3xl border-2 border-brand-300 bg-gradient-to-b from-white to-brand-50/40 p-10 text-center">
          <div className="mx-auto h-12 w-12 rounded-xl bg-gradient-to-b from-brand-500 to-brand-700 text-white flex items-center justify-center">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="mt-5 font-display text-3xl text-ink-900">
            Go Pro and invoice without limits.
          </h2>
          <p className="mt-2 text-ink-500">
            $12/month · unlimited invoices · custom branding · cancel anytime.
          </p>
          <Link href="/settings#billing" className="mt-6 inline-block">
            <Button variant="brand" size="lg">
              Upgrade to Pro
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <PageHeader
        title="New invoice"
        description="Fill in the details below. We'll handle the design."
      />
      <div className="mt-8">
        <InvoiceForm
          clients={clients}
          userCurrency={user.currency}
          lastNumber={last?.number}
        />
      </div>
    </div>
  );
}
