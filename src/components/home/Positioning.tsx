import { Check, X } from "lucide-react";
import { Section } from "@/components/ui/Section";

const isItems = [
  "A charting and data-organizing workspace",
  "A place to store layouts, datasets, and research notes",
  "An informational and educational software tool",
  "Local-first, with exportable CSV and PNG files",
];

const isNotItems = [
  "Financial or investment advice",
  "A source of buy/sell signals or recommendations",
  "A brokerage, exchange, or wallet service",
  "A promise of profit or guaranteed returns",
];

export function Positioning() {
  return (
    <Section
      eyebrow="Honest by design"
      title="What ChartDesk Studio is — and isn't"
      description="We keep our claims grounded. Here is exactly what you get, and what we deliberately do not do."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-signal/25 bg-signal/[0.05] p-6 sm:p-8">
          <h3 className="flex items-center gap-2.5 text-lg font-semibold text-mist-100">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-signal/15 text-signal">
              <Check className="h-4 w-4" aria-hidden />
            </span>
            It is
          </h3>
          <ul className="mt-5 space-y-3.5">
            {isItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-6 text-mist-200">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-hair bg-ink-900/60 p-6 sm:p-8">
          <h3 className="flex items-center gap-2.5 text-lg font-semibold text-mist-100">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-ink-700 text-mist-300">
              <X className="h-4 w-4" aria-hidden />
            </span>
            It is not
          </h3>
          <ul className="mt-5 space-y-3.5">
            {isNotItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-6 text-mist-300">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-mist-400" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
