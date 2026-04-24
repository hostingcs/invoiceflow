import { prisma } from "./db";
import { getPlan } from "./plans";

export async function getMonthlyInvoiceCount(userId: string) {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  return prisma.invoice.count({
    where: { userId, createdAt: { gte: start } },
  });
}

export async function canCreateInvoice(userId: string, plan: string | null | undefined) {
  const limit = getPlan(plan).limits.invoicesPerMonth;
  if (limit === Infinity) return { ok: true as const };
  const used = await getMonthlyInvoiceCount(userId);
  if (used >= limit) {
    return { ok: false as const, used, limit, reason: "monthly_invoice_limit" };
  }
  return { ok: true as const, used, limit };
}

export async function canCreateClient(userId: string, plan: string | null | undefined) {
  const limit = getPlan(plan).limits.clients;
  if (limit === Infinity) return { ok: true as const };
  const used = await prisma.client.count({ where: { userId } });
  if (used >= limit) {
    return { ok: false as const, used, limit, reason: "client_limit" };
  }
  return { ok: true as const, used, limit };
}
