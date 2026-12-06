import {
  Database,
  Download,
  LayoutGrid,
  Layers,
  Notebook,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";

type Feature = { icon: LucideIcon; title: string; description: string };

const features: Feature[] = [
  {
    icon: LayoutGrid,
    title: "Custom chart layouts",
    description:
      "Compose reusable chart layouts with the panels, ranges, and overlays you prefer, then recall any setup instantly.",
  },
  {
    icon: Database,
    title: "Research data organizer",
    description:
      "Import, label, and file the datasets behind each study so your research stays searchable and comparable over time.",
  },
  {
    icon: Layers,
    title: "Template library",
    description:
      "Save layouts, notes, and organization patterns as templates and reuse them across projects with a click.",
  },
  {
    icon: Notebook,
    title: "Workflow notes",
    description:
      "Attach journal entries and annotations to any layout so the reasoning behind your analysis is never lost.",
  },
  {
    icon: Download,
    title: "CSV & PNG export",
    description:
      "Export organized data to CSV and chart layouts to PNG for reports, coursework, or documentation.",
  },
  {
    icon: ShieldCheck,
    title: "Local-first storage",
    description:
      "Your layouts, notes, and imported datasets stay on your own device by default — nothing is uploaded unless you choose to.",
  },
];

export function FeatureGrid() {
  return (
    <Section
      id="features"
      eyebrow="What the software does"
      title="A focused workspace for structured chart research"
      description="Every feature is built around one goal: keeping your charting and backtesting research clean, consistent, and easy to revisit."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="group rounded-xl border border-hair bg-ink-900/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-signal/40 hover:bg-ink-850/70"
          >
            <span className="grid h-11 w-11 place-items-center rounded-lg border border-hair bg-ink-800 text-signal transition-colors group-hover:border-signal/50">
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-2.5 text-sm leading-6 text-mist-300">{description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
