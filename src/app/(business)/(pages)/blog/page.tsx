import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { CTABand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import {
  Container,
  Section,
  SectionHeading,
} from "@/components/marketing/section";
import { blogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Product updates, automation guides, and notes on building AutoFlow.",
};

export default function BlogPage() {
  const featured = blogPosts.find((post) => post.featured) ?? blogPosts[0];
  const rest = blogPosts.filter((post) => post.slug !== featured.slug);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={
          <>
            Notes on automation,{" "}
            <span className="text-[#8f87ff]">product, and focus</span>
          </>
        }
        description="Launch updates, practical workflow ideas, and the thinking behind AutoFlow."
      />

      <Section className="pt-4">
        <Container>
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[#6D63FB]/40 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-white/40">
                <span className="rounded-full border border-[#6D63FB]/30 bg-[#6D63FB]/10 px-2.5 py-1 text-[#cfccff]">
                  {featured.tag}
                </span>
                <span>{featured.date}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {featured.readingTime}
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-medium tracking-tight text-white sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">
                {featured.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-white/50 transition-colors group-hover:text-white">
                Read the post
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
            <div className="relative h-40 overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(140deg,#1C166E,#020208)] sm:h-52">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px]" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs text-white/70 backdrop-blur">
                  {featured.tag}
                </span>
              </div>
            </div>
          </Link>

          {rest.length ? (
            <div className="mt-12">
              <SectionHeading align="left" title="More from the blog" />
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {rest.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[#6D63FB]/40"
                  >
                    <div className="flex flex-wrap items-center gap-3 text-xs text-white/40">
                      <span className="rounded-full border border-[#6D63FB]/30 bg-[#6D63FB]/10 px-2.5 py-1 text-[#cfccff]">
                        {post.tag}
                      </span>
                      <span>{post.date}</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/45 transition-colors group-hover:text-white">
                      Read the post
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
