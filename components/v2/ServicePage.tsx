import Image from "next/image";
import type { ServiceTab } from "@/lib/content";
import { Footer } from "@/components/v2/Sections";
import { MobileBar, Nav } from "@/components/v2/Nav";
import { PillLink } from "@/components/v2/Pill";

function ServiceBody({ service }: { service: ServiceTab }) {
  return (
    <div className="mt-10 space-y-12">
      <div className="overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#f4f0e8]">
        <Image
          src={service.image}
          alt={service.alt}
          width={1200}
          height={680}
          className="h-auto w-full object-cover"
          sizes="(max-width: 768px) 100vw, 720px"
          priority
        />
      </div>
      <p className="m-0 font-[family-name:var(--font-v2)] text-[1.05rem] font-medium leading-[1.65] text-[#111111]">
        {service.description}
      </p>
      {service.groups.map((group) => (
        <section key={group.title} aria-labelledby={`${service.id}-${group.title}`}>
          <h2
            id={`${service.id}-${group.title}`}
            className="m-0 font-[family-name:var(--font-v2)] text-[1.05rem] font-semibold tracking-[-0.02em] text-[#111111]"
          >
            {group.title}
          </h2>
          <ul className="m-0 mt-3 list-disc space-y-2 pl-5 font-[family-name:var(--font-v2)] text-[0.95rem] font-medium leading-[1.65] text-[#111111]">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function ServicePage({ service }: { service: ServiceTab }) {
  return (
    <>
      <Nav />
      <main id="top" className="px-5 pt-[max(7.5rem,6rem+4vh)] pb-24 sm:px-8 sm:pb-28">
        <article className="mx-auto w-full max-w-[720px]">
          <p className="m-0 font-[family-name:var(--font-v2)] text-[0.875rem] font-semibold text-[#d5360c]">
            {service.focus ?? "Services"}
          </p>
          <h1 className="m-0 mt-3 text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1.02] font-normal tracking-[-0.03em] text-balance text-[#111111]">
            {service.title}
          </h1>
          <p className="m-0 mt-4 font-[family-name:var(--font-v2)] text-[1rem] font-medium leading-[1.5] text-[#111111]/80">
            {service.blurb}
          </p>
          <ServiceBody service={service} />
          <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-[#111111]/15 pt-10">
            <PillLink href="/#consult">Talk to an advisor</PillLink>
            <a
              href="/#services"
              className="font-[family-name:var(--font-v2)] text-[0.9rem] font-semibold text-[#111111] underline decoration-[#111111]/30 underline-offset-4 hover:decoration-[#111111]"
            >
              All services
            </a>
          </div>
        </article>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}