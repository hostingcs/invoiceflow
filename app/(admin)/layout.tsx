import { requireAdmin } from "@/lib/admin";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();
  return (
    <div className="flex min-h-svh bg-ink-50/60">
      <AdminSidebar user={{ name: user.name, email: user.email }} />
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
