import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CreditCard,
  GitBranch,
  Plug,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";
import { BrowserFrame } from "@/components/marketing/browser-frame";
import { CTABand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore AutoFlow's visual workflow builder, Google Drive triggers, multi-step actions, native integrations, and credit-based pricing.",
};

const detailSections = [
  {
    eyebrow: "Builder",
    title: "A canvas that shows the whole process",
    description:
      "Drop a trigger, chain actions, and connect the dots. The canvas is the workflow — every node is a real step that runs in order, and you can rearrange the process without rewriting anything.",
    bullets: [
      "Drag-and-drop trigger and action nodes",
      "Snap-to-canvas connections between steps",
      "Save drafts and publish when you are ready",
      "Only one trigger per workflow, as many actions as you need",
    ],
    image: "/p2.png",
    alt: "AutoFlow workflow canvas",
    width: 2032,
    height: 1542,
    icon: Workflow,
  },
  {
    eyebrow: "Triggers",
    title: "Start the moment something changes",
    description:
      "Google Drive is a native trigger. AutoFlow subscribes to change notifications for your account and starts every published workflow when a file changes — no polling loops or cron jobs.",
    bullets: [
      "Drive-wide change detection",
      "Push notifications from Google Drive",
      "Automatic channel renewal",
      "Works with personal and shared drives",
    ],
    image: "/p6.png",
    alt: "AutoFlow Google Drive trigger configuration",
    width: 1894,
    height: 1510,
    icon: Zap,
  },
  {
    eyebrow: "Logic",
    title: "Flows that match how work actually happens",
    description:
      "Add multiple actions and wait steps to a single flow. A three-step automation still costs one credit per run, so good design is never punished.",
    bullets: [
      "Multi-step action chains",
      "Wait steps for batched delivery",
      "Slack, Discord, and Notion actions",
      "One credit per completed run",
    ],
    image: "/p4.png",
    alt: "AutoFlow multi-step workflow",
    width: 1950,
    height: 1180,
    icon: GitBranch,
  },
];

const capabilities = [
  {
    icon: Plug,
    title: "Four native integrations",
    description:
      "Google Drive, Slack, Discord, and Notion are built in — authorized once and reusable across every workflow.",
  },
  {
    icon: CreditCard,
    title: "Credits you can see",
    description:
      "One credit per run, with a live credit tracker so you always know where your account stands.",
  },
  {
    icon: ShieldCheck,
    title: "Scoped access",
    description:
      "OAuth for Slack and Notion, webhooks for Discord, and Drive push channels. No passwords stored.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title={
          <>
            Built for automations you will{" "}
            <span className="text-[#8f87ff]">actually maintain</span>
          </>
        }
        description="AutoFlow focuses on the parts that matter: a clear editor, real triggers, reliable delivery, and pricing that makes sense."
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] px-6 py-3 text-sm font-medium text-white transition-all hover:brightness-110"
          >
            Start free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/30"
          >
            See pricing
          </Link>
        </div>
      </PageHero>

      <Section className="pt-4">
        <Container>
          <div className="grid gap-4 md:grid-cols-3">
            {capabilities.map((capability) => (
              <div
                key={capability.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
              >
                <capability.icon className="h-5 w-5 text-[#b8b3ff]" />
                <h2 className="mt-4 text-base font-medium text-white">
                  {capability.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {detailSections.map((detail, index) => (
        <Section
          key={detail.title}
          className={index % 2 === 0 ? "border-y border-white/[0.06]" : ""}
        >
          <Container>
            <div
              className={`grid items-center gap-10 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div>
                <Eyebrow>
                  <detail.icon className="h-3 w-3" />
                  {detail.eyebrow}
                </Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl">
                  {detail.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/60">
                  {detail.description}
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  {detail.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm text-white/60"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8f87ff]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              <BrowserFrame
                src={detail.image}
                alt={detail.alt}
                width={detail.width}
                height={detail.height}
                url="app.autoflow.dev/workflows/editor"
              />
            </div>
          </Container>
        </Section>
      ))}

      <Section className="border-t border-white/[0.06]">
        <Container>
          <SectionHeading
            eyebrow="Under the hood"
            title="Reliable by default"
            description="AutoFlow handles the plumbing so your flows keep running after the demo."
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {[
              "Credits decrement only after a completed run",
              "Workflow paths are stored as ordered steps",
              "Drive channels are renewed automatically",
              "Publishing is reversible at any time",
              "Stripe handles subscriptions and invoices",
              "Every connection is scoped to your account",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white/60"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8f87ff]" />
                {item}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
