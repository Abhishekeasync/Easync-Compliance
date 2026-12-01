import type { LegalSection } from "@/lib/legal";
import { legalMeta } from "@/lib/legal";
import { Footer } from "@/components/v2/Sections";
import { MobileBar, Nav } from "@/components/v2/Nav";

function LegalBody({ sections }: { sections: readonly LegalSection[] }) {
  return (
    <div className="v2-legal mt-10 space-y-10">
      {sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
          <h2
            id={`${section.id}-heading`}
            className="m-0 font-[family-name:var(--font-v2)] text-[1.05rem] font-semibold tracking-[-0.02em] text-[#111111]"
          >
            {section.title}
          </h2>
          <div className="mt-3 space-y-3 font-[family-name:var(--font-v2)] text-[0.95rem] font-medium leading-[1.65] text-[#111111]">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="m-0">
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="m-0 list-disc space-y-2 pl-5">
                {section.bullets.map((item) => (
                  <li key={item.slice(0, 48)}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ))}
    </div>
  );
}

export function LegalDocument({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: readonly LegalSection[];
}) {
  return (
    <>
      <Nav />
      <main id="top" className="px-5 pt-[max(7.5rem,6rem+4vh)] pb-24 sm:px-8 sm:pb-28">
        <article className="mx-auto w-full max-w-[720px]">
          <p className="m-0 font-[family-name:var(--font-v2)] text-[0.875rem] font-semibold text-[#d5360c]">Legal</p>
          <h1 className="m-0 mt-3 text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1.02] font-normal tracking-[-0.03em] text-balance">
            {title}
          </h1>
          <p className="m-0 mt-4 font-[family-name:var(--font-v2)] text-[0.875rem] font-medium text-[#111111]/80">
            Last updated {legalMeta.lastUpdated} · {legalMeta.company}, {legalMeta.firm}
          </p>
          <p className="m-0 mt-6 font-[family-name:var(--font-v2)] text-[1rem] font-medium leading-[1.6] text-[#111111]">
            {intro}
          </p>
          <LegalBody sections={sections} />
        </article>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}