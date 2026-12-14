import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CTABand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import {
  Container,
  Section,
} from "@/components/marketing/section";
import { templates } from "@/lib/marketing";

export const metadata: Metadata = {
  title: "Automation templates",
  description:
    "Ready-to-use AutoFlow recipes connecting Google Drive, Slack, Discord, and Notion. Rebuild one in the visual editor, connect your accounts, and publish.",
};

const categories = Array.from(new Set(templates.map((template) => template.category)));

export default function TemplatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Templates"
        title={
          <>
            Start from a flow that{" "}
            <span className="text-[#8f87ff]">already works</span>
          </>
        }
        description="Pick a recipe, rebuild it with your own connections in the editor, and publish. Every recipe uses the same native integrations as the editor."
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] px-6 py-3 text-sm font-medium text-white transition-all hover:brightness-110"
          >
            Start building
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/integrations"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/30"
          >
            View integrations
          </Link>
        </div>
      </PageHero>

      <Section className="pt-4">
        <Container>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#6D63FB]/30 bg-[#6D63FB]/10 px-3 py-1.5 text-xs text-[#cfccff]">
              All
            </span>
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-white/45"
              >
                {category}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <Link
                key={template.title}
                href="/sign-up"
                className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[#6D63FB]/40 hover:bg-white/[0.035]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-medium tracking-wide text-[#8f87ff] uppercase">
                    {template.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition-colors group-hover:text-white" />
                </div>
                <h2 className="mt-3 text-base font-medium text-white">
                  {template.title}
                </h2>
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
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#05050c] p-6 text-center">
            <p className="text-sm text-white/60">
              Templates are patterns, not magic. You still choose the folder,
              channel, and database when you set them up.
            </p>
            <Link
              href="/docs/getting-started"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-white/50 transition-colors hover:text-white"
            >
              Read the setup guide
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
