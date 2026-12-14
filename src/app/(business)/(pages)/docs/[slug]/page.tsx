import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { ContentBlocks } from "@/components/marketing/content-blocks";
import { Container } from "@/components/marketing/section";
import { docs, docsByCategory } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = docs.find((item) => item.slug === slug);
  if (!doc) return { title: "Documentation" };
  return {
    title: doc.title,
    description: doc.description,
  };
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const doc = docs.find((item) => item.slug === slug);
  if (!doc) notFound();

  const index = docs.findIndex((item) => item.slug === doc.slug);
  const previous = index > 0 ? docs[index - 1] : null;
  const next = index < docs.length - 1 ? docs[index + 1] : null;
  const categories = docsByCategory();

  return (
    <div className="pt-28">
      <Container className="grid gap-12 py-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="h-fit lg:sticky lg:top-28">
          <p className="text-xs font-medium tracking-wide text-white/35 uppercase">
            Documentation
          </p>
          <nav className="mt-4 flex flex-col gap-6">
            {categories.map(([category, pages]) => (
              <div key={category} className="flex flex-col gap-2">
                <p className="text-[11px] font-medium tracking-wide text-white/30 uppercase">
                  {category}
                </p>
                {pages.map((page) => (
                  <Link
                    key={page.slug}
                    href={`/docs/${page.slug}`}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                      page.slug === doc.slug
                        ? "bg-white/[0.06] text-white"
                        : "text-white/50 hover:bg-white/[0.03] hover:text-white"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0" />
                    {page.title}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-white/35">
            <Link
              href="/docs"
              className="transition-colors hover:text-white"
            >
              Docs
            </Link>
            <span>/</span>
            <span>{doc.category}</span>
          </div>
          <h1 className="mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl">
            {doc.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-white/55">
            {doc.description}
          </p>
          <p className="mt-2 text-xs text-white/35">Updated {doc.updated}</p>

          <div className="mt-10 border-t border-white/[0.08] pt-8">
            <ContentBlocks blocks={doc.blocks} />
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[0.08] pt-6 sm:flex-row">
            {previous ? (
              <Link
                href={`/docs/${previous.slug}`}
                className="group flex flex-col gap-1 rounded-xl border border-white/10 p-4 transition-colors hover:border-white/25 sm:w-1/2"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-white/35">
                  <ArrowLeft className="h-3 w-3" />
                  Previous
                </span>
                <span className="text-sm text-white/70 transition-colors group-hover:text-white">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/docs/${next.slug}`}
                className="group flex flex-col items-end gap-1 rounded-xl border border-white/10 p-4 text-right transition-colors hover:border-white/25 sm:w-1/2"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-white/35">
                  Next
                  <ArrowRight className="h-3 w-3" />
                </span>
                <span className="text-sm text-white/70 transition-colors group-hover:text-white">
                  {next.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </div>

          <div className="mt-10 rounded-2xl border border-[#6D63FB]/30 bg-[#6D63FB]/[0.07] p-6">
            <p className="text-base font-medium text-white">
              Ready to try it?
            </p>
            <p className="mt-1 text-sm text-white/55">
              Create a free account and publish your first workflow with 10
              credits.
            </p>
            <Link
              href="/sign-up"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] px-5 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110"
            >
              Start free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </Container>
    </div>
  );
}
