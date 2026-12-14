import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { ContentBlocks } from "@/components/marketing/content-blocks";
import { Container } from "@/components/marketing/section";
import { blogPosts } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return { title: "Blog" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <article className="pt-32">
      <Container className="max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-white/40 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to blog
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-white/40">
          <span className="rounded-full border border-[#6D63FB]/30 bg-[#6D63FB]/10 px-2.5 py-1 text-[#cfccff]">
            {post.tag}
          </span>
          <span>{post.date}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readingTime}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-medium tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-white/55">
          {post.excerpt}
        </p>
        <p className="mt-6 border-y border-white/[0.08] py-4 text-sm text-white/50">
          By {post.author}
        </p>

        <div className="mt-8">
          <ContentBlocks blocks={post.blocks} />
        </div>
      </Container>

      {related.length ? (
        <Container className="mt-16 max-w-3xl border-t border-white/[0.08] py-12">
          <p className="text-sm font-medium text-white/50">Keep reading</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group rounded-xl border border-white/10 p-4 transition-colors hover:border-[#6D63FB]/40"
              >
                <span className="text-xs text-white/35">{item.tag}</span>
                <p className="mt-2 text-sm font-medium text-white/80 transition-colors group-hover:text-white">
                  {item.title}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-white/40">
                  Read
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      ) : null}

      <Container className="max-w-3xl py-12">
        <div className="rounded-2xl border border-[#6D63FB]/30 bg-[#6D63FB]/[0.07] p-6">
          <p className="text-base font-medium text-white">
            Put this into practice
          </p>
          <p className="mt-1 text-sm text-white/55">
            Create a free AutoFlow account and publish your first workflow with
            10 credits.
          </p>
          <Link
            href="/sign-up"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] px-5 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110"
          >
            Start free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </article>
  );
}
