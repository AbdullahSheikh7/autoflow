import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  GitBranch,
  Plug,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";
import {
  faqs,
  features,
  integrations,
  steps,
  templates,
} from "@/lib/marketing";
import { FAQ } from "@/components/marketing/faq";
import { PricingCards } from "@/components/marketing/pricing-cards";
import { BrowserFrame } from "@/components/marketing/browser-frame";
import {
  Container,
  Section,
  SectionHeading,
} from "@/components/marketing/section";

const featureIcons = {
  workflow: Workflow,
  zap: Zap,
  branch: GitBranch,
  plug: Plug,
  credit: CreditCard,
  shield: ShieldCheck,
};

export function IntegrationStrip() {
  return (
    <div className="border-y border-white/[0.06] bg-white/[0.01]">
      <Container className="flex flex-col items-center gap-5 py-8 sm:flex-row sm:justify-between">
        <p className="text-xs tracking-wide text-white/35 uppercase">
          One canvas for the tools your team already runs on
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {integrations.map((integration) => (
            <div
              key={integration.name}
              className="flex items-center gap-2 text-sm text-white/55"
            >
              {integration.image ? (
                <Image
                  src={integration.image}
                  alt=""
                  width={24}
                  height={24}
                  className="h-5 w-5 object-contain"
                />
              ) : null}
              <span>{integration.name}</span>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export function FeatureBento() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Why AutoFlow"
          title="Everything you need to put repetitive work on autopilot"
          description="A focused builder, real triggers, and integrations that go deep — not a toy demo of an automation tool."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = featureIcons[feature.icon];
            const isWide = feature.className?.includes("col-span-2");
            return (
              <div
                key={feature.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[#6D63FB]/40 hover:bg-white/[0.035] ${
                  feature.className ?? ""
                }`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[linear-gradient(135deg,rgba(109,99,251,0.25),rgba(2,2,8,0.4))] text-[#b8b3ff]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-base font-medium text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/55">
                  {feature.description}
                </p>

                {isWide && index === 0 ? (
                  <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.07] bg-black/20 p-3">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/60">
                      Trigger · Drive
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#6D63FB]" />
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/60">
                      Action · Slack
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#6D63FB]" />
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/60">
                      Action · Notion
                    </span>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export function HowItWorks() {
  return (
    <Section className="border-y border-white/[0.06] bg-white/[0.012]">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="From idea to published flow in three steps"
          description="No onboarding maze. Connect a tool, draw the process, and publish."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-white/10 bg-[#05050c] p-6"
            >
              <span className="text-sm font-medium text-[#8f87ff]">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-medium text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <BrowserFrame
            src="/p2.png"
            alt="AutoFlow workflow canvas with a Google Drive trigger and connected actions"
            url="app.autoflow.dev/workflows/editor"
            width={2032}
            height={1542}
            className="mx-auto max-w-5xl"
          />
        </div>
      </Container>
    </Section>
  );
}

export function IntegrationsShowcase() {
  return (
    <Section>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Integrations"
            title="Connected where your work already happens"
            description="Google Drive starts the flow. Slack, Discord, and Notion finish it. Each connection is authorized once and reused everywhere."
          />
          <Link
            href="/integrations"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/30 hover:text-white"
          >
            View integrations
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {integrations.map((integration) => (
            <div
              key={integration.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {integration.image ? (
                    <Image
                      src={integration.image}
                      alt=""
                      width={40}
                      height={40}
                      className="h-9 w-9 object-contain"
                    />
                  ) : null}
                  <div>
                    <h3 className="text-base font-medium text-white">
                      {integration.name}
                    </h3>
                    <p className="text-xs text-white/40">
                      {integration.role}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#28c840]/25 bg-[#28c840]/10 px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#6ee787] uppercase">
                  Live
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/55">
                {integration.description}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {integration.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-center gap-2 text-xs text-white/45"
                  >
                    <Check className="h-3.5 w-3.5 text-[#8f87ff]" />
                    {bullet}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function TemplatesShowcase() {
  return (
    <Section className="border-y border-white/[0.06] bg-white/[0.012]">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Templates"
            title="Start from a flow that already works"
            description="Copy a proven pattern into your workspace, swap in your accounts, and publish."
          />
          <Link
            href="/automation-templates"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/30 hover:text-white"
          >
            Browse templates
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {templates.slice(0, 3).map((template) => (
            <Link
              key={template.title}
              href="/automation-templates"
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#05050c] p-6 transition-colors hover:border-[#6D63FB]/40"
            >
              <span className="text-[10px] font-medium tracking-wide text-[#8f87ff] uppercase">
                {template.category}
              </span>
              <h3 className="mt-3 text-base font-medium text-white">
                {template.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">
                {template.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                <span className="rounded-full border border-[#6D63FB]/30 bg-[#6D63FB]/10 px-2.5 py-1 text-[11px] text-[#cfccff]">
                  {template.trigger}
                </span>
                {template.actions.map((action) => (
                  <span
                    key={action}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/50"
                  >
                    {action}
                  </span>
                ))}
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs text-white/40 transition-colors group-hover:text-white">
                Use this template
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function PricingPreview() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple credits. No surprise invoices."
          description="One credit per workflow run. Start free, upgrade when your automations prove themselves."
        />
        <div className="mt-14">
          <PricingCards compact />
        </div>
        <p className="mt-6 text-center text-sm text-white/40">
          Need the full comparison?{" "}
          <Link
            href="/pricing"
            className="text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
          >
            See all plan details
          </Link>
        </p>
      </Container>
    </Section>
  );
}

export function FounderNote() {
  return (
    <Section className="border-y border-white/[0.06] bg-white/[0.012]">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-[#6D63FB]/40 bg-[linear-gradient(135deg,#1C166E,#020208)] text-lg font-medium text-white">
            AS
          </span>
          <blockquote className="mt-6 text-xl leading-relaxed text-white/75 sm:text-2xl">
            “I built AutoFlow because the best part of my day kept disappearing
            into copy-pasting between the same four apps. The flow should be
            visible, the cost should be obvious, and publishing should take
            minutes — not a sprint.”
          </blockquote>
          <p className="mt-5 text-sm font-medium text-white">
            Abdullah Sheikh
          </p>
          <p className="text-xs text-white/40">Founder & developer, AutoFlow</p>
          <div className="mt-5 flex items-center gap-4 text-sm">
            <a
              href="https://linkedin.com/in/AbdullahSalahuddin"
              target="_blank"
              rel="noreferrer"
              className="text-white/50 transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/AbdullahSheikh7"
              target="_blank"
              rel="noreferrer"
              className="text-white/50 transition-colors hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function FAQSection() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description="Everything you need to know before publishing your first flow."
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <FAQ items={faqs.slice(0, 6)} />
        </div>
      </Container>
    </Section>
  );
}
