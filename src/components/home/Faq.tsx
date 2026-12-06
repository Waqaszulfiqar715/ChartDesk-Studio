import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { homeFaq } from "@/config/faq";

export function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Questions, answered plainly"
      description="Clear, honest answers about what the software is — and, importantly, what it is not."
    >
      <div className="max-w-3xl">
        <Accordion items={homeFaq} />
      </div>
    </Section>
  );
}
