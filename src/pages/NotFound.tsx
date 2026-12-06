import { ArrowRight } from "lucide-react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  useDocumentTitle(`Page not found — ${site.brand}`);

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-signal">
            Error 404
          </p>
          <h1 className="mt-5 text-display-sm font-semibold">
            This page isn&apos;t on the desk
          </h1>
          <p className="mt-5 text-base leading-7 text-mist-300">
            The page you were looking for could not be found. It may have moved, or
            the link may be incorrect. Let&apos;s get you back on track.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/" size="lg">
              Back to home
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button to="/pricing" variant="secondary" size="lg">
              View pricing
            </Button>
            <Button to="/contact" variant="ghost" size="lg">
              Contact support
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
