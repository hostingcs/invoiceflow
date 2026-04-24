import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/dashboard/page-header";
import { UsersTable } from "./users-table";

export default async function AdminUsersPage() {
  const admin = await requireAdmin();
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      plan: true,
      stripeStatus: true,
      createdAt: true,
      _count: { select: { invoices: true, clients: true } },
    },
  });
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <PageHeader
        title="Users"
        description="Every account on the platform. Promote admins and flip plans inline."
      />
      <div className="mt-8">
        <UsersTable users={users} selfId={admin.id} />
      </div>
    </div>
  );
}
