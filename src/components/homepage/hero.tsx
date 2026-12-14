import Link from "next/link";
import { Lora } from "next/font/google";
import { ArrowRight, Cloud, MessageSquare, Sparkles } from "lucide-react";
import { BrowserFrame } from "@/components/marketing/browser-frame";
import { Container } from "@/components/marketing/section";

const lora = Lora({ subsets: ["latin"], style: "italic" });

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-12rem] h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-[#6D63FB]/20 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
      </div>

      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[linear-gradient(90deg,#1C166E,#020208)] px-3.5 py-1.5 text-xs text-white/70 shadow-[inset_1px_1px_4px_rgba(255,255,255,0.08)]">
            <Sparkles className="h-3.5 w-3.5 text-[#b8b3ff]" />
            <span>Visual automation for the tools you already use</span>
          </div>

          <h1 className="mt-6 text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl md:text-[4.25rem]">
            Automate your workflow
            <br />
            with <span className={`${lora.className} italic`}>AutoFlow</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
            Connect Google Drive, Slack, Discord, and Notion in one visual
            canvas. Trigger actions the moment something changes — no code, no
            glue scripts, no busywork.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/sign-up"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] px-6 py-3 text-sm font-medium text-white shadow-[0_0_32px_rgba(109,99,251,0.4)] transition-all hover:brightness-110"
            >
              Start free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/docs/getting-started"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.06]"
            >
              See how it works
            </Link>
          </div>

          <p className="mt-4 text-xs text-white/35">
            10 free credits · No credit card required · Cancel anytime
          </p>
        </div>

        <div className="relative mt-16 sm:mt-20">
          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-8 -z-10 h-full rounded-3xl bg-[#6D63FB]/20 blur-3xl"
          />

          <div className="absolute -left-6 top-16 z-10 hidden w-52 rounded-xl border border-white/10 bg-[#0A0A14]/90 p-3 shadow-2xl backdrop-blur-xl lg:block">
            <p className="text-[10px] font-medium tracking-wide text-white/40 uppercase">
              Trigger
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#6D63FB]/15 text-[#b8b3ff]">
                <Cloud className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-medium text-white">Google Drive</p>
                <p className="text-[11px] text-white/45">File changed</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-6 bottom-20 z-10 hidden w-52 rounded-xl border border-white/10 bg-[#0A0A14]/90 p-3 shadow-2xl backdrop-blur-xl lg:block">
            <p className="text-[10px] font-medium tracking-wide text-white/40 uppercase">
              Action
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#28c840]/10 text-[#6ee787]">
                <MessageSquare className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-medium text-white">Slack</p>
                <p className="text-[11px] text-white/45">Message sent</p>
              </div>
            </div>
          </div>

          <BrowserFrame
            src="/p1.png"
            alt="AutoFlow visual workflow editor with connected trigger and action nodes"
            priority
            className="mx-auto max-w-5xl"
          />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-white/40">
          <span className="tracking-wide uppercase">Connects with</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6D63FB]" />
            Google Drive
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6D63FB]" />
            Slack
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6D63FB]" />
            Discord
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6D63FB]" />
            Notion
          </span>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
