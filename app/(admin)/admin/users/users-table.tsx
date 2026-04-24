"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { Loader2, Trash2 } from "lucide-react";

interface User {
  id: string;
  email: string;
  name: string | null;
  role: string;
  plan: string;
  stripeStatus: string | null;
  createdAt: Date;
  _count: { invoices: number; clients: number };
}

export function UsersTable({
  users,
  selfId,
}: {
  users: User[];
  selfId: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function update(id: string, patch: { role?: string; plan?: string }) {
    setUpdatingId(id);
    await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(patch),
    });
    setUpdatingId(null);
    startTransition(() => router.refresh());
  }

  async function remove(id: string) {
    if (!confirm("Delete this user and all their data? This cannot be undone.")) return;
    setUpdatingId(id);
    await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    setUpdatingId(null);
    startTransition(() => router.refresh());
  }

  return (
    <div className="rounded-2xl border border-ink-200 bg-white overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-ink-50/70 text-xs font-medium uppercase tracking-wider text-ink-500">
              <th className="text-left px-5 py-3.5">User</th>
              <th className="text-left px-5 py-3.5">Role</th>
              <th className="text-left px-5 py-3.5">Plan</th>
              <th className="text-left px-5 py-3.5">Invoices</th>
              <th className="text-left px-5 py-3.5">Clients</th>
              <th className="text-left px-5 py-3.5">Joined</th>
              <th className="px-5 py-3.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {users.map((u) => {
              const isSelf = u.id === selfId;
              return (
                <tr key={u.id} className="hover:bg-ink-50/40">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-200 to-brand-400 flex items-center justify-center text-xs font-medium text-white">
                        {(u.name ?? u.email)[0]?.toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium text-ink-900">
                          {u.name ?? "—"}
                          {isSelf && (
                            <span className="ml-2 text-xs text-ink-500">(you)</span>
                          )}
                        </div>
                        <div className="text-xs text-ink-500">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <Select
                      className="h-8 w-28 text-xs"
                      value={u.role}
                      onChange={(e) => update(u.id, { role: e.target.value })}
                      disabled={isSelf || updatingId === u.id}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </Select>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Select
                        className="h-8 w-24 text-xs"
                        value={u.plan}
                        onChange={(e) => update(u.id, { plan: e.target.value })}
                        disabled={updatingId === u.id}
                      >
                        <option value="free">Free</option>
                        <option value="pro">Pro</option>
                      </Select>
                      {u.stripeStatus && (
                        <Badge variant="outline" className="text-[10px] capitalize">
                          {u.stripeStatus.replaceAll("_", " ")}
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-700">{u._count.invoices}</td>
                  <td className="px-5 py-3 text-ink-700">{u._count.clients}</td>
                  <td className="px-5 py-3 text-ink-600 text-xs">
                    {formatDate(u.createdAt)}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => remove(u.id)}
                      disabled={isSelf || updatingId === u.id}
                      className="text-ink-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30"
                      aria-label="Delete user"
                    >
                      {updatingId === u.id || pending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
