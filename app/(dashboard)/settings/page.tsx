import { requireUser } from "@/lib/auth";
import { PageHeader } from "@/components/dashboard/page-header";
import { SettingsForm } from "./settings-form";
import { BillingPanel } from "./billing-panel";
import { getPlan } from "@/lib/plans";
import { isStripeConfigured } from "@/lib/stripe";

export default async function SettingsPage() {
  const user = await requireUser();
  const plan = getPlan(user.plan);
  const stripeReady = isStripeConfigured();

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <PageHeader
        title="Settings"
        description="Your business information lives here. It's what appears on every invoice."
      />

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 mb-4">
            Business information
          </h2>
          <SettingsForm
            user={{
              name: user.name ?? "",
              businessName: user.businessName ?? "",
              businessEmail: user.businessEmail ?? "",
              businessAddress: user.businessAddress ?? "",
              businessPhone: user.businessPhone ?? "",
              taxId: user.taxId ?? "",
              currency: user.currency ?? "USD",
            }}
          />
        </section>

        <section id="billing">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 mb-4">
            Billing
          </h2>
          <BillingPanel
            plan={plan.id}
            stripeReady={stripeReady}
            hasSubscription={Boolean(user.stripeSubId)}
            spoofEnabled={process.env.DEV_ALLOW_SPOOF_BILLING === "1"}
            stripeStatus={user.stripeStatus}
          />
        </section>
      </div>
    </div>
  );
}
