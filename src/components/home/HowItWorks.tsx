import { Section } from "@/components/ui/Section";

const steps = [
  {
    title: "Set up your workspace",
    description:
      "Create your first local workspace and choose where your layouts and datasets are stored on your machine.",
  },
  {
    title: "Import & organize data",
    description:
      "Bring in the datasets you want to study, label them, and file them into research projects that stay easy to find.",
  },
  {
    title: "Build reusable layouts",
    description:
      "Arrange panels, ranges, and overlays into a chart layout you like, then save it as a template for next time.",
  },
  {
    title: "Document & export",
    description:
      "Add notes to capture your reasoning, and export organized data to CSV or layouts to PNG whenever you need them.",
  },
];

export function HowItWorks() {
  return (
    <Section
      id="how"
      eyebrow="How it works"
      title="From raw data to a repeatable routine in four steps"
    >
      <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <span
          className="pointer-events-none absolute left-0 right-0 top-[1.35rem] hidden h-px bg-gradient-to-r from-transparent via-hair to-transparent lg:block"
          aria-hidden
        />
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="relative rounded-xl border border-hair bg-ink-900/60 p-6"
          >
            <span className="relative z-10 grid h-11 w-11 place-items-center rounded-lg border border-signal/35 bg-ink-850 font-mono text-sm font-semibold text-signal">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2.5 text-sm leading-6 text-mist-300">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
