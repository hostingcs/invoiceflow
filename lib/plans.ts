export type PlanId = "free" | "pro";

export interface Plan {
  id: PlanId;
  name: string;
  priceMonthly: number;
  description: string;
  features: string[];
  limits: {
    invoicesPerMonth: number;
    clients: number;
  };
  highlighted?: boolean;
  cta: string;
}

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free",
    name: "Free",
    priceMonthly: 0,
    description: "Perfect to try things out and send the occasional invoice.",
    features: [
      "3 invoices per month",
      "Up to 5 clients",
      "PDF download",
      "Clean, professional templates",
      "Email support",
    ],
    limits: {
      invoicesPerMonth: 3,
      clients: 5,
    },
    cta: "Get started free",
  },
  pro: {
    id: "pro",
    name: "Pro",
    priceMonthly: 12,
    description: "For freelancers and agencies who bill every week.",
    features: [
      "Unlimited invoices",
      "Unlimited clients",
      "Custom branding & logo",
      "Recurring invoice templates",
      "CSV & PDF export",
      "Priority support",
    ],
    limits: {
      invoicesPerMonth: Infinity,
      clients: Infinity,
    },
    highlighted: true,
    cta: "Upgrade to Pro",
  },
};

export function getPlan(id: string | null | undefined): Plan {
  if (id === "pro") return PLANS.pro;
  return PLANS.free;
}
