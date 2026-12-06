/**
 * Central site configuration.
 *
 * Everything brand-, legal-, and contact-related lives here so it can be
 * updated in one place. Replace `domain`, `url`, and `supportEmail` with the
 * production values before going live.
 */
export const site = {
  brand: "ChartDesk Studio",
  productTagline: "Charting & backtesting data workspace",
  entity: "Waincetel LLC",
  country: "United States",
  domain: "chartdeskstudio.com",
  url: "https://chartdeskstudio.com",
  supportEmail: "support@chartdeskstudio.com",
  responseTime: "within 1–2 business days",
  lastUpdated: "December 7, 2026",
  lastUpdatedISO: "2026-12-07",
} as const;

export const mailtoSupport = `mailto:${site.supportEmail}`;

export type NavLink = { label: string; to: string };

export const navLinks: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

export const footerLinks: NavLink[] = [
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
  { label: "Terms of Service", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Refund Policy", to: "/refund-policy" },
];
