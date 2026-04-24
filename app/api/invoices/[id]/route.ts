import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

const ItemSchema = z.object({
  description: z.string().min(1),
  quantity: z.coerce.number().min(0).default(1),
  rate: z.coerce.number().default(0),
});

const UpdateSchema = z.object({
  clientId: z.string().nullable().optional(),
  number: z.string().optional(),
  status: z.enum(["draft", "sent", "paid", "overdue"]).optional(),
  issueDate: z.coerce.date().optional(),
  dueDate: z.coerce.date().optional(),
  currency: z.string().min(3).max(6).optional(),
  taxRate: z.coerce.number().min(0).max(100).optional(),
  discount: z.coerce.number().min(0).optional(),
  notes: z.string().optional().nullable(),
  terms: z.string().optional().nullable(),
  items: z.array(ItemSchema).optional(),
});

const round = (n: number) => Math.round(n * 100) / 100;

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const invoice = await prisma.invoice.findFirst({
    where: { id, userId: user.id },
    include: { items: true, client: true },
  });
  if (!invoice) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ invoice });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const existing = await prisma.invoice.findFirst({
    where: { id, userId: user.id },
    include: { items: true },
  });
  if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });

  const body = await req.json();
  const parsed = UpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }
  const data = parsed.data;

  const items = data.items ?? existing.items;
  const taxRate = data.taxRate ?? existing.taxRate;
  const discount = data.discount ?? existing.discount;
  const subtotal = items.reduce((s, i) => s + i.quantity * i.rate, 0);
  const discounted = Math.max(0, subtotal - discount);
  const taxAmount = discounted * (taxRate / 100);
  const total = discounted + taxAmount;

  const updated = await prisma.invoice.update({
    where: { id },
    data: {
      clientId: data.clientId ?? undefined,
      number: data.number ?? undefined,
      status: data.status ?? undefined,
      issueDate: data.issueDate ?? undefined,
      dueDate: data.dueDate ?? undefined,
      currency: data.currency ?? undefined,
      taxRate,
      discount,
      notes: data.notes ?? undefined,
      terms: data.terms ?? undefined,
      subtotal: round(subtotal),
      taxAmount: round(taxAmount),
      total: round(total),
      ...(data.items
        ? {
            items: {
              deleteMany: {},
              create: data.items.map((item, i) => ({
                description: item.description,
                quantity: item.quantity,
                rate: item.rate,
                amount: round(item.quantity * item.rate),
                position: i,
              })),
            },
          }
        : {}),
    },
    include: { items: true, client: true },
  });

  return NextResponse.json({ invoice: updated });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const existing = await prisma.invoice.findFirst({
    where: { id, userId: user.id },
  });
  if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });
  await prisma.invoice.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
