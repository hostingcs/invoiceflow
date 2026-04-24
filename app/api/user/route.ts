import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

const Schema = z.object({
  name: z.string().optional(),
  businessName: z.string().optional(),
  businessEmail: z.string().email().optional().or(z.literal("")),
  businessAddress: z.string().optional(),
  businessPhone: z.string().optional(),
  taxId: z.string().optional(),
  currency: z.string().min(3).max(6).optional(),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }
  const data = parsed.data;
  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      name: data.name ?? undefined,
      businessName: data.businessName ?? undefined,
      businessEmail:
        data.businessEmail !== undefined ? data.businessEmail || null : undefined,
      businessAddress: data.businessAddress ?? undefined,
      businessPhone: data.businessPhone ?? undefined,
      taxId: data.taxId ?? undefined,
      currency: data.currency ?? undefined,
    },
  });
  return NextResponse.json({
    ok: true,
    user: {
      name: updated.name,
      businessName: updated.businessName,
      currency: updated.currency,
    },
  });
}
