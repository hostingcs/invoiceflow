"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mail, X, Check } from "lucide-react";

export function SendInvoiceDialog({
  invoiceId,
  defaultTo,
  invoiceNumber,
  trigger,
}: {
  invoiceId: string;
  defaultTo: string;
  invoiceNumber: string;
  trigger: React.ReactElement;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <span onClick={() => setOpen(true)}>{trigger}</span>
      {open && (
        <Modal
          invoiceId={invoiceId}
          defaultTo={defaultTo}
          invoiceNumber={invoiceNumber}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

function Modal({
  invoiceId,
  defaultTo,
  invoiceNumber,
  onClose,
}: {
  invoiceId: string;
  defaultTo: string;
  invoiceNumber: string;
  onClose: () => void;
}) {
  const router = useRouter();
  const firstRef = useRef<HTMLInputElement>(null);
  const [to, setTo] = useState(defaultTo);
  const [message, setMessage] = useState(
    `Hi there —\n\nPlease find invoice ${invoiceNumber} attached. Let me know if you have any questions.\n\nThanks!`
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<null | { dev?: boolean }>(null);

  useEffect(() => {
    firstRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  async function onSend() {
    setError(null);
    setSaving(true);
    try {
      const res = await fetch(`/api/invoices/${invoiceId}/send`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ to, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong");
        return;
      }
      setSent({ dev: Boolean(data.dev) });
      router.refresh();
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink-900/30 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-ink-100 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-ink-100">
          <div>
            <h2 className="font-display text-2xl tracking-tight text-ink-900">
              Send invoice
            </h2>
            <p className="text-sm text-ink-500 mt-0.5">
              Email this invoice straight to your client.
            </p>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:text-ink-900 hover:bg-ink-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {sent ? (
          <div className="p-8 text-center">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Check className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-medium text-ink-900">
              {sent.dev ? "Email logged (dev mode)" : "Email sent"}
            </h3>
            <p className="mt-1 text-sm text-ink-500">
              {sent.dev
                ? "Resend isn't configured, so we logged the email instead of delivering it."
                : `We emailed ${to} and marked the invoice as Sent.`}
            </p>
            <Button variant="brand" onClick={onClose} className="mt-6">
              Done
            </Button>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="send-to">To</Label>
              <Input
                id="send-to"
                ref={firstRef}
                type="email"
                value={to}
                required
                onChange={(e) => setTo(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="send-message">Message</Label>
              <Textarea
                id="send-message"
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            {error && (
              <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-inset ring-red-100">
                {error}
              </div>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                type="button"
                variant="brand"
                onClick={onSend}
                disabled={saving || !to}
              >
                {saving ? <Loader2 className="animate-spin" /> : <Mail className="h-4 w-4" />}
                {saving ? "Sending…" : "Send invoice"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
