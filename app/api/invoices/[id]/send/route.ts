import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { sendEmail, invoiceEmail } from "@/lib/email";
import { formatCurrency, formatDate } from "@/lib/utils";

const Schema = z.object({
  to: z.string().email().optional(),
  message: z.string().optional(),
});

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;

  const invoice = await prisma.invoice.findFirst({
    where: { id, userId: user.id },
    include: { client: true },
  });
  if (!invoice) return NextResponse.json({ error: "not found" }, { status: 404 });

  const body = await req.json().catch(() => ({}));
  const parsed = Schema.safeParse(body);
  const to =
    (parsed.success ? parsed.data.to : undefined) ??
    invoice.client?.email ??
    undefined;
  const message = parsed.success ? parsed.data.message : undefined;

  if (!to) {
    return NextResponse.json(
      { error: "No recipient email (client has no email on file)." },
      { status: 400 }
    );
  }

  const businessName =
    user.businessName ?? user.name ?? "Your business";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const invoiceUrl = `${appUrl}/invoices/${invoice.id}`;
  const mail = invoiceEmail({
    businessName,
    number: invoice.number,
    total: formatCurrency(invoice.total, invoice.currency),
    currency: invoice.currency,
    dueDate: formatDate(invoice.dueDate),
    invoiceUrl,
    message,
  });

  const res = await sendEmail({
    to,
    subject: mail.subject,
    html: mail.html,
    type: "invoice",
    userId: user.id,
    invoiceId: invoice.id,
  });

  if (invoice.status === "draft") {
    await prisma.invoice.update({
      where: { id: invoice.id },
      data: { status: "sent" },
    });
  }

  return NextResponse.json({ ok: res.ok, dev: "dev" in res ? res.dev : false });
}
