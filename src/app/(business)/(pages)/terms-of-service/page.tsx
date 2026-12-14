import type { Metadata } from "next";
import { LegalContent } from "@/components/marketing/legal";
import { PageHero } from "@/components/marketing/page-hero";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms that govern your use of AutoFlow, including accounts, credits, billing, acceptable use, and integrations.",
};

const sections = [
  {
    title: "Acceptance of terms",
    paragraphs: [
      "By creating an account or using AutoFlow, you agree to these terms. If you do not agree, do not use the service.",
    ],
  },
  {
    title: "Accounts",
    paragraphs: [
      "You are responsible for the accuracy of your account information and for activity under your account. Keep your authentication credentials secure and notify us if you suspect unauthorized access.",
    ],
  },
  {
    title: "Credits and billing",
    items: [
      "Free accounts receive 10 credits per month.",
      "Pro costs $29.99 per month and includes 100 credits per month.",
      "Unlimited costs $99.99 per month and includes unlimited credits.",
      "One credit is consumed per completed workflow run.",
      "Subscriptions are billed through Stripe and renew automatically until cancelled.",
      "When credits run out, published workflows pause until the next cycle or an upgrade.",
    ],
  },
  {
    title: "Acceptable use",
    paragraphs: ["You agree not to use AutoFlow to:"],
    items: [
      "Violate any law or the rights of another person.",
      "Send spam, harassment, or malicious content through connected services.",
      "Attempt to gain unauthorized access to accounts, systems, or data.",
      "Interfere with the operation of the service or place unreasonable load on it.",
      "Resell the service without written permission.",
    ],
  },
  {
    title: "Third-party integrations",
    paragraphs: [
      "AutoFlow connects to services such as Google Drive, Slack, Discord, and Notion. Your use of those services is governed by their own terms. You authorize AutoFlow to act on your behalf only through the connections you create, and you can revoke access at any time.",
    ],
  },
  {
    title: "Intellectual property",
    paragraphs: [
      "You retain ownership of the workflow content you create. AutoFlow retains ownership of the platform, brand, and underlying software. You grant us the limited rights needed to host and execute your workflows.",
    ],
  },
  {
    title: "Availability and changes",
    paragraphs: [
      "The service is provided on an as-is and as-available basis. Features may change, and integrations may be added or deprecated. We aim to communicate material changes but do not guarantee uninterrupted availability.",
    ],
  },
  {
    title: "Disclaimers",
    paragraphs: [
      "To the maximum extent permitted by law, AutoFlow disclaims warranties of merchantability, fitness for a particular purpose, and non-infringement. You are responsible for reviewing whether a workflow is appropriate for your use case.",
    ],
  },
  {
    title: "Limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by law, AutoFlow is not liable for indirect, incidental, special, or consequential damages, or for lost data, profits, or business opportunities arising from use of the service.",
    ],
  },
  {
    title: "Termination",
    paragraphs: [
      "You may stop using AutoFlow at any time. We may suspend or terminate accounts that violate these terms, create risk, or fail to pay applicable fees. Upon termination, access to workflows and connections ends.",
    ],
  },
  {
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws applicable to the operator of AutoFlow, without regard to conflict-of-law rules. If any provision is found unenforceable, the remaining provisions remain in effect.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "Questions about these terms can be sent to hello@autoflow.app or through the contact page.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of service"
        description="The rules for using AutoFlow, written to be readable."
      />
      <LegalContent updated="December 11, 2026" sections={sections} />
    </>
  );
}
