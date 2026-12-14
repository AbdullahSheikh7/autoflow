import type { Metadata } from "next";
import { FAQ } from "@/components/marketing/faq";
import { CTABand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import { PricingCards } from "@/components/marketing/pricing-cards";
import {
  Container,
  Section,
  SectionHeading,
} from "@/components/marketing/section";
import { faqs } from "@/lib/marketing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "AutoFlow pricing: start free with 10 credits, Pro with 100 credits for $29.99/month, or Unlimited for $99.99/month.",
};

const comparison = [
  {
    feature: "Monthly credits",
    free: "10",
    pro: "100",
    unlimited: "Unlimited",
  },
  {
    feature: "Workflow drafts",
    free: "Unlimited",
    pro: "Unlimited",
    unlimited: "Unlimited",
  },
  {
    feature: "Google Drive trigger",
    free: "Included",
    pro: "Included",
    unlimited: "Included",
  },
  {
    feature: "Slack, Discord & Notion actions",
    free: "Included",
    pro: "Included",
    unlimited: "Included",
  },
  {
    feature: "Multi-step flows",
    free: "Included",
    pro: "Included",
    unlimited: "Included",
  },
  {
    feature: "Credit usage tracker",
    free: "Included",
    pro: "Included",
    unlimited: "Included",
  },
  {
    feature: "Support",
    free: "Community",
    pro: "Priority email",
    unlimited: "Priority email",
  },
  {
    feature: "Early access to integrations",
    free: "—",
    pro: "—",
    unlimited: "Included",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Pay for the runs you use.{" "}
            <span className="text-[#8f87ff]">Nothing else.</span>
          </>
        }
        description="One credit per workflow run. No per-seat math, no per-step penalties, no surprise overages."
      />

      <Section className="pt-4">
        <Container>
          <PricingCards />
          <p className="mt-8 text-center text-sm text-white/40">
            All plans include the visual editor, native integrations, and
            unlimited drafts.
          </p>
        </Container>
      </Section>

      <Section className="border-y border-white/[0.06] bg-white/[0.012]">
        <Container>
          <SectionHeading
            eyebrow="Compare"
            title="What is included in each plan"
            description="Every plan is the same product — paid plans add credits and support."
          />
          <div className="mt-12 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="px-5 py-4 font-medium text-white/60">
                    Feature
                  </th>
                  <th className="px-5 py-4 font-medium text-white">Free</th>
                  <th className="px-5 py-4 font-medium text-white">Pro</th>
                  <th className="px-5 py-4 font-medium text-white">
                    Unlimited
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr
                    key={row.feature}
                    className={
                      index % 2 === 0
                        ? "bg-transparent"
                        : "bg-white/[0.015]"
                    }
                  >
                    <td className="px-5 py-4 text-white/60">{row.feature}</td>
                    <td className="px-5 py-4 text-white/75">{row.free}</td>
                    <td className="px-5 py-4 text-white/75">{row.pro}</td>
                    <td className="px-5 py-4 text-white/75">
                      {row.unlimited}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Billing FAQ"
            title="The details before you upgrade"
          />
          <div className="mx-auto mt-12 max-w-3xl">
            <FAQ items={faqs} />
          </div>
        </Container>
      </Section>

      <CTABand
        title="Start free, upgrade when it pays off"
        description="Publish a real workflow on the Free plan. Move to Pro when the credits start running out."
      />
    </>
  );
}
