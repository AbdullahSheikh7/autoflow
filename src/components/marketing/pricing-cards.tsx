import Link from "next/link";
import { Check } from "lucide-react";
import { pricingPlans } from "@/lib/marketing";
import { cx } from "./section";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid w-full gap-6 lg:grid-cols-3">
      {pricingPlans.map((plan) => (
        <div
          key={plan.name}
          className={cx(
            "relative flex flex-col rounded-2xl border p-6 transition-colors",
            plan.highlighted
              ? "border-[#6D63FB]/60 bg-[linear-gradient(180deg,rgba(109,99,251,0.14),rgba(2,2,8,0.6))] shadow-[0_0_60px_-20px_rgba(109,99,251,0.6)]"
              : "border-white/10 bg-white/[0.02] hover:border-white/20",
          )}
        >
          {plan.highlighted ? (
            <span className="absolute -top-3 left-6 rounded-full border border-[#6D63FB]/50 bg-[#1C166E] px-3 py-1 text-[11px] font-medium tracking-wide text-white uppercase">
              Most popular
            </span>
          ) : null}

          <h3 className="text-lg font-medium text-white">{plan.name}</h3>
          <p className="mt-1 text-sm text-white/50">{plan.description}</p>

          <div className="mt-6 flex items-baseline gap-1.5">
            <span className="text-4xl font-medium tracking-tight text-white">
              {plan.price}
            </span>
            <span className="text-sm text-white/40">/ {plan.cadence}</span>
          </div>
          <p className="mt-2 text-sm font-medium text-[#b8b3ff]">
            {plan.credits}
          </p>

          <ul className="mt-6 flex flex-1 flex-col gap-3">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-white/65"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8f87ff]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/sign-up"
            className={cx(
              "mt-7 rounded-full px-5 py-3 text-center text-sm font-medium transition-colors",
              plan.highlighted
                ? "bg-[linear-gradient(135deg,#6D63FB,#4c42e0)] text-white hover:brightness-110"
                : "border border-white/15 bg-white/[0.04] text-white hover:border-white/30 hover:bg-white/[0.07]",
            )}
          >
            {plan.cta}
          </Link>

          {!compact ? (
            <p className="mt-3 text-center text-xs text-white/35">
              No credit card required
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
