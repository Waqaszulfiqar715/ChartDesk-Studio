import { LegalPageLayout, type LegalSection } from "@/components/legal/LegalPageLayout";
import { site } from "@/config/site";

const sections: LegalSection[] = [
  {
    heading: "1. Overview",
    paragraphs: [
      `This Privacy Policy explains how ${site.entity} ("we", "us", or "our") collects, uses, and protects information when you visit this website or purchase the ${site.brand} software. It applies to this website and to our related communications with you.`,
    ],
  },
  {
    heading: "2. Who we are",
    paragraphs: [
      `The data controller responsible for your information is ${site.entity}, located in the ${site.country}. You can contact us about privacy matters at ${site.supportEmail}.`,
    ],
  },
  {
    heading: "3. Information we collect",
    paragraphs: [
      "We aim to collect as little as possible. Depending on how you interact with us, we may collect:",
    ],
    bullets: [
      "Contact details you provide voluntarily, such as your name, email address, and the contents of a message you send us.",
      "Order and billing information, which is collected and processed by Paddle as our Merchant of Record when you make a purchase.",
      "Basic, aggregated usage and device information if analytics are enabled, such as pages viewed and general location derived from your IP address.",
      "Technical log data that is automatically recorded by our hosting provider for security and reliability purposes.",
    ],
  },
  {
    heading: "4. How we use your information",
    paragraphs: [
      "We use the information we collect to:",
    ],
    bullets: [
      "Respond to your inquiries and provide customer support.",
      "Process and administer purchases and subscriptions through Paddle.",
      "Operate, maintain, and improve the Service.",
      "Comply with legal obligations and prevent fraud or abuse.",
    ],
  },
  {
    heading: "5. Cookies and analytics",
    paragraphs: [
      "This website uses only the cookies and similar technologies necessary for it to function and, where enabled, privacy-respecting analytics to understand aggregate usage. You can control or block cookies through your browser settings. Disabling cookies may affect certain features of the site.",
    ],
  },
  {
    heading: "6. Legal bases for processing",
    paragraphs: [
      "Where required by law, we rely on the following legal bases to process your information: your consent, the performance of a contract with you (such as fulfilling a purchase), our legitimate interests in operating and improving the Service, and compliance with legal obligations.",
    ],
  },
  {
    heading: "7. Sharing and third parties",
    paragraphs: [
      "We do not sell your personal information. We share information only with service providers that help us operate the Service — most importantly Paddle, which handles payments, receipts, and taxes as our Merchant of Record. These providers process information under their own terms and privacy policies.",
    ],
  },
  {
    heading: "8. Data retention",
    paragraphs: [
      "We retain personal information only for as long as necessary for the purposes described in this policy, including to satisfy legal, accounting, and reporting requirements. Support messages are typically retained for a limited period and then deleted.",
    ],
  },
  {
    heading: "9. Data security",
    paragraphs: [
      "We use reasonable technical and organizational measures designed to protect your information. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "10. Your rights",
    paragraphs: [
      "Depending on where you live, you may have the right to access, correct, delete, or restrict the processing of your personal information, to object to processing, and to request a portable copy of your data. To exercise any of these rights, contact us at the email address below.",
    ],
  },
  {
    heading: "11. Children's privacy",
    paragraphs: [
      "The Service is not directed to children, and we do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us so we can take appropriate action.",
    ],
  },
  {
    heading: "12. International transfers",
    paragraphs: [
      "Our service providers may process information in countries other than your own. Where required, we take steps to ensure appropriate safeguards are in place for such transfers.",
    ],
  },
  {
    heading: "13. Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. When we do, we will revise the \"Last updated\" date above. We encourage you to review this page periodically.",
    ],
  },
  {
    heading: "14. Contact us",
    paragraphs: [
      `If you have questions about this Privacy Policy or how your information is handled, contact ${site.entity} at ${site.supportEmail}. We reply ${site.responseTime}.`,
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      documentTitle={`${site.brand} — Privacy Policy`}
      intro={`This Privacy Policy explains what information ${site.entity} collects, how it is used, and the choices you have.`}
      sections={sections}
    />
  );
}
