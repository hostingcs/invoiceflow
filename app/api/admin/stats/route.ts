import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/admin";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const [
    userCount,
    proCount,
    invoiceCount,
    clientCount,
    totalRevenue,
    paidCount,
    emailCount,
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
  ]);

  return NextResponse.json({
    stats: {
      userCount,
      proCount,
      invoiceCount,
      clientCount,
      paidCount,
      totalRevenue: totalRevenue._sum.total ?? 0,
      emailCount,
    },
  });
}
