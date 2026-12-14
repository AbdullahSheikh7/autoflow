import { ContentBlock } from "@/lib/content";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={index}
                id={slugify(block.text)}
                className="mt-8 scroll-mt-28 text-2xl font-medium tracking-tight text-white first:mt-0"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={index}
                id={slugify(block.text)}
                className="mt-6 scroll-mt-28 text-lg font-medium text-white"
              >
                {block.text}
              </h3>
            );
          case "p":
            return (
              <p
                key={index}
                className="text-base leading-relaxed text-white/65"
              >
                {block.text}
              </p>
            );
          case "list":
            return (
              <ul key={index} className="flex flex-col gap-2.5 pl-1">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-base leading-relaxed text-white/65"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D63FB]" />
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "steps":
            return (
              <ol key={index} className="flex flex-col gap-4">
                {block.items.map((item, stepIndex) => (
                  <li
                    key={item.title}
                    className="flex gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#6D63FB]/40 bg-[#6D63FB]/10 text-xs font-medium text-[#b8b3ff]">
                      {stepIndex + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-white/55">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            );
          case "callout":
            return (
              <div
                key={index}
                className="rounded-xl border border-[#6D63FB]/30 bg-[#6D63FB]/[0.08] px-4 py-3 text-sm leading-relaxed text-[#cfccff]"
              >
                {block.text}
              </div>
            );
          case "code":
            return (
              <pre
                key={index}
                className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-white/80"
              >
                <code>{block.code}</code>
              </pre>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
