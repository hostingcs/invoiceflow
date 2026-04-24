import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PLANS } from "@/lib/plans";
import { Check } from "lucide-react";

export default function PricingPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="text-center max-w-2xl mx-auto">
        <Badge variant="outline" className="mb-4">
          Pricing
        </Badge>
        <h1 className="font-display text-6xl tracking-tight text-ink-900 leading-tight">
          One price. Simple.
        </h1>
        <p className="mt-4 text-ink-600 text-lg">
          Free for light use. Pro unlocks unlimited invoicing and branding.
          Cancel anytime.
        </p>
      </div>

      <div className="mt-16 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {Object.values(PLANS).map((plan) => (
          <div
            key={plan.id}
            className={
              plan.highlighted
                ? "relative rounded-3xl border-2 border-brand-400 bg-gradient-to-b from-white to-brand-50/40 p-10 shadow-[0_30px_80px_-20px_oklch(0.42_0.18_270/0.3)]"
                : "relative rounded-3xl border border-ink-200 bg-white p-10"
            }
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="brand" className="shadow-sm">
                  Most popular
                </Badge>
              </div>
            )}
            <div className="font-medium text-ink-900 text-lg">{plan.name}</div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-display text-6xl tracking-tight text-ink-900">
                ${plan.priceMonthly}
              </span>
              <span className="text-ink-500">/ month</span>
            </div>
            <p className="mt-3 text-ink-600">{plan.description}</p>
            <ul className="mt-8 space-y-3">
              {plan.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 text-sm text-ink-700"
                >
                  <Check className="h-4 w-4 text-brand-600 mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Link href="/signup" className="mt-10 block">
              <Button
                variant={plan.highlighted ? "brand" : "outline"}
                size="lg"
                className="w-full"
              >
                {plan.cta}
              </Button>
            </Link>
          </div>
        ))}
      </div>

      <p className="mt-12 text-center text-sm text-ink-500">
        Prices in USD. Taxes may apply. Pro billing handled securely by Stripe.
      </p>
    </section>
  );
}
