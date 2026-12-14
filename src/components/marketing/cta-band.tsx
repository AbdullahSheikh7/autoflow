import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "./section";

export function CTABand({
  title = "Ready to automate the busywork?",
  description = "Start free with 10 credits. Connect your first tool, publish a flow, and watch it run.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-[#6D63FB]/30 bg-[linear-gradient(140deg,#12102e,#020208_55%)] px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute left-1/2 top-[-8rem] h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[#6D63FB]/25 blur-[100px]" />
          </div>
          <div className="relative flex flex-col items-center gap-5">
            <h2 className="max-w-2xl text-3xl font-medium tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="max-w-xl text-base text-white/60">{description}</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] px-6 py-3 text-sm font-medium text-white shadow-[0_0_30px_rgba(109,99,251,0.35)] transition-all hover:brightness-110"
              >
                Get started free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.06]"
              >
                Compare plans
              </Link>
            </div>
            <p className="text-xs text-white/35">
              No credit card required · Cancel anytime
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
