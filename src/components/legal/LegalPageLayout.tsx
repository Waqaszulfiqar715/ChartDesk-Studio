import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { mailtoSupport, site } from "@/config/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function LegalPageLayout({
  title,
  documentTitle,
  intro,
  sections,
}: {
  title: string;
  documentTitle: string;
  intro: string;
  sections: LegalSection[];
}) {
  useDocumentTitle(documentTitle);

  return (
    <>
      <PageHeader eyebrow="Legal" title={title} description={intro} />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_15rem]">
            <article className="prose-legal max-w-measure">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-mist-400">
                Last updated: {site.lastUpdated}
              </p>

              {sections.map((section) => (
                <section key={section.heading} id={slugify(section.heading)} className="mt-10">
                  <h2 className="mb-4 text-xl font-semibold text-mist-100">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="mt-12 rounded-xl border border-hair bg-ink-900/50 p-6">
                <h2 className="mb-3 text-lg font-semibold text-mist-100">
                  Questions about this policy?
                </h2>
                <p className="!mb-3 text-sm text-mist-300">
                  Contact {site.entity} and we&apos;ll be glad to help. We reply{" "}
                  {site.responseTime}.
                </p>
                <a
                  href={mailtoSupport}
                  className="inline-flex items-center gap-2 font-mono text-sm !no-underline text-signal hover:text-signal-bright"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {site.supportEmail}
                </a>
              </div>
            </article>

            <aside className="hidden lg:block">
              <nav className="sticky top-24" aria-label="On this page">
                <p className="mono-label mb-4">On this page</p>
                <ul className="space-y-2.5 border-l border-hair pl-4">
                  {sections.map((section) => (
                    <li key={section.heading}>
                      <a
                        href={`#${slugify(section.heading)}`}
                        className="text-sm text-mist-400 transition-colors hover:text-signal"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-l border-hair pl-4">
                  <Link
                    to="/contact"
                    className="text-sm text-mist-400 transition-colors hover:text-signal"
                  >
                    Contact support →
                  </Link>
                </div>
              </nav>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
