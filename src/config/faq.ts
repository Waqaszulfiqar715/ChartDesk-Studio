export type FaqItem = { q: string; a: string };

export const homeFaq: FaqItem[] = [
  {
    q: "What exactly is ChartDesk Studio?",
    a: "ChartDesk Studio is a desktop-style software workspace for building chart layouts, organizing backtesting research data, and reusing analysis templates. It is an informational and educational productivity tool — it helps you keep your own research tidy and repeatable.",
  },
  {
    q: "Who is ChartDesk Studio for?",
    a: "Self-directed learners, students, developers, and data-curious hobbyists who want a clean, organized place to study price data and structure their own chart workflows. No prior tooling experience is required.",
  },
  {
    q: "Is ChartDesk Studio financial or investment advice?",
    a: "No. ChartDesk Studio does not provide financial or investment advice, buy/sell signals, trading recommendations, or any profit guarantees. It does not manage money and does not tell you what to buy or sell. It is software you use to organize data and workflows for your own informational and educational purposes.",
  },
  {
    q: "Does it connect to a brokerage, exchange, or crypto wallet?",
    a: "No. ChartDesk Studio does not connect to brokerages, crypto exchanges, or wallets, and it does not place trades or move funds. You import the data you want to study and keep the results on your own machine.",
  },
  {
    q: "Do I need an account to browse this website?",
    a: "No. Every page on this site — including pricing and all policy pages — is public. There is no login wall and nothing is hidden behind a paywall on this website.",
  },
  {
    q: "Where is my research data stored?",
    a: "ChartDesk Studio is local-first: your layouts, templates, and imported datasets stay on your own device. You can export your work to CSV or PNG at any time, and nothing is uploaded to us by default.",
  },
  {
    q: "What tools come with the workspace?",
    a: "The workspace includes customizable chart layouts, a research organizer for backtesting notes and datasets, a reusable template library, import/export utilities, and workflow notes so your analysis stays consistent from session to session.",
  },
  {
    q: "How is billing and payment handled?",
    a: "Payments are securely processed by Paddle, our Merchant of Record, which handles checkout, receipts, and applicable taxes. You can cancel a subscription at any time, and refunds are covered by our Refund Policy.",
  },
];

export const pricingFaq: FaqItem[] = [
  {
    q: "How does billing work?",
    a: "Starter ($29/mo) and Pro ($79/mo) are billed monthly on a recurring basis. Lifetime ($199) is a single one-time payment. Your plan and billing frequency are shown clearly on each card above — there are no hidden fees.",
  },
  {
    q: "Who is the Merchant of Record?",
    a: "Paddle acts as the Merchant of Record for all purchases. This means Paddle securely processes your payment, issues your receipt, and handles applicable sales taxes and VAT on our behalf.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "Yes. You can cancel a monthly subscription at any time. Once cancelled, you keep access until the end of the current billing period, and you will not be charged again.",
  },
  {
    q: "What is the refund window?",
    a: "Digital purchases are covered by a 14-day refund window from the date of purchase. See our Refund Policy for eligibility and how to request one.",
  },
  {
    q: "Do I get updates with the Lifetime plan?",
    a: "Lifetime includes permanent access to the current release plus its core updates. New standalone products or major version upgrades may be offered separately.",
  },
  {
    q: "Can I switch plans later?",
    a: "Yes. Contact support and we will help you move between Starter and Pro. Because checkout is handled by Paddle, any change to billing is reflected on your next Paddle receipt.",
  },
];
