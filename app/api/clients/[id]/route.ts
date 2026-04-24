import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

const Schema = z.object({
  name: z.string().min(1).max(120).optional(),
  email: z.string().email().optional().or(z.literal("")),
  company: z.string().optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  notes: z.string().optional().or(z.literal("")),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const existing = await prisma.client.findFirst({
    where: { id, userId: user.id },
  });
  if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });

  const body = await req.json();
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }
  const data = parsed.data;
  const client = await prisma.client.update({
    where: { id },
    data: {
      name: data.name ?? undefined,
      email: data.email !== undefined ? data.email || null : undefined,
      company: data.company !== undefined ? data.company || null : undefined,
      address: data.address !== undefined ? data.address || null : undefined,
      phone: data.phone !== undefined ? data.phone || null : undefined,
      notes: data.notes !== undefined ? data.notes || null : undefined,
    },
  });
  return NextResponse.json({ client });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const existing = await prisma.client.findFirst({
    where: { id, userId: user.id },
  });
  if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });
  await prisma.client.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
