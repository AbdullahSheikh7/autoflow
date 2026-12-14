import type { Metadata } from "next";
import { LegalContent } from "@/components/marketing/legal";
import { PageHero } from "@/components/marketing/page-hero";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How AutoFlow collects, uses, stores, and protects your information across accounts, integrations, and billing.",
};

const sections = [
  {
    title: "Overview",
    paragraphs: [
      "AutoFlow is a visual automation platform. This policy explains what information we collect, why we collect it, and the choices you have. It applies to the AutoFlow website and application.",
    ],
  },
  {
    title: "Information we collect",
    paragraphs: [
      "We collect information you provide directly and information generated when you use the product.",
    ],
    items: [
      "Account details such as your name, email address, and profile image, managed through Clerk.",
      "Connection credentials for Google Drive, Slack, Discord, and Notion, stored only to run the workflows you authorize.",
      "Workflow content, including names, descriptions, nodes, edges, and message or page templates.",
      "Usage information such as credit balance, tier, and workflow runs.",
      "Billing information processed by Stripe. AutoFlow does not store full payment card numbers.",
    ],
  },
  {
    title: "How we use information",
    items: [
      "To create and secure your account.",
      "To execute the workflows you build and publish.",
      "To track credits and manage subscriptions.",
      "To diagnose errors and improve reliability.",
      "To respond to support requests and product questions.",
    ],
  },
  {
    title: "Third-party services",
    paragraphs: [
      "AutoFlow relies on trusted providers to operate. Each provider processes only the data needed for its function.",
    ],
    items: [
      "Clerk for authentication and account management.",
      "Stripe for subscriptions, checkout, and invoices.",
      "Google for Drive change notifications and file metadata.",
      "Slack, Discord, and Notion for the actions you configure.",
      "Hosting and database providers that store application data.",
    ],
  },
  {
    title: "Cookies and analytics",
    paragraphs: [
      "The application uses cookies required for authentication and session management. If analytics are enabled, they are used in aggregate to understand which pages and features are useful. You can block non-essential cookies in your browser.",
    ],
  },
  {
    title: "Data retention",
    paragraphs: [
      "Account and workflow data is retained while your account is active. Connection tokens remain until you disconnect the integration or delete your account. Billing records may be retained longer where required by law.",
    ],
  },
  {
    title: "Security",
    paragraphs: [
      "Connections use official OAuth flows or provider webhooks, and access is scoped to what an action needs. No system is completely secure, but we work to limit access, protect credentials, and fix vulnerabilities promptly.",
    ],
  },
  {
    title: "Your rights",
    paragraphs: [
      "You may request access to, correction of, or deletion of your personal information. You can disconnect integrations at any time from the Connections page. To exercise these rights, contact us using the details below.",
    ],
  },
  {
    title: "Children",
    paragraphs: [
      "AutoFlow is not directed at children under 13, and we do not knowingly collect personal information from them.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "We may update this policy as the product evolves. Material changes will be reflected by the updated date above, and where appropriate we will notify account holders.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "Questions about this policy can be sent to hello@autoflow.app or through the contact page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description="What AutoFlow collects, why it needs it, and how you stay in control."
      />
      <LegalContent updated="December 11, 2026" sections={sections} />
    </>
  );
}
