"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ClientDialog } from "./client-dialog";
import { Pencil, Plus, Trash2, Users } from "lucide-react";

interface Client {
  id: string;
  name: string;
  email: string | null;
  company: string | null;
  address: string | null;
  phone: string | null;
  notes: string | null;
  _count: { invoices: number };
}

export function ClientsList({ clients }: { clients: Client[] }) {
  const router = useRouter();
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  async function onDelete(id: string) {
    if (!confirm("Delete this client? Their existing invoices stay.")) return;
    setPendingDelete(id);
    const res = await fetch(`/api/clients/${id}`, { method: "DELETE" });
    setPendingDelete(null);
    if (res.ok) router.refresh();
  }

  if (clients.length === 0) {
    return (
      <div className="rounded-3xl border border-ink-200 bg-white p-16 text-center">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-to-b from-brand-50 to-brand-100 flex items-center justify-center text-brand-600">
          <Users className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-display text-3xl tracking-tight text-ink-900">
          No clients yet.
        </h2>
        <p className="mt-2 text-ink-500 max-w-sm mx-auto">
          Add clients once — we&apos;ll pre-fill their info on every invoice.
        </p>
        <div className="mt-6 inline-block">
          <ClientDialog
            trigger={
              <Button variant="brand" size="lg">
                <Plus />
                Add your first client
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-ink-200 bg-white overflow-hidden">
      <ul className="divide-y divide-ink-100">
        {clients.map((c) => (
          <li
            key={c.id}
            className="flex items-center gap-4 p-5 hover:bg-ink-50/40 transition-colors"
          >
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center font-medium text-brand-700">
              {c.name[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <div className="text-sm font-medium text-ink-900 truncate">
                  {c.name}
                </div>
                {c.company && (
                  <span className="text-xs text-ink-500">· {c.company}</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-xs text-ink-500 truncate">
                {c.email && <span>{c.email}</span>}
                <span>
                  {c._count.invoices}{" "}
                  {c._count.invoices === 1 ? "invoice" : "invoices"}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <ClientDialog
                client={c}
                trigger={
                  <Button variant="ghost" size="icon" aria-label="Edit client">
                    <Pencil className="h-4 w-4" />
                  </Button>
                }
              />
              <Button
                variant="ghost"
                size="icon"
                aria-label="Delete client"
                onClick={() => onDelete(c.id)}
                disabled={pendingDelete === c.id}
                className="text-ink-400 hover:text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
