import { Check, Minus } from "lucide-react";
import { comparisonRows, plans, type ComparisonValue } from "@/config/plans";
import { formatPrice } from "@/utils/format";

function ValueCell({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return <Check className="mx-auto h-4 w-4 text-signal" aria-label="Included" />;
  }
  if (value === false) {
    return <Minus className="mx-auto h-4 w-4 text-mist-400" aria-label="Not included" />;
  }
  return <span className="text-sm text-mist-200">{value}</span>;
}

export function PlanComparison() {
  return (
    <div className="overflow-x-auto rounded-xl border border-hair">
      <table className="w-full min-w-[36rem] border-collapse text-left">
        <caption className="sr-only">
          Feature comparison across the Starter, Pro, and Lifetime plans
        </caption>
        <thead>
          <tr className="border-b border-hair bg-ink-850/60">
            <th scope="col" className="px-5 py-4 text-sm font-medium text-mist-300">
              Feature
            </th>
            {plans.map((plan) => (
              <th
                key={plan.slug}
                scope="col"
                className="px-5 py-4 text-center"
              >
                <span className="block font-display text-sm font-semibold text-mist-100">
                  {plan.name}
                </span>
                <span className="mt-0.5 block font-mono text-[0.68rem] text-mist-400">
                  {formatPrice(plan.price, plan.currency)}
                  {plan.cadence === "monthly" ? " / mo" : " once"}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map((row, index) => (
            <tr
              key={row.feature}
              className={
                "border-b border-hair/70 last:border-0 " +
                (index % 2 === 1 ? "bg-ink-900/40" : "")
              }
            >
              <th
                scope="row"
                className="px-5 py-4 text-sm font-normal text-mist-200"
              >
                {row.feature}
              </th>
              {row.values.map((value, i) => (
                <td key={i} className="px-5 py-4 text-center">
                  <ValueCell value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
