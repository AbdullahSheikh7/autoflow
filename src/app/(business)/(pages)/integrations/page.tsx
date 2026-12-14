import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";
import { CTABand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/marketing/section";
import { integrations, roadmapIntegrations } from "@/lib/marketing";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "Connect Google Drive, Slack, Discord, and Notion to AutoFlow. See what each integration can do and what is coming next.",
};

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title={
          <>
            One canvas for the tools your team{" "}
            <span className="text-[#8f87ff]">already lives in</span>
          </>
        }
        description="Authorize a tool once, then reuse the connection in every workflow. Here is exactly what each integration can do today."
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] px-6 py-3 text-sm font-medium text-white transition-all hover:brightness-110"
          >
            Connect your tools
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/docs/core-concepts"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/30"
          >
            Read the docs
          </Link>
        </div>
      </PageHero>

      <Section className="pt-4">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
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
                        width={44}
                        height={44}
                        className="h-10 w-10 object-contain"
                      />
                    ) : null}
                    <div>
                      <h2 className="text-lg font-medium text-white">
                        {integration.name}
                      </h2>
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
                <ul className="mt-5 flex flex-col gap-2.5">
                  {integration.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2.5 text-sm text-white/50"
                    >
                      <Check className="h-4 w-4 text-[#8f87ff]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-y border-white/[0.06] bg-white/[0.012]">
        <Container>
          <SectionHeading
            eyebrow="Roadmap"
            title="What is coming next"
            description="These nodes are visible in the editor as the roadmap matures. They are not live yet — we will label them clearly when they are."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmapIntegrations.map((integration) => (
              <div
                key={integration.name}
                className="rounded-2xl border border-dashed border-white/15 bg-white/[0.015] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-white/80">
                    {integration.name}
                  </h3>
                  <Clock className="h-3.5 w-3.5 text-white/30" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/45">
                  {integration.description}
                </p>
                <span className="mt-4 inline-block rounded-full border border-white/10 px-2.5 py-1 text-[10px] tracking-wide text-white/35 uppercase">
                  Coming soon
                </span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <Eyebrow>Connections</Eyebrow>
              <h2 className="mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl">
                Authorize once. Reuse everywhere.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/60">
                Connections live outside individual workflows. When you add a
                Slack action to a new flow, the channel list is already there.
              </p>
              <div className="mt-6 flex flex-col gap-4">
                {[
                  {
                    title: "OAuth where available",
                    description:
                      "Slack and Notion use their official authorization flows. Tokens are scoped to what the action needs.",
                  },
                  {
                    title: "Webhooks where appropriate",
                    description:
                      "Discord actions use a channel webhook you create. Revoke it in Discord at any time.",
                  },
                  {
                    title: "Drive push channels",
                    description:
                      "Google Drive triggers use change notifications with automatic renewal.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#6D63FB]/40 bg-[#6D63FB]/10 text-xs font-medium text-[#b8b3ff]">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-white/55">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#05050c] p-6">
              <p className="text-xs tracking-wide text-white/35 uppercase">
                Example flow
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-[#6D63FB]/30 bg-[#6D63FB]/10 p-3">
                  <Image
                    src="/googleDrive.png"
                    alt=""
                    width={28}
                    height={28}
                    className="h-6 w-6 object-contain"
                  />
                  <div>
                    <p className="text-sm font-medium text-white">
                      Google Drive
                    </p>
                    <p className="text-xs text-white/45">
                      Trigger · file changed
                    </p>
                  </div>
                </div>
                <div className="ml-4 h-6 w-px bg-white/15" />
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <Image
                    src="/slack.png"
                    alt=""
                    width={28}
                    height={28}
                    className="h-6 w-6 object-contain"
                  />
                  <div>
                    <p className="text-sm font-medium text-white">Slack</p>
                    <p className="text-xs text-white/45">
                      Action · post message
                    </p>
                  </div>
                </div>
                <div className="ml-4 h-6 w-px bg-white/15" />
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <Image
                    src="/notion.png"
                    alt=""
                    width={28}
                    height={28}
                    className="h-6 w-6 object-contain"
                  />
                  <div>
                    <p className="text-sm font-medium text-white">Notion</p>
                    <p className="text-xs text-white/45">
                      Action · create page
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-white/35">
                One published flow. One credit per run. Three apps updated
                automatically.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <CTABand
        title="Connect your first tool in minutes"
        description="Create a free account, authorize Google Drive, and publish a notification flow today."
      />
    </>
  );
}
