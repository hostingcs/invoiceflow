"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PLANS } from "@/lib/plans";
import { Check, ExternalLink, Loader2, Sparkles, Wand2 } from "lucide-react";

export function BillingPanel({
  plan,
  stripeReady,
  hasSubscription,
  spoofEnabled,
  stripeStatus,
}: {
  plan: string;
  stripeReady: boolean;
  hasSubscription: boolean;
  spoofEnabled: boolean;
  stripeStatus: string | null;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState<
    "checkout" | "portal" | "spoof_on" | "spoof_off" | null
  >(null);

  async function startCheckout() {
    setLoading("checkout");
    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else alert(data.error ?? "Stripe isn't configured.");
    } finally {
      setLoading(null);
    }
  }
  async function openPortal() {
    setLoading("portal");
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else alert(data.error ?? "Stripe portal unavailable.");
    } finally {
      setLoading(null);
    }
  }
  async function spoofUpgrade() {
    setLoading("spoof_on");
    try {
      const res = await fetch("/api/dev/upgrade", { method: "POST" });
      if (res.ok) router.refresh();
      else alert("Spoof upgrade failed.");
    } finally {
      setLoading(null);
    }
  }
  async function spoofDowngrade() {
    setLoading("spoof_off");
    try {
      const res = await fetch("/api/dev/upgrade", { method: "DELETE" });
      if (res.ok) router.refresh();
    } finally {
      setLoading(null);
    }
  }

  const isPro = plan === "pro";
  const isDevSpoofed = stripeStatus === "dev_spoof";
  const isAdminGranted = stripeStatus === "admin_granted";

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-ink-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-ink-900">Current plan</h3>
              <Badge variant={isPro ? "brand" : "default"}>
                {isPro ? "Pro" : "Free"}
              </Badge>
              {isDevSpoofed && (
                <Badge variant="warning">
                  <Wand2 className="h-3 w-3" />
                  Dev spoof
                </Badge>
              )}
              {isAdminGranted && (
                <Badge variant="brand">Admin granted</Badge>
              )}
            </div>
            <p className="text-sm text-ink-500 mt-1">
              {isPro
                ? "Unlimited invoices, custom branding, priority support."
                : "3 invoices per month, up to 5 clients."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isPro && hasSubscription && (
              <Button variant="outline" onClick={openPortal} disabled={loading !== null}>
                {loading === "portal" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ExternalLink className="h-4 w-4" />
                )}
                Manage subscription
              </Button>
            )}
            {isPro && isDevSpoofed && spoofEnabled && (
              <Button
                variant="outline"
                onClick={spoofDowngrade}
                disabled={loading !== null}
              >
                {loading === "spoof_off" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                Cancel dev upgrade
              </Button>
            )}
          </div>
        </div>
      </div>

      {!isPro && (
        <div className="relative rounded-3xl border-2 border-brand-300 bg-gradient-to-b from-white to-brand-50/40 p-8 overflow-hidden">
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-brand-200/40 blur-3xl" />
          <div className="absolute top-4 right-4">
            <Badge variant="brand">
              <Sparkles className="h-3 w-3" />
              Recommended
            </Badge>
          </div>
          <div className="max-w-md">
            <div className="font-medium text-ink-900">{PLANS.pro.name}</div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-display text-5xl tracking-tight text-ink-900">
                ${PLANS.pro.priceMonthly}
              </span>
              <span className="text-ink-500">/ month</span>
            </div>
            <p className="mt-2 text-ink-600 text-sm">{PLANS.pro.description}</p>
            <ul className="mt-5 space-y-2">
              {PLANS.pro.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-sm text-ink-700"
                >
                  <Check className="h-4 w-4 text-brand-600 mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {stripeReady && (
                <Button
                  variant="brand"
                  size="lg"
                  onClick={startCheckout}
                  disabled={loading !== null}
                >
                  {loading === "checkout" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : null}
                  Upgrade with Stripe
                </Button>
              )}
              {spoofEnabled && (
                <Button
                  variant={stripeReady ? "outline" : "brand"}
                  size="lg"
                  onClick={spoofUpgrade}
                  disabled={loading !== null}
                >
                  {loading === "spoof_on" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="h-4 w-4" />
                  )}
                  Simulate upgrade (dev)
                </Button>
              )}
            </div>
            {!stripeReady && !spoofEnabled && (
              <div className="mt-5 rounded-xl bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-100 px-4 py-3 text-sm">
                <strong>Upgrades disabled.</strong> Set up Stripe or enable{" "}
                <code className="mx-1 rounded bg-white px-1.5 py-0.5 text-xs ring-1 ring-inset ring-amber-200">
                  DEV_ALLOW_SPOOF_BILLING=1
                </code>
                in <code className="rounded bg-white px-1.5 py-0.5 text-xs ring-1 ring-inset ring-amber-200">.env</code>.
              </div>
            )}
            {!stripeReady && spoofEnabled && (
              <p className="mt-3 text-xs text-ink-500">
                Stripe isn&apos;t configured. Simulate upgrade skips payment for
                local testing.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
