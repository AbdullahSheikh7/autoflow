import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
} from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { Container, Section } from "@/components/marketing/section";
import { siteConfig } from "@/lib/marketing";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the AutoFlow team about support, integrations, partnerships, or feedback.",
};

const channels = [
  {
    icon: Mail,
    title: "Email",
    description:
      "Best for account questions, billing, and anything that needs a paper trail.",
    href: `mailto:${siteConfig.links.email}`,
    label: siteConfig.links.email,
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    description:
      "Reach the founder directly for partnerships, feedback, or a quick question.",
    href: siteConfig.links.linkedin,
    label: "Abdullah Sheikh",
  },
  {
    icon: Github,
    title: "GitHub",
    description:
      "Follow development and open issues for bugs or integration requests.",
    href: siteConfig.links.github,
    label: "AbdullahSheikh7",
  },
  {
    icon: BookOpen,
    title: "Documentation",
    description:
      "Most setup questions are answered in the docs — start with getting started.",
    href: "/docs/getting-started",
    label: "Read the docs",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to the person who{" "}
            <span className="text-[#8f87ff]">builds it</span>
          </>
        }
        description="AutoFlow is small on purpose. Messages go to the founder, not a ticket queue."
      />

      <Section className="pt-4">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {channels.map((channel) => {
              const external = channel.href.startsWith("http") || channel.href.startsWith("mailto");
              return (
                <Link
                  key={channel.title}
                  href={channel.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[#6D63FB]/40"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-[#b8b3ff]">
                    <channel.icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-base font-medium text-white">
                    {channel.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">
                    {channel.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/50 transition-colors group-hover:text-white">
                    {channel.label}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#05050c] p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#6D63FB]/30 bg-[#6D63FB]/10 text-[#b8b3ff]">
                <MessageSquare className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-medium text-white">
                  Support expectations
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/55">
                  Free accounts get community support. Pro and Unlimited
                  include priority support. Include your workflow ID and a
                  description of the trigger when reporting a bug — it makes
                  fixes much faster.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
