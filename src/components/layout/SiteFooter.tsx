import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { mailtoSupport, site } from "@/config/site";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Pricing", to: "/pricing" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", to: "/terms" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Refund Policy", to: "/refund-policy" },
    ],
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-hair bg-ink-900/50">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-6 text-mist-300">
              {site.brand} is a {site.productTagline.toLowerCase()} for
              organizing research and building repeatable chart workflows. An
              informational and educational software tool.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-mist-300">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-signal" aria-hidden />
                <a
                  href={mailtoSupport}
                  className="transition-colors hover:text-signal"
                >
                  {site.supportEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-signal" aria-hidden />
                <span>
                  {site.entity} — {site.country}
                </span>
              </li>
            </ul>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="mono-label mb-4">{column.title}</p>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-mist-300 transition-colors hover:text-signal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-hair pt-6 text-xs text-mist-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.entity}. All rights reserved.
          </p>
          <p className="font-mono tracking-wide">
            Payments securely processed by Paddle, our Merchant of Record.
          </p>
        </div>
      </Container>
    </footer>
  );
}
