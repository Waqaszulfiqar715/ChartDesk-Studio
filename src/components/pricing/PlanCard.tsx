import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { cadenceLabel, type Plan } from "@/config/plans";
import { formatPrice } from "@/utils/format";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-2xl border p-6 sm:p-7",
        plan.highlight
          ? "border-signal/45 bg-gradient-to-b from-signal/[0.08] to-ink-900/70 shadow-[0_30px_80px_-40px_rgba(47,214,193,0.55)] lg:-translate-y-3"
          : "border-hair bg-ink-900/60",
      )}
    >
      {plan.highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="border-signal/40 bg-ink-850 text-signal">
            Most popular
          </Badge>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">{plan.name}</h3>
        <span className="mono-label">{plan.slug}</span>
      </div>

      <div className="mt-5 flex items-end gap-2">
        <span className="font-mono text-4xl font-semibold tracking-tight text-mist-100">
          {formatPrice(plan.price, plan.currency)}
        </span>
        <span className="pb-1.5 text-sm text-mist-400">
          {cadenceLabel(plan.cadence)}
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-mist-300">{plan.blurb}</p>

      <ul className="mt-6 flex-1 space-y-3 border-t border-hair pt-6">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-mist-200">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-7">
        {plan.checkoutUrl ? (
          <Button href={plan.checkoutUrl} variant={plan.highlight ? "primary" : "secondary"} className="w-full">
            {plan.ctaLabel}
          </Button>
        ) : (
          <Button
            to={`/contact?plan=${plan.slug}`}
            variant={plan.highlight ? "primary" : "secondary"}
            className="w-full"
          >
            {plan.ctaLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
