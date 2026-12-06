import { Clock, Mail, MapPin, Building2, LifeBuoy } from "lucide-react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { mailtoSupport, site } from "@/config/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";

const details = [
  { icon: Building2, label: "Business entity", value: site.entity },
  { icon: MapPin, label: "Location", value: site.country },
  { icon: Mail, label: "Support email", value: site.supportEmail, href: mailtoSupport },
  { icon: Clock, label: "Response time", value: `Replies ${site.responseTime}` },
];

export default function Contact() {
  useDocumentTitle(`${site.brand} Contact — ${site.entity}`);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the team at Waincetel LLC"
        description={
          <>
            Questions about the software, your plan, or billing? Send us a note and
            a real person will get back to you. We aim to reply{" "}
            {site.responseTime}.
          </>
        }
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="text-xl font-semibold">Contact details</h2>
              <p className="mt-3 text-sm leading-6 text-mist-300">
                {site.brand} is a software product published by {site.entity}.
                Reach us using the details below or the form.
              </p>

              <dl className="mt-7 space-y-3">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3.5 rounded-xl border border-hair bg-ink-900/50 p-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-hair bg-ink-850 text-signal">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <dt className="mono-label !text-[0.6rem]">{label}</dt>
                      <dd className="mt-1 text-sm text-mist-100">
                        {href ? (
                          <a
                            href={href}
                            className="text-signal underline-offset-4 hover:underline"
                          >
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-signal/25 bg-signal/[0.05] p-4 text-sm leading-6 text-mist-200">
                <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
                <p>
                  For order, billing, or refund requests, please include your
                  Paddle order reference so we can help you faster. See our{" "}
                  <Link
                    to="/refund-policy"
                    className="text-signal underline-offset-4 hover:underline"
                  >
                    Refund Policy
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-hair bg-ink-900/50 p-6 sm:p-8">
              <h2 className="text-xl font-semibold">Send us a message</h2>
              <p className="mt-2 mb-6 text-sm leading-6 text-mist-300">
                Fill in the form and we&apos;ll open a pre-filled email addressed to
                our support inbox.
              </p>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
