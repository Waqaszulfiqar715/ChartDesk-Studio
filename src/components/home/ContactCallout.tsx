import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { mailtoSupport, site } from "@/config/site";

export function ContactCallout() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-hair bg-gradient-to-br from-ink-850 via-ink-900 to-ink-950 p-8 sm:p-12">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-signal/10 blur-3xl"
            aria-hidden
          />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="mono-label mb-4">Talk to a human</p>
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Still deciding, or have a question about a plan?
              </h2>
              <p className="mt-4 text-sm leading-6 text-mist-300">
                Reach our team at {site.entity}. We reply {site.responseTime}. Prefer
                email? Write to us directly and we&apos;ll get back to you.
              </p>
              <a
                href={mailtoSupport}
                className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-signal hover:text-signal-bright"
              >
                <Mail className="h-4 w-4" aria-hidden />
                {site.supportEmail}
              </a>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button to="/contact" size="lg">
                Contact support
              </Button>
              <Button to="/pricing" variant="secondary" size="lg">
                View pricing
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
