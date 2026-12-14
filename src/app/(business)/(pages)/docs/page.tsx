import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { Container, Section } from "@/components/marketing/section";
import { docsByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "AutoFlow documentation: getting started, core concepts, and setup guides for Google Drive, Slack, Discord, Notion, and billing.",
};

export default function DocsPage() {
  const categories = docsByCategory();

  return (
    <>
      <PageHero
        eyebrow="Documentation"
        title={
          <>
            Learn AutoFlow,{" "}
            <span className="text-[#8f87ff]">one flow at a time</span>
          </>
        }
        description="Short, practical guides for connecting your tools, building workflows, and understanding credits."
      >
        <Link
          href="/docs/getting-started"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] px-6 py-3 text-sm font-medium text-white transition-all hover:brightness-110"
        >
          Start with the basics
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <Section className="pt-4">
        <Container>
          <div className="flex flex-col gap-10">
            {categories.map(([category, pages]) => (
              <div key={category} className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#8f87ff]" />
                  <h2 className="text-sm font-medium tracking-wide text-white/50 uppercase">
                    {category}
                  </h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {pages.map((doc) => (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}`}
                      className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-[#6D63FB]/40 hover:bg-white/[0.035]"
                    >
                      <h3 className="text-base font-medium text-white">
                        {doc.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">
                        {doc.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-white/40 transition-colors group-hover:text-white">
                        <Clock className="h-3 w-3" />
                        Updated {doc.updated}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
