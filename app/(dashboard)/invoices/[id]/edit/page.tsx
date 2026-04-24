import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/dashboard/page-header";
import { InvoiceForm } from "@/components/invoices/invoice-form";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default async function EditInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const [invoice, clients] = await Promise.all([
    prisma.invoice.findFirst({
      where: { id, userId: user.id },
      include: { items: { orderBy: { position: "asc" } } },
    }),
    prisma.client.findMany({
      where: { userId: user.id },
      orderBy: { name: "asc" },
    }),
  ]);
  if (!invoice) notFound();

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Link href={`/invoices/${invoice.id}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back to invoice
          </Button>
        </Link>
      </div>
      <PageHeader
        title={`Edit ${invoice.number}`}
        description="Make changes and save to update this invoice."
      />
      <div className="mt-8">
        <InvoiceForm
          clients={clients}
          userCurrency={user.currency}
          existing={{
            id: invoice.id,
            number: invoice.number,
            clientId: invoice.clientId,
            status: invoice.status,
            issueDate: invoice.issueDate,
            dueDate: invoice.dueDate,
            currency: invoice.currency,
            taxRate: invoice.taxRate,
            discount: invoice.discount,
            notes: invoice.notes,
            terms: invoice.terms,
            items: invoice.items.map((i) => ({
              description: i.description,
              quantity: i.quantity,
              rate: i.rate,
            })),
          }}
        />
      </div>
    </div>
  );
}
