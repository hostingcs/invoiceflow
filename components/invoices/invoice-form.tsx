"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { formatCurrency, generateInvoiceNumber } from "@/lib/utils";
import { Plus, Trash2, Loader2 } from "lucide-react";

interface Client {
  id: string;
  name: string;
  email: string | null;
  company: string | null;
  address: string | null;
}

interface Item {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

interface InvoiceFormProps {
  clients: Client[];
  userCurrency: string;
  existing?: {
    id: string;
    number: string;
    clientId: string | null;
    status: string;
    issueDate: Date | string;
    dueDate: Date | string;
    currency: string;
    taxRate: number;
    discount: number;
    notes: string | null;
    terms: string | null;
    items: { description: string; quantity: number; rate: number }[];
  };
  lastNumber?: string | null;
}

const currencies = [
  { code: "USD", label: "USD — US Dollar" },
  { code: "EUR", label: "EUR — Euro" },
  { code: "GBP", label: "GBP — British Pound" },
  { code: "CAD", label: "CAD — Canadian Dollar" },
  { code: "AUD", label: "AUD — Australian Dollar" },
  { code: "CHF", label: "CHF — Swiss Franc" },
  { code: "JPY", label: "JPY — Japanese Yen" },
  { code: "SEK", label: "SEK — Swedish Krona" },
  { code: "NOK", label: "NOK — Norwegian Krone" },
  { code: "BRL", label: "BRL — Brazilian Real" },
  { code: "INR", label: "INR — Indian Rupee" },
];

function toInputDate(d: Date | string) {
  const date = typeof d === "string" ? new Date(d) : d;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function InvoiceForm({
  clients,
  userCurrency,
  existing,
  lastNumber,
}: InvoiceFormProps) {
  const router = useRouter();
  const today = new Date();
  const plus30 = new Date();
  plus30.setDate(plus30.getDate() + 30);

  const [number, setNumber] = useState(
    existing?.number ?? generateInvoiceNumber(lastNumber)
  );
  const [clientId, setClientId] = useState<string>(existing?.clientId ?? "");
  const [status, setStatus] = useState(existing?.status ?? "draft");
  const [issueDate, setIssueDate] = useState(
    existing ? toInputDate(existing.issueDate) : toInputDate(today)
  );
  const [dueDate, setDueDate] = useState(
    existing ? toInputDate(existing.dueDate) : toInputDate(plus30)
  );
  const [currency, setCurrency] = useState(
    existing?.currency ?? userCurrency ?? "USD"
  );
  const [taxRate, setTaxRate] = useState(existing?.taxRate ?? 0);
  const [discount, setDiscount] = useState(existing?.discount ?? 0);
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [terms, setTerms] = useState(
    existing?.terms ?? "Payment due within 30 days. Thank you for your business."
  );

  const [items, setItems] = useState<Item[]>(
    existing?.items.length
      ? existing.items.map((i, idx) => ({
          id: String(idx),
          description: i.description,
          quantity: i.quantity,
          rate: i.rate,
        }))
      : [{ id: crypto.randomUUID(), description: "", quantity: 1, rate: 0 }]
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totals = useMemo(() => {
    const subtotal = items.reduce(
      (s, i) => s + Number(i.quantity || 0) * Number(i.rate || 0),
      0
    );
    const discounted = Math.max(0, subtotal - Number(discount || 0));
    const taxAmount = discounted * (Number(taxRate || 0) / 100);
    const total = discounted + taxAmount;
    return { subtotal, taxAmount, total };
  }, [items, taxRate, discount]);

  function addItem() {
    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), description: "", quantity: 1, rate: 0 },
    ]);
  }
  function removeItem(id: string) {
    setItems((prev) => (prev.length > 1 ? prev.filter((i) => i.id !== id) : prev));
  }
  function updateItem(id: string, patch: Partial<Item>) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const payload = {
        clientId: clientId || null,
        number,
        status,
        issueDate: new Date(issueDate).toISOString(),
        dueDate: new Date(dueDate).toISOString(),
        currency,
        taxRate: Number(taxRate) || 0,
        discount: Number(discount) || 0,
        notes: notes || null,
        terms: terms || null,
        items: items
          .filter((i) => i.description.trim())
          .map((i) => ({
            description: i.description,
            quantity: Number(i.quantity) || 0,
            rate: Number(i.rate) || 0,
          })),
      };
      if (payload.items.length === 0) {
        setError("Add at least one line item with a description.");
        return;
      }
      const url = existing ? `/api/invoices/${existing.id}` : "/api/invoices";
      const method = existing ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong");
        return;
      }
      const id = existing?.id ?? data.invoice.id;
      router.push(`/invoices/${id}`);
      router.refresh();
    } catch {
      setError("Network error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {error && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-100">
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-ink-200 bg-white p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="number">Invoice number</Label>
            <Input
              id="number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="status">Status</Label>
            <Select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="client">Client</Label>
            <Select
              id="client"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
            >
              <option value="">— No client —</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                  {c.company ? ` · ${c.company}` : ""}
                </option>
              ))}
            </Select>
            {clients.length === 0 && (
              <p className="text-xs text-ink-500">
                No clients yet.{" "}
                <Link
                  href="/clients"
                  className="text-brand-700 hover:underline"
                >
                  Add one
                </Link>
                .
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="currency">Currency</Label>
            <Select
              id="currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="issueDate">Issue date</Label>
            <Input
              id="issueDate"
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="dueDate">Due date</Label>
            <Input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-ink-200 bg-white p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-ink-900">Line items</h3>
            <p className="text-sm text-ink-500">
              Describe the work and set a rate. We&apos;ll do the math.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={addItem}>
            <Plus />
            Add item
          </Button>
        </div>

        <div className="space-y-2">
          <div className="hidden md:grid grid-cols-[1fr_100px_140px_140px_40px] gap-3 px-3 pb-1 text-xs font-medium text-ink-500 uppercase tracking-wider">
            <div>Description</div>
            <div className="text-right">Qty</div>
            <div className="text-right">Rate</div>
            <div className="text-right">Amount</div>
            <div></div>
          </div>
          {items.map((item) => {
            const amount = Number(item.quantity || 0) * Number(item.rate || 0);
            return (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-[1fr_100px_140px_140px_40px] gap-3 items-center"
              >
                <Input
                  placeholder="What did you do?"
                  value={item.description}
                  onChange={(e) =>
                    updateItem(item.id, { description: e.target.value })
                  }
                />
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  className="text-right"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(item.id, { quantity: Number(e.target.value) })
                  }
                />
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  className="text-right"
                  value={item.rate}
                  onChange={(e) =>
                    updateItem(item.id, { rate: Number(e.target.value) })
                  }
                />
                <div className="text-right font-medium text-ink-900 px-3 text-sm">
                  {formatCurrency(amount, currency)}
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  disabled={items.length <= 1}
                  aria-label="Remove item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-ink-200 bg-white p-6 space-y-5">
          <h3 className="font-semibold text-ink-900">Adjustments</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="taxRate">Tax rate (%)</Label>
              <Input
                id="taxRate"
                type="number"
                step="0.01"
                min="0"
                max="100"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="discount">Discount</Label>
              <Input
                id="discount"
                type="number"
                step="0.01"
                min="0"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="notes">Notes (shown on invoice)</Label>
            <Textarea
              id="notes"
              rows={3}
              value={notes}
              placeholder="Thank you for working with us…"
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="terms">Terms</Label>
            <Textarea
              id="terms"
              rows={2}
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-ink-200 bg-white p-6">
          <h3 className="font-semibold text-ink-900">Totals</h3>
          <p className="text-sm text-ink-500">Auto-calculated preview.</p>
          <div className="mt-6 space-y-2.5 text-sm">
            <div className="flex justify-between text-ink-600">
              <span>Subtotal</span>
              <span>{formatCurrency(totals.subtotal, currency)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-ink-600">
                <span>Discount</span>
                <span>−{formatCurrency(Number(discount), currency)}</span>
              </div>
            )}
            {taxRate > 0 && (
              <div className="flex justify-between text-ink-600">
                <span>Tax ({taxRate}%)</span>
                <span>{formatCurrency(totals.taxAmount, currency)}</span>
              </div>
            )}
            <div className="pt-3 mt-2 border-t border-ink-100 flex items-baseline justify-between">
              <span className="text-ink-900 font-medium">Total</span>
              <span className="font-display text-4xl text-ink-900 tracking-tight">
                {formatCurrency(totals.total, currency)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <Link href="/invoices">
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </Link>
        <Button type="submit" variant="brand" disabled={submitting}>
          {submitting ? <Loader2 className="animate-spin" /> : null}
          {submitting
            ? "Saving…"
            : existing
              ? "Save invoice"
              : "Create invoice"}
        </Button>
      </div>
    </form>
  );
}
