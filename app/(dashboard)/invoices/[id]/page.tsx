import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { InvoiceTemplate } from "@/components/invoices/invoice-template";
import { InvoiceActions } from "@/components/invoices/invoice-actions";
import { SendInvoiceDialog } from "@/components/invoices/send-invoice-dialog";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, Pencil } from "lucide-react";

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const invoice = await prisma.invoice.findFirst({
    where: { id, userId: user.id },
    include: { items: { orderBy: { position: "asc" } }, client: true },
  });
  if (!invoice) notFound();

  const showBrand = user.plan !== "pro";

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <div className="flex items-center justify-between gap-4 pb-6 border-b border-ink-100 no-print">
        <Link
          href="/invoices"
          className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900"
        >
          <ArrowLeft className="h-4 w-4" />
          All invoices
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`/invoices/${invoice.id}/edit`}>
            <Button variant="outline" size="sm">
              <Pencil className="h-4 w-4" />
              Edit
            </Button>
          </Link>
          <SendInvoiceDialog
            invoiceId={invoice.id}
            invoiceNumber={invoice.number}
            defaultTo={invoice.client?.email ?? ""}
            trigger={
              <Button variant="outline" size="sm">
                <Mail className="h-4 w-4" />
                Send
              </Button>
            }
          />
          <InvoiceActions id={invoice.id} status={invoice.status} />
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-ink-200 bg-white p-0 overflow-hidden shadow-[0_20px_60px_-20px_oklch(0_0_0/0.12)]">
        <InvoiceTemplate
          business={{
            name: user.businessName ?? user.name,
            email: user.businessEmail ?? user.email,
            address: user.businessAddress,
            phone: user.businessPhone,
            taxId: user.taxId,
          }}
          client={
            invoice.client
              ? {
                  name: invoice.client.name,
                  email: invoice.client.email,
                  company: invoice.client.company,
                  address: invoice.client.address,
                }
              : null
          }
          invoice={invoice}
          showFooterBrand={showBrand}
        />
      </div>
    </div>
  );
}
