export type Cadence = "monthly" | "one-time";
export type PlanSlug = "starter" | "pro" | "lifetime";

export type Plan = {
  slug: PlanSlug;
  name: string;
  price: number;
  currency: "USD";
  cadence: Cadence;
  blurb: string;
  ctaLabel: string;
  features: string[];
  highlight?: boolean;
  /** Optional Paddle-hosted checkout URL for this plan. When empty, the CTA
   *  falls back to the contact page with the plan preselected. */
  checkoutUrl?: string;
};

export const plans: Plan[] = [
  {
    slug: "starter",
    name: "Starter",
    price: 29,
    currency: "USD",
    cadence: "monthly",
    blurb: "For individuals getting organized with a personal charting and research workspace.",
    ctaLabel: "Choose Starter",
    features: [
      "3 saved chart layouts",
      "5 research workspaces",
      "Up to 50 data imports / month",
      "Core template library",
      "CSV export",
      "Local-first storage",
      "Email support",
    ],
    checkoutUrl: "",
  },
  {
    slug: "pro",
    name: "Pro",
    price: 79,
    currency: "USD",
    cadence: "monthly",
    blurb: "For active analysts who need unlimited layouts, imports, and the full template library.",
    ctaLabel: "Choose Pro",
    highlight: true,
    features: [
      "Unlimited chart layouts",
      "Unlimited research workspaces",
      "Unlimited data imports",
      "Full template library",
      "CSV + PNG export",
      "Priority email support",
      "Early access to new tools",
    ],
    checkoutUrl: "",
  },
  {
    slug: "lifetime",
    name: "Lifetime",
    price: 199,
    currency: "USD",
    cadence: "one-time",
    blurb: "A single payment for permanent Pro-level access to the current release and its core updates.",
    ctaLabel: "Get Lifetime access",
    features: [
      "Everything in Pro",
      "One-time payment",
      "Permanent access to current release",
      "Core updates included",
      "Full template library",
      "Priority email support",
    ],
    checkoutUrl: "",
  },
];

export type ComparisonValue = string | boolean;

export type ComparisonRow = {
  feature: string;
  values: [ComparisonValue, ComparisonValue, ComparisonValue];
};

export const comparisonRows: ComparisonRow[] = [
  { feature: "Saved chart layouts", values: ["3", "Unlimited", "Unlimited"] },
  { feature: "Research workspaces", values: ["5", "Unlimited", "Unlimited"] },
  { feature: "Data imports per month", values: ["50", "Unlimited", "Unlimited"] },
  { feature: "Template library", values: ["Core", "Full", "Full"] },
  { feature: "CSV export", values: [true, true, true] },
  { feature: "PNG image export", values: [false, true, true] },
  { feature: "Local-first storage", values: [true, true, true] },
  { feature: "Priority email support", values: [false, true, true] },
  { feature: "Future core updates", values: ["While subscribed", "While subscribed", "Included"] },
];

export const cadenceLabel = (cadence: Cadence): string =>
  cadence === "monthly" ? "per month" : "one-time";
