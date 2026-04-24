import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { isEmailConfigured } from "@/lib/email";

export default async function AdminEmailsPage() {
  await requireAdmin();
  const [logs, configured] = await Promise.all([
    prisma.emailLog.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: { select: { email: true, name: true } } },
      take: 200,
    }),
    Promise.resolve(isEmailConfigured()),
  ]);
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <PageHeader
        title="Email log"
        description="Every transactional email the app has tried to send."
      />
      {!configured && (
        <div className="mt-6 rounded-xl bg-amber-50 ring-1 ring-inset ring-amber-100 text-amber-800 px-4 py-3 text-sm">
          <strong>Resend not configured.</strong> Emails are logged with status{" "}
          <code>dev_only</code> until you set <code>RESEND_API_KEY</code> and{" "}
          <code>EMAIL_FROM</code> in <code>.env</code>.
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-ink-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-ink-50/70 text-xs font-medium uppercase tracking-wider text-ink-500">
              <th className="text-left px-5 py-3.5">Sent</th>
              <th className="text-left px-5 py-3.5">Type</th>
              <th className="text-left px-5 py-3.5">To</th>
              <th className="text-left px-5 py-3.5">Subject</th>
              <th className="text-left px-5 py-3.5">User</th>
              <th className="text-left px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-ink-500">
                  No emails logged yet.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-ink-50/40">
                  <td className="px-5 py-3 text-xs text-ink-600 tabular-nums whitespace-nowrap">
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                  <td className="px-5 py-3">
                    <Badge variant="outline" className="capitalize">
                      {log.type}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-ink-700">{log.toEmail}</td>
                  <td className="px-5 py-3 text-ink-700 max-w-xs truncate">
                    {log.subject}
                  </td>
                  <td className="px-5 py-3 text-ink-600 text-xs">
                    {log.user?.email ?? "—"}
                  </td>
                  <td className="px-5 py-3">
                    <Badge
                      variant={
                        log.status === "sent"
                          ? "success"
                          : log.status === "failed"
                            ? "danger"
                            : "default"
                      }
                      className="capitalize"
                    >
                      {log.status.replaceAll("_", " ")}
                    </Badge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
