import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { canCreateInvoice } from "@/lib/usage";
import { generateInvoiceNumber } from "@/lib/utils";

const ItemSchema = z.object({
  description: z.string().min(1),
  quantity: z.coerce.number().min(0).default(1),
  rate: z.coerce.number().default(0),
});

const Schema = z.object({
  clientId: z.string().nullable().optional(),
  number: z.string().min(1).optional(),
  status: z.enum(["draft", "sent", "paid", "overdue"]).default("draft"),
  issueDate: z.coerce.date().optional(),
  dueDate: z.coerce.date(),
  currency: z.string().min(3).max(6).default("USD"),
  taxRate: z.coerce.number().min(0).max(100).default(0),
  discount: z.coerce.number().min(0).default(0),
  notes: z.string().optional().nullable(),
  terms: z.string().optional().nullable(),
  items: z.array(ItemSchema).min(1),
});

function computeTotals(
  items: { quantity: number; rate: number }[],
  taxRate: number,
  discount: number
) {
  const subtotal = items.reduce((s, i) => s + i.quantity * i.rate, 0);
  const discounted = Math.max(0, subtotal - discount);
  const taxAmount = discounted * (taxRate / 100);
  const total = discounted + taxAmount;
  return {
    subtotal: round(subtotal),
    taxAmount: round(taxAmount),
    total: round(total),
  };
}
const round = (n: number) => Math.round(n * 100) / 100;

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const invoices = await prisma.invoice.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { client: true, items: true },
  });
  return NextResponse.json({ invoices });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const gate = await canCreateInvoice(user.id, user.plan);
  if (!gate.ok) {
    return NextResponse.json(
      {
        error: "You've hit your monthly invoice limit on the Free plan.",
        reason: gate.reason,
      },
      { status: 402 }
    );
  }

  const body = await req.json();
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }
  const data = parsed.data;

  let number = data.number;
  if (!number) {
    const last = await prisma.invoice.findFirst({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      select: { number: true },
    });
    number = generateInvoiceNumber(last?.number);
  }

  const { subtotal, taxAmount, total } = computeTotals(
    data.items,
    data.taxRate,
    data.discount
  );

  const invoice = await prisma.invoice.create({
    data: {
      userId: user.id,
      clientId: data.clientId ?? null,
      number,
      status: data.status,
      issueDate: data.issueDate ?? new Date(),
      dueDate: data.dueDate,
      currency: data.currency,
      taxRate: data.taxRate,
      discount: data.discount,
      notes: data.notes ?? null,
      terms: data.terms ?? null,
      subtotal,
      taxAmount,
      total,
      items: {
        create: data.items.map((item, i) => ({
          description: item.description,
          quantity: item.quantity,
          rate: item.rate,
          amount: round(item.quantity * item.rate),
          position: i,
        })),
      },
    },
    include: { items: true, client: true },
  });

  return NextResponse.json({ invoice });
}
