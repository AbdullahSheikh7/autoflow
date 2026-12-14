import { ChevronDown } from "lucide-react";

export function FAQ({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="w-full divide-y divide-white/[0.08] rounded-2xl border border-white/10 bg-white/[0.02]">
      {items.map((item) => (
        <details key={item.question} className="group px-5 py-4 sm:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-medium text-white sm:text-base">
            {item.question}
            <ChevronDown className="h-4 w-4 shrink-0 text-white/40 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/55">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
