import { Container } from "./section";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export function LegalContent({
  updated,
  sections,
}: {
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <div className="border-t border-white/[0.06]">
      <Container className="max-w-3xl py-16">
        <p className="text-sm text-white/40">Last updated: {updated}</p>
        <div className="mt-10 flex flex-col gap-10">
          {sections.map((section, index) => (
            <section key={section.title} className="flex flex-col gap-3">
              <h2 className="text-xl font-medium text-white">
                {index + 1}. {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-white/60"
                >
                  {paragraph}
                </p>
              ))}
              {section.items ? (
                <ul className="flex flex-col gap-2 pl-1">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-white/60"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D63FB]" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
        <p className="mt-12 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs leading-relaxed text-white/40">
          This document is provided for transparency and does not constitute
          legal advice. If you need a contract for your organization, contact
          us before relying on these terms.
        </p>
      </Container>
    </div>
  );
}
