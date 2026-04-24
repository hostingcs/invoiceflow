"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Loader2, Check } from "lucide-react";

const currencies = [
  "USD",
  "EUR",
  "GBP",
  "CAD",
  "AUD",
  "CHF",
  "JPY",
  "SEK",
  "NOK",
  "BRL",
  "INR",
];

export function SettingsForm({
  user,
}: {
  user: {
    name: string;
    businessName: string;
    businessEmail: string;
    businessAddress: string;
    businessPhone: string;
    taxId: string;
    currency: string;
  };
}) {
  const router = useRouter();
  const [state, setState] = useState(user);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      const res = await fetch("/api/user", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(state),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  const update = <K extends keyof typeof state>(k: K) => (v: string) =>
    setState((s) => ({ ...s, [k]: v }));

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-ink-200 bg-white p-6 space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            value={state.name}
            onChange={(e) => update("name")(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="businessName">Business name</Label>
          <Input
            id="businessName"
            placeholder="Appears on invoices"
            value={state.businessName}
            onChange={(e) => update("businessName")(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="businessEmail">Business email</Label>
          <Input
            id="businessEmail"
            type="email"
            placeholder="hello@yourbiz.com"
            value={state.businessEmail}
            onChange={(e) => update("businessEmail")(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="businessPhone">Phone</Label>
          <Input
            id="businessPhone"
            value={state.businessPhone}
            onChange={(e) => update("businessPhone")(e.target.value)}
          />
        </div>
        <div className="space-y-1.5 md:col-span-2">
          <Label htmlFor="businessAddress">Business address</Label>
          <Textarea
            id="businessAddress"
            rows={2}
            placeholder="Street, City, Country"
            value={state.businessAddress}
            onChange={(e) => update("businessAddress")(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="taxId">Tax ID</Label>
          <Input
            id="taxId"
            placeholder="VAT, EIN, etc."
            value={state.taxId}
            onChange={(e) => update("taxId")(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="currency">Default currency</Label>
          <Select
            id="currency"
            value={state.currency}
            onChange={(e) => update("currency")(e.target.value)}
          >
            {currencies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div className="flex items-center justify-end gap-3 pt-2">
        {saved && (
          <span className="inline-flex items-center gap-1.5 text-sm text-emerald-700">
            <Check className="h-4 w-4" />
            Saved
          </span>
        )}
        <Button type="submit" variant="brand" disabled={saving}>
          {saving ? <Loader2 className="animate-spin" /> : null}
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
