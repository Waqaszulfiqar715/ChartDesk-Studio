import { LegalPageLayout, type LegalSection } from "@/components/legal/LegalPageLayout";
import { site } from "@/config/site";

const sections: LegalSection[] = [
  {
    heading: "1. Overview",
    paragraphs: [
      `We want you to be confident in your purchase. This Refund Policy explains when and how refunds are available for the ${site.brand} software published by ${site.entity}, and how it interacts with our subscriptions and one-time licenses.`,
    ],
  },
  {
    heading: "2. Refund eligibility window",
    paragraphs: [
      "Digital purchases are eligible for a refund within 14 days of the original purchase date, provided the software has not been used in a way that violates our Terms of Service. If you are outside the 14-day window, we may still review your request at our discretion.",
      "Refund requests are assessed in good faith and in line with this policy and the requirements of Paddle, our Merchant of Record.",
    ],
  },
  {
    heading: "3. How to request a refund",
    paragraphs: [
      "To request a refund, email us and include the following details so we can find your purchase quickly:",
    ],
    bullets: [
      `Your full name and the email address used at checkout.`,
      "Your Paddle order or transaction reference (found on your Paddle receipt).",
      "The plan you purchased and the date of purchase.",
      "A brief description of the reason for your request.",
    ],
  },
  {
    heading: "4. Subscription cancellations",
    paragraphs: [
      "You can cancel a monthly subscription (Starter or Pro) at any time. Cancelling stops all future renewals and there are no cancellation fees. After cancelling, you keep access to the software until the end of the billing period you have already paid for.",
      "Cancellation is separate from a refund. If you have already been charged and believe you are eligible, you may also request a refund within the window described above.",
    ],
  },
  {
    heading: "5. One-time (Lifetime) purchases",
    paragraphs: [
      "Lifetime purchases are also covered by the 14-day refund window described in Section 2. Because a Lifetime license grants permanent access to the current release, refunds after the window are generally not available.",
    ],
  },
  {
    heading: "6. Digital delivery terms",
    paragraphs: [
      "The software is delivered digitally. Access details or license information are provided after your purchase is confirmed, and there is no physical shipment. Because delivery is immediate, our refund window is designed to give you a fair period to evaluate the software.",
    ],
  },
  {
    heading: "7. Situations that are not eligible",
    paragraphs: [
      "We may decline a refund where there is evidence of abuse, where the software has been redistributed or resold in violation of the Terms of Service, or where a refund has already been provided for the same purchase.",
    ],
  },
  {
    heading: "8. Chargebacks and disputes",
    paragraphs: [
      "If you have a concern about a charge, please contact us first — we are usually able to resolve issues quickly. Initiating a chargeback without contacting us may delay resolution. Payments are processed by Paddle, so disputes may also be handled through Paddle in accordance with its policies.",
    ],
  },
  {
    heading: "9. How we process approved refunds",
    paragraphs: [
      "Approved refunds are processed by Paddle back to your original payment method. The time for the funds to appear depends on your bank or payment provider, and we will confirm once your refund has been initiated.",
    ],
  },
  {
    heading: "10. Contact",
    paragraphs: [
      `To request a refund or ask a question about this policy, contact ${site.entity} at ${site.supportEmail}. We reply ${site.responseTime}.`,
    ],
  },
];

export default function RefundPolicy() {
  return (
    <LegalPageLayout
      title="Refund Policy"
      documentTitle={`${site.brand} — Refund Policy`}
      intro={`This Refund Policy explains the refund window, how to request a refund, and how subscription cancellations work for ${site.entity}.`}
      sections={sections}
    />
  );
}
