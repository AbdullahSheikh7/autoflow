import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  Eye,
  Gauge,
  Lock,
  Sparkles,
} from "lucide-react";
import { CTABand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import {
  Container,
  Section,
  SectionHeading,
} from "@/components/marketing/section";
import { siteConfig } from "@/lib/marketing";

export const metadata: Metadata = {
  title: "About",
  description:
    "AutoFlow is a visual automation platform built by Abdullah Sheikh. Learn the mission and the principles behind the product.",
};

const principles = [
  {
    icon: Eye,
    title: "Visible by default",
    description:
      "The canvas should show exactly what runs, in what order. No hidden steps, no magic that only the builder understands.",
  },
  {
    icon: Gauge,
    title: "Predictable cost",
    description:
      "One credit per run is easy to reason about. Pricing should never require a spreadsheet to understand.",
  },
  {
    icon: Lock,
    title: "Scoped access",
    description:
      "Connections use official authorization flows and only the access each action needs.",
  },
  {
    icon: Blocks,
    title: "Fewer, deeper integrations",
    description:
      "Four tools done properly beat forty half-working connectors. Depth is the feature.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Automation should feel like{" "}
            <span className="text-[#8f87ff]">drawing the process</span>
          </>
        }
        description="AutoFlow is a visual automation platform for people who would rather build than copy-paste between four apps."
      />

      <Section className="pt-4">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="flex flex-col gap-5 text-base leading-relaxed text-white/60">
              <p>
                Most automation tools ask you to think like a developer. They
                hide the process behind forms, steps, and configuration screens.
                AutoFlow takes the opposite approach: the workflow is a canvas
                you can read at a glance.
              </p>
              <p>
                The product started with a simple personal frustration — the
                same four apps, the same copy-paste loop, every single week. A
                file lands in Drive, someone has to tell Slack, log it in Notion,
                and ping Discord. Each step takes seconds; the context switching
                takes hours.
              </p>
              <p>
                AutoFlow compresses that loop into one published flow. You
                connect the tools once, draw the process once, and the busywork
                runs itself. Credits are transparent, the editor is visual, and
                every integration is built to go deep rather than wide.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/30 hover:text-white"
                >
                  Connect on LinkedIn
                </a>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/30 hover:text-white"
                >
                  Follow on GitHub
                </a>
              </div>
            </div>

            <div className="h-fit rounded-2xl border border-white/10 bg-[linear-gradient(160deg,rgba(109,99,251,0.12),rgba(2,2,8,0.6))] p-6">
              <span className="grid h-14 w-14 place-items-center rounded-full border border-[#6D63FB]/40 bg-[#1C166E] text-lg font-medium text-white">
                AS
              </span>
              <h2 className="mt-4 text-lg font-medium text-white">
                Abdullah Sheikh
              </h2>
              <p className="text-sm text-white/45">Founder & developer</p>
              <p className="mt-4 text-sm leading-relaxed text-white/55">
                Building AutoFlow in public, one integration at a time. If you
                have a workflow that should exist, I want to hear about it.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#b8b3ff] transition-colors hover:text-white"
              >
                Get in touch
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-white/[0.06] bg-white/[0.012]">
        <Container>
          <SectionHeading
            eyebrow="Principles"
            title="The rules the product is built on"
            description="These are not slogans. They are constraints that decide what ships and what does not."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-white/10 bg-[#05050c] p-6"
              >
                <principle.icon className="h-5 w-5 text-[#b8b3ff]" />
                <h3 className="mt-4 text-base font-medium text-white">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <Sparkles className="h-5 w-5 text-[#8f87ff]" />
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Built for the next hundred flows
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              AutoFlow is early, and that is deliberate. The integrations that
              exist are reliable, the pricing is honest, and new capabilities
              ship when they are ready — not when a launch calendar says so.
            </p>
          </div>
        </Container>
      </Section>

      <CTABand
        title="Build your first flow with us"
        description="Create a free account and see whether AutoFlow earns a place in your week."
      />
    </>
  );
}
