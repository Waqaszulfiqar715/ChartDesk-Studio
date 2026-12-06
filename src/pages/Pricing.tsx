import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { plans } from "@/config/plans";
import { pricingFaq } from "@/config/faq";
import { site } from "@/config/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { PlanCard } from "@/components/pricing/PlanCard";
import { PlanComparison } from "@/components/pricing/PlanComparison";

export default function Pricing() {
  useDocumentTitle(`${site.brand} Pricing — Transparent Software Plans`);

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple plans for a focused workspace"
        description={
          <>
            Clear, transparent pricing for {site.brand}. Monthly plans are billed
            on a recurring basis; the Lifetime plan is a single one-time payment.
            All prices are in USD.
          </>
        }
      />

      <Section id="plans" className="pt-12 sm:pt-16">
        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.slug} plan={plan} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-start gap-3 rounded-xl border border-hair bg-ink-900/50 p-5 text-sm text-mist-300">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
          <p className="max-w-3xl leading-6">
            Payments are securely processed by <strong className="text-mist-100">Paddle</strong>,
            our Merchant of Record, which handles checkout, receipts, and applicable
            taxes. Subscriptions can be cancelled at any time, and digital purchases
            are covered by our{" "}
            <Link to="/refund-policy" className="text-signal underline-offset-4 hover:underline">
              Refund Policy
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section
        id="compare"
        eyebrow="Compare"
        title="Every plan at a glance"
        className="pt-0 sm:pt-0"
      >
        <PlanComparison />
      </Section>

      <Section id="billing-faq" eyebrow="Billing FAQ" title="Billing & cancellation questions" className="pt-0 sm:pt-0">
        <div className="max-w-3xl">
          <Accordion items={pricingFaq} />
        </div>
      </Section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="rounded-2xl border border-hair bg-ink-900/50 p-8 text-center">
            <h2 className="text-xl font-semibold">Not sure which plan fits?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-mist-300">
              Tell us how you work and we&apos;ll point you to the right plan. Our
              team at {site.entity} replies {site.responseTime}.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-signal px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-signal-bright"
            >
              Contact support
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
