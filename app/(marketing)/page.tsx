import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InvoiceMockup } from "@/components/marketing/invoice-mockup";
import { PLANS } from "@/lib/plans";
import {
  ArrowRight,
  Check,
  FileText,
  Sparkles,
  Users,
  Download,
  Repeat,
  Wallet,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Beautiful templates",
    copy: "Typography-first invoice designs that look great on screen and in print. No fiddling with spacing.",
  },
  {
    icon: Download,
    title: "One-click PDFs",
    copy: "Export crisp PDFs ready to send. Clients see a polished document, not a screenshot.",
  },
  {
    icon: Users,
    title: "Client directory",
    copy: "Store addresses, emails, and notes once. Pre-fill new invoices in a single click.",
  },
  {
    icon: Repeat,
    title: "Recurring ready",
    copy: "Duplicate last month's invoice with one click. Change the dates and it's done.",
  },
  {
    icon: Wallet,
    title: "Stripe-powered billing",
    copy: "Upgrade or cancel anytime through Stripe's secure customer portal. No contracts.",
  },
  {
    icon: Sparkles,
    title: "Built for focus",
    copy: "A dashboard that feels calm. Less chrome, more clarity, zero dark patterns.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[900px] rounded-full bg-brand-200/40 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-28 lg:pt-28">
          <div className="flex flex-col items-center text-center animate-fade-up">
            <Badge variant="brand" className="mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              New · Recurring invoice templates
            </Badge>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tight text-ink-900 max-w-3xl leading-[1.05]">
              Invoicing that actually feels good.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-600 leading-relaxed">
              Send beautiful, professional invoices in seconds. Track what&apos;s
              paid. Get back to the work you love — not the paperwork.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center gap-3">
              <Link href="/signup">
                <Button variant="brand" size="lg">
                  Start free · no card required <ArrowRight />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg">
                  See how it works
                </Button>
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-5 text-xs text-ink-500">
              <div className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-600" /> Free forever
                for 3 invoices / month
              </div>
              <div className="h-3 w-px bg-ink-200 hidden sm:block" />
              <div className="hidden sm:flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-600" /> No credit
                card to start
              </div>
            </div>
          </div>

          <div className="mt-20">
            <InvoiceMockup />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="border-y border-ink-100 py-10">
          <p className="text-center text-xs font-medium uppercase tracking-[0.18em] text-ink-500 mb-8">
            Loved by independent studios and solo operators
          </p>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-x-6 gap-y-6 items-center justify-items-center">
            {["Studio Mira", "Northwind", "Parallax", "Glow Labs", "Outpost", "Kindred"].map(
              (name) => (
                <span
                  key={name}
                  className="font-display text-xl text-ink-400 tracking-tight"
                >
                  {name}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <Badge variant="outline" className="mb-4">
            Why InvoiceFlow
          </Badge>
          <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-ink-900 leading-tight">
            The boring parts of billing, made delightful.
          </h2>
          <p className="mt-4 text-ink-600 text-lg">
            Every feature is designed around a simple promise: spend less time
            on invoices, more time on the work.
          </p>
        </div>

        <div className="mt-14 grid gap-px bg-ink-100 rounded-3xl overflow-hidden border border-ink-100 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group bg-white p-8 sm:p-10 hover:bg-ink-50/40 transition-colors"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-brand-50 to-brand-100 text-brand-700 ring-1 ring-inset ring-brand-200/60">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink-900">
                {f.title}
              </h3>
              <p className="mt-2 text-ink-600 leading-relaxed">{f.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="relative rounded-3xl border border-ink-100 bg-gradient-to-br from-ink-50 via-white to-brand-50/60 p-10 sm:p-14 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
          <div className="grid md:grid-cols-2 gap-10 items-center relative">
            <div>
              <Badge variant="brand" className="mb-4">
                How it works
              </Badge>
              <h3 className="font-display text-4xl tracking-tight text-ink-900 leading-tight">
                From zero to invoice sent in 60 seconds.
              </h3>
              <ol className="mt-8 space-y-5">
                {[
                  {
                    n: "01",
                    t: "Add your business details",
                    d: "Your logo, address, and tax ID live in one place.",
                  },
                  {
                    n: "02",
                    t: "Pick a client, add line items",
                    d: "Autocomplete, quantities, tax — it just works.",
                  },
                  {
                    n: "03",
                    t: "Preview, download, send",
                    d: "PDF is one click away. Print-ready and beautiful.",
                  },
                ].map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <div className="font-mono text-xs font-semibold text-brand-600 mt-1">
                      {s.n}
                    </div>
                    <div>
                      <div className="font-medium text-ink-900">{s.t}</div>
                      <div className="text-sm text-ink-600">{s.d}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative">
              <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-[0_20px_50px_-20px_oklch(0_0_0/0.15)]">
                <div className="flex items-center gap-3 text-sm">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-300 to-brand-600" />
                  <div>
                    <div className="font-medium text-ink-900">
                      New invoice draft
                    </div>
                    <div className="text-xs text-ink-500">
                      Auto-saved · a moment ago
                    </div>
                  </div>
                </div>
                <div className="mt-5 space-y-2.5">
                  {[
                    { label: "Brand workshop (2 days)", amt: "$3,200.00" },
                    { label: "Identity deliverables", amt: "$2,800.00" },
                    { label: "Iteration pack", amt: "$960.00" },
                  ].map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center justify-between rounded-xl bg-ink-50/70 px-4 py-3 text-sm"
                    >
                      <span className="text-ink-700">{r.label}</span>
                      <span className="font-medium text-ink-900">{r.amt}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-between items-center pt-4 border-t border-ink-100 text-sm">
                  <span className="text-ink-500">Total</span>
                  <span className="font-display text-2xl text-ink-900">
                    $6,960.00
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <Badge variant="outline" className="mb-4">
            Pricing
          </Badge>
          <h2 className="font-display text-5xl tracking-tight text-ink-900 leading-tight">
            Simple pricing. No surprises.
          </h2>
          <p className="mt-4 text-ink-600 text-lg">
            Start free. Upgrade when you&apos;re sending more invoices than a
            handful a month.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {Object.values(PLANS).map((plan) => (
            <div
              key={plan.id}
              className={
                plan.highlighted
                  ? "relative rounded-3xl border-2 border-brand-400 bg-gradient-to-b from-white to-brand-50/40 p-8 shadow-[0_30px_80px_-20px_oklch(0.42_0.18_270/0.3)]"
                  : "relative rounded-3xl border border-ink-200 bg-white p-8"
              }
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="brand" className="shadow-sm">
                    Most popular
                  </Badge>
                </div>
              )}
              <div className="font-medium text-ink-900 text-lg">
                {plan.name}
              </div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display text-5xl tracking-tight text-ink-900">
                  ${plan.priceMonthly}
                </span>
                <span className="text-ink-500">/ month</span>
              </div>
              <p className="mt-3 text-ink-600 text-sm">{plan.description}</p>
              <ul className="mt-6 space-y-2.5">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-ink-700"
                  >
                    <Check className="h-4 w-4 text-brand-600 mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="mt-7 block">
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
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
        <div className="text-center mb-14">
          <Badge variant="outline" className="mb-4">
            FAQ
          </Badge>
          <h2 className="font-display text-5xl tracking-tight text-ink-900">
            Good questions.
          </h2>
        </div>
        <div className="divide-y divide-ink-100 border-y border-ink-100">
          {[
            {
              q: "Is there really a free plan?",
              a: "Yes. Free forever. 3 invoices per month, up to 5 clients, full PDF export. No credit card required to start.",
            },
            {
              q: "Can I cancel anytime?",
              a: "Absolutely. Manage everything through Stripe's secure customer portal — one click to cancel, upgrade, or change billing info.",
            },
            {
              q: "Do invoices have my branding?",
              a: "On Pro, yes. Add your logo and business details and we'll include them on every PDF. Free invoices have a small InvoiceFlow footer.",
            },
            {
              q: "Will my data be safe?",
              a: "Your data is yours. Encrypted at rest, accessible only to you, and exportable any time as PDFs or CSVs.",
            },
            {
              q: "Does it work for non-USD currencies?",
              a: "Yes — choose your currency in settings. Every invoice uses it by default, and you can override on any individual invoice.",
            },
          ].map((item) => (
            <details
              key={item.q}
              className="group py-5 cursor-pointer [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-center justify-between gap-4 list-none">
                <span className="font-medium text-ink-900">{item.q}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ink-200 text-ink-500 group-open:rotate-45 transition-transform">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M7 2v10M2 7h10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 text-ink-600 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-ink-950 p-12 sm:p-20 text-center">
          <div className="absolute inset-0 bg-dots opacity-20" />
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand-300/30 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
          <div className="relative max-w-2xl mx-auto">
            <h3 className="font-display text-5xl sm:text-6xl tracking-tight text-white leading-tight">
              Ready to look like the professional you are?
            </h3>
            <p className="mt-5 text-brand-100 text-lg">
              Create your first invoice in the next 60 seconds.
            </p>
            <Link href="/signup" className="mt-8 inline-block">
              <Button
                size="lg"
                className="bg-white text-ink-900 hover:bg-brand-50"
              >
                Get started — it&apos;s free <ArrowRight />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
