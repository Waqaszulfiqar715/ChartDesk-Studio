import { LegalPageLayout, type LegalSection } from "@/components/legal/LegalPageLayout";
import { site } from "@/config/site";

const sections: LegalSection[] = [
  {
    heading: "1. Introduction and acceptance",
    paragraphs: [
      `These Terms of Service ("Terms") govern your access to and use of the ${site.brand} software and this website (together, the "Service"), operated by ${site.entity} ("we", "us", or "our"). By accessing this website, purchasing a license, or using the software, you agree to be bound by these Terms. If you do not agree, please do not use the Service.`,
    ],
  },
  {
    heading: "2. Who we are",
    paragraphs: [
      `${site.brand} is a software product published by ${site.entity}, located in the ${site.country}. You can reach us any time at ${site.supportEmail}.`,
    ],
  },
  {
    heading: "3. Software license and access",
    paragraphs: [
      `Subject to these Terms and payment of applicable fees, we grant you a personal, non-exclusive, non-transferable, revocable license to install and use the ${site.brand} software for your own internal, informational, and educational purposes during the term of your plan.`,
      "Depending on your selected plan, this license is provided either as a recurring subscription (Starter, Pro) or as a one-time perpetual license for the current release (Lifetime). You may not resell, sublicense, rent, or redistribute the software or your license without our prior written permission.",
    ],
  },
  {
    heading: "4. Eligibility and accounts",
    paragraphs: [
      "You must be at least the age of majority in your jurisdiction to purchase a plan. You are responsible for maintaining the confidentiality of any credentials associated with your purchase and for all activity that occurs through your use of the software.",
    ],
  },
  {
    heading: "5. Acceptable use",
    paragraphs: [
      "You agree to use the Service only for lawful purposes. In particular, you agree not to:",
    ],
    bullets: [
      "Reverse engineer, decompile, or attempt to extract the source code of the software except as permitted by law.",
      "Use the Service to violate any applicable law or the rights of any third party.",
      "Interfere with, disrupt, or attempt to gain unauthorized access to the Service or its infrastructure.",
      "Resell, sublicense, or commercially exploit the software without our written consent.",
    ],
  },
  {
    heading: "6. Nature of the software — no financial advice",
    paragraphs: [
      `${site.brand} is an informational and educational software tool. It helps you organize chart layouts, datasets, and research notes for your own study. It does not provide financial, investment, legal, or tax advice, and it does not generate buy or sell signals, recommendations, or profit guarantees.`,
      "You are solely responsible for any decisions you make and for how you interpret or use any data or output you organize with the software. We are not a broker, exchange, wallet, or advisory service, and the software does not connect to or execute transactions on any market.",
    ],
  },
  {
    heading: "7. Intellectual property",
    paragraphs: [
      `The software, this website, and all related content, design, templates, and trademarks are owned by ${site.entity} or its licensors and are protected by intellectual property laws. These Terms do not transfer any ownership rights to you; you receive only the limited license described above.`,
      "Your own imported data, research notes, and exported files remain yours. We claim no ownership over the content you create or store locally.",
    ],
  },
  {
    heading: "8. Subscriptions, billing and cancellation",
    paragraphs: [
      "Recurring plans (Starter at $29 per month and Pro at $79 per month) renew automatically at the interval shown at checkout until cancelled. The Lifetime plan is a single one-time payment. All prices are listed in US dollars and are subject to change for future billing periods with notice.",
      "Payments are processed by Paddle, who acts as our reseller and Merchant of Record. This means your purchase is made with Paddle, and Paddle handles checkout, receipts, and applicable taxes. You may cancel a subscription at any time; cancellation stops future renewals, and you retain access until the end of the period you have already paid for.",
    ],
  },
  {
    heading: "9. Refunds",
    paragraphs: [
      "Refunds are governed by our Refund Policy, which forms part of these Terms. In summary, digital purchases are eligible for a refund within 14 days of purchase, subject to the conditions described in that policy.",
    ],
  },
  {
    heading: "10. Third-party services",
    paragraphs: [
      "The Service relies on third-party providers, including Paddle for payment processing. Your use of those services may be subject to their own terms and privacy policies, and we are not responsible for the independent practices of those providers.",
    ],
  },
  {
    heading: "11. Disclaimer of warranties",
    paragraphs: [
      `The Service is provided "as is" and "as available" without warranties of any kind, whether express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Service will be uninterrupted, error-free, or that any data or output will be accurate or complete.`,
    ],
  },
  {
    heading: "12. Limitation of liability",
    paragraphs: [
      `To the maximum extent permitted by law, ${site.entity} shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of profits, data, or goodwill, arising out of or relating to your use of the Service. Our total aggregate liability for any claim relating to the Service shall not exceed the amount you paid to us for the Service in the twelve months preceding the claim.`,
    ],
  },
  {
    heading: "13. Indemnification",
    paragraphs: [
      `You agree to indemnify and hold harmless ${site.entity} and its officers, employees, and agents from any claims, damages, or expenses arising from your use of the Service or your breach of these Terms.`,
    ],
  },
  {
    heading: "14. Termination",
    paragraphs: [
      "We may suspend or terminate your access to the Service if you materially breach these Terms. Upon termination, the license granted to you ends, and you must stop using the software. Provisions that by their nature should survive termination will continue to apply.",
    ],
  },
  {
    heading: "15. Governing law",
    paragraphs: [
      `These Terms are governed by the laws of the ${site.country}, without regard to conflict of law principles. Any disputes will be subject to the exclusive jurisdiction of the courts located in the ${site.country}.`,
    ],
  },
  {
    heading: "16. Changes to these Terms",
    paragraphs: [
      "We may update these Terms from time to time. When we do, we will revise the \"Last updated\" date above. Your continued use of the Service after changes take effect constitutes acceptance of the revised Terms.",
    ],
  },
  {
    heading: "17. Contact",
    paragraphs: [
      `If you have questions about these Terms, contact ${site.entity} at ${site.supportEmail}. We reply ${site.responseTime}.`,
    ],
  },
];

export default function Terms() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      documentTitle={`${site.brand} — Terms of Service`}
      intro={`Please read these Terms of Service carefully. They explain your license to use the software, your responsibilities, and the terms on which ${site.entity} provides the Service.`}
      sections={sections}
    />
  );
}
