import Image from "next/image";
import { Form } from "@/components/v2/Form";
import { PillLink, QuietLink } from "@/components/v2/Pill";
import { ProofLines } from "@/components/v2/ProofLines";
import { EntityStack } from "@/components/v2/EntityStack";
import { RoadmapClose, RoadmapWheel } from "@/components/v2/RoadmapWheel";
import { ScrollReveal } from "@/components/v2/ScrollReveal";
import {
  audiences,
  footer,
  points,
  reasons,
  stats,
} from "@/lib/content";

const display =
  "m-0 max-w-[14ch] text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[0.94] font-normal tracking-[-0.035em] text-balance";

function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Hero() {
  return (
    <section className="v2-hero px-5 sm:px-8">
      <ScrollReveal immediate className="mx-auto grid w-full max-w-[1180px] items-start gap-11 lg:grid-cols-[minmax(0,1.06fr)_minmax(480px,560px)] lg:gap-[clamp(3rem,5vw,4.5rem)]">
        <div className="flex min-h-0 flex-col lg:min-h-[34rem]">
          <p data-motion className="m-0 font-[family-name:var(--font-v2)] text-[0.875rem] font-semibold leading-snug text-[#d5360c] sm:text-[0.92rem]">
            India entry for US companies, startups and founders
          </p>
          <h1 data-motion className="v2-hero-title m-0 pb-0 text-[clamp(2.7rem,4.25vw,3.95rem)] leading-[1.06] font-normal text-balance">
            Set up your business in India, <em className="italic">without the guesswork.</em>
          </h1>
          <p data-motion className="v2-hero-lede m-0 font-[family-name:var(--font-v2)] text-[1rem] font-medium leading-[1.55] sm:text-[1.05rem]">
            From choosing the right structure to incorporation, registrations, RBI reporting and yearly compliance, one Chartered Accountant-led team handles your Indian entity end to end.
          </p>
          <div data-motion className="mt-9 sm:mt-10">
            <QuietLink href="#how">See how it works</QuietLink>
          </div>
          <ProofLines />
        </div>
        <div data-motion className="v2-hero-panel p-6 sm:p-8 lg:mt-[2.15rem] lg:p-9">
          <Form elevated />
        </div>
      </ScrollReveal>
    </section>
  );
}

export function WhyIndia() {
  return (
    <section id="why-india" className="scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32">
      <Wrap className="!px-0">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,400px)] lg:gap-14">
          <div data-motion>
            <h2 className={display}>
              Global capital is moving to India. <em className="italic">US companies are leading it.</em>
            </h2>
            <p className="mt-6 mb-0 max-w-[46rem] text-lg leading-relaxed text-[#111111]">
              India drew record foreign investment last year, from more countries than ever before, and has opened most sectors to full foreign ownership. For US companies, the door has rarely been this open.
            </p>
          </div>
          <div data-motion className="mx-auto flex w-full max-w-[400px] items-center justify-center lg:mx-0 lg:justify-end lg:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/illustrations/capital.svg"
              alt=""
              width={250}
              height={199}
              className="h-auto w-full max-w-[380px] select-none brightness-0"
              decoding="async"
            />
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 border-t border-[#111111] sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              data-motion
              key={stat.title}
              className="border-b border-[#111111] py-8 sm:max-xl:odd:border-r sm:max-xl:odd:pr-8 sm:max-xl:even:pl-8 xl:border-b-0 xl:px-7 xl:py-9 xl:first:pl-0 xl:last:pr-0 xl:[&:not(:last-child)]:border-r"
            >
              <p className="m-0 text-[clamp(3.1rem,4.6vw,4.5rem)] leading-none font-normal tracking-[-0.04em] tabular-nums">
                {stat.prefix}
                {stat.value}
                {stat.suffix}
              </p>
              <h3 className="mt-5 mb-0 text-lg leading-snug font-medium tracking-[-0.02em]">{stat.title}</h3>
              <p className="mt-2.5 mb-0 max-w-[28ch] text-sm leading-relaxed text-[#111111]/85">{stat.body}</p>
            </article>
          ))}
        </div>
        <div data-motion className="mt-14 max-w-[36rem]">
          <p className="m-0 text-[clamp(1.45rem,2.2vw,1.85rem)] leading-snug tracking-[-0.03em]">
            The opportunity is clear. The regulations are where most companies get stuck. That&apos;s the part we handle.
          </p>
          <div className="mt-6">
            <PillLink href="#consult">Talk to an advisor</PillLink>
          </div>
        </div>
        <p className="mt-10 mb-0 max-w-[70ch] text-sm leading-relaxed text-[#111111]">
          Source: Ministry of Commerce &amp; Industry, Government of India,{" "}
          <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2131716" target="_blank" rel="noopener" className="underline underline-offset-2">
            press release on FDI inflows for FY 2024–25
          </a>{" "}
          (provisional figures).
        </p>
      </Wrap>
    </section>
  );
}

export function Intro() {
  return (
    <section className="px-5 py-8 sm:px-8 sm:pb-20">
      <Wrap className="!px-0">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,440px)] lg:gap-14">
          <div data-motion>
            <h2 className={`${display} max-w-[14ch]`}>
              India is a big opportunity. <em className="italic">The paperwork shouldn&apos;t slow you down.</em>
            </h2>
            <p className="mt-6 mb-0 max-w-[28ch] text-lg leading-snug">One team for the whole filing</p>
            <p className="mt-4 mb-0 max-w-[46rem] text-lg leading-relaxed text-[#111111]">
              Setting up in India means company law, foreign-investment rules, tax registrations and RBI reporting, each with its own forms and deadlines. Most foreign companies end up juggling a lawyer, an accountant and a filing agent. We bring it under one roof.
            </p>
            <div className="mt-8">
              <PillLink href="#how">See how it works</PillLink>
            </div>
          </div>
          <div data-motion className="mx-auto flex w-full max-w-[420px] items-center justify-center lg:mx-0 lg:justify-end lg:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/illustrations/filing.svg"
              alt=""
              width={250}
              height={228}
              className="h-auto w-full max-w-[400px] select-none"
              decoding="async"
            />
          </div>
        </div>
        <div className="mt-16 grid gap-10 border-t border-[#111111] pt-10 md:grid-cols-3">
          {points.map((point) => (
            <div data-motion key={point.title}>
              <h3 className="m-0 text-[1.45rem] leading-tight font-normal tracking-[-0.03em]">{point.title}</h3>
              <p className="mt-3 mb-0 text-base leading-relaxed text-[#111111]">{point.body}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export function WhoWeHelp() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32">
      <Wrap className="!px-0">
        <h2 data-motion className={`${display} mx-0`}>
          Built for companies <em className="italic">expanding into India</em>
        </h2>
        <p data-motion className="mt-6 mb-0 text-lg leading-snug">Who this is for</p>
        <div className="mt-6 border-t border-[#111111]">
          {audiences.map((card, index) => (
            <article data-motion key={card.title} className="grid items-center gap-6 border-b border-[#111111] py-10 md:grid-cols-12 md:gap-12 md:py-12">
              <div className={`relative aspect-[16/10] overflow-hidden rounded-[28px] md:col-span-7 ${index % 2 ? "md:order-2" : ""}`}>
                <Image src={card.image} alt={card.alt} fill sizes="(max-width: 768px) 100vw, 680px" className="object-cover" />
              </div>
              <div className="md:col-span-5">
                <h3 className="m-0 text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.02] font-normal tracking-[-0.035em]">{card.title}</h3>
                <p className="mt-4 mb-0 max-w-[36ch] text-lg leading-relaxed text-[#111111]">{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export function Roadmap() {
  return (
    <section id="how" className="scroll-mt-28">
      <ScrollReveal className="mx-auto w-full max-w-[840px] px-5 pt-24 pb-4 text-center sm:px-8 sm:pt-32">
        <h2 data-motion className="m-0 pb-1 text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.12] font-normal tracking-[-0.04em] text-balance">
          Your India entry, <em className="italic">step by step</em>
        </h2>
        <p data-motion className="mx-auto mt-6 mb-0 max-w-[40rem] text-lg leading-relaxed text-[#111111]">
          A clear path from your first call to a fully operational, compliant Indian entity. Most of it happens online, so you usually don&apos;t need to travel to India.
        </p>
      </ScrollReveal>
      <RoadmapWheel />
      <RoadmapClose />
    </section>
  );
}

export function Structures() {
  return (
    <section id="structures" className="scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32">
      <div data-motion className="mx-auto w-full max-w-[46rem] text-center">
        <h2 className="m-0 text-[clamp(2.1rem,4.2vw,3.35rem)] leading-[1.02] font-normal tracking-[-0.035em] text-balance">
          The right entity <em className="italic">for your India plans</em>
        </h2>
        <p className="mx-auto mt-6 mb-0 max-w-[40rem] text-lg leading-relaxed text-[#111111]">
          Foreign companies have several ways to operate in India. Each comes with different rules on ownership, activities and approvals. We help you pick the one that fits.
        </p>
      </div>
      <EntityStack />
      <p data-motion className="mx-auto mt-10 mb-0 max-w-[40rem] text-center text-sm leading-relaxed text-[#111111]">
        Sector rules and approval requirements vary. We confirm what applies to your business before you commit.
      </p>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32">
      <Wrap className="!px-0">
        <h2 data-motion className={display}>
          An advisor you can <em className="italic">actually reach</em>
        </h2>
        <div className="mt-14 border-t border-[#111111]">
          {reasons.map((reason) => (
            <article data-motion key={reason.title} className="grid gap-3 border-b border-[#111111] py-8 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-12">
              <h3 className="m-0 text-[1.65rem] leading-tight font-normal tracking-[-0.03em]">{reason.title}</h3>
              <p className="m-0 max-w-[58ch] text-base leading-relaxed text-[#111111]">{reason.body}</p>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-motion>
          <h2 className="m-0 max-w-[12ch] text-[clamp(2.6rem,4.4vw,4.4rem)] leading-[0.92] font-normal tracking-[-0.04em] text-balance">
            Ready to set up in India? <em className="italic">Let&apos;s map out your entry.</em>
          </h2>
          <p className="mt-6 mb-0 max-w-[36rem] text-lg leading-relaxed text-[#111111]">
            Book a free, no-obligation consultation with a senior advisor. We&apos;ll recommend the right structure and give you a clear plan. Consultations are scheduled in US time zones.
          </p>
          <p className="mt-4 mb-0 text-base">
            <a href="mailto:[EMAIL]" className="underline underline-offset-2">
              Or email us
            </a>
          </p>
        </div>
        <div data-motion className="v2-hero-panel p-6 sm:p-8 lg:p-9">
          <Form id="consult-end" fieldPrefix="end" elevated />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#111111] px-5 pt-16 pb-28 text-sm leading-relaxed sm:px-8 sm:pb-12">
      <ScrollReveal className="mx-auto grid w-full max-w-[1180px] gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div data-motion>
          <a href="#top" aria-label="Easync Compliances home" className="inline-flex no-underline">
            <Image
              src="/logo/easync-compliances-black.png"
              alt="Easync Compliances"
              width={2000}
              height={2000}
              className="h-14 w-auto"
            />
          </a>
          <p className="mt-4 mb-0 max-w-[28ch] text-base leading-relaxed text-[#111111]">{footer.blurb}</p>
        </div>
        {footer.columns.map((column) => (
          <div data-motion key={column.title}>
            <h3 className="mt-0 mb-4 text-base font-medium tracking-[-0.02em]">{column.title}</h3>
            {column.links.map((link) => (
              <a key={link.label} href={link.href} className="mb-2.5 block text-[#111111] no-underline hover:text-[#111111]">
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </ScrollReveal>
      <div className="mx-auto mt-10 w-full max-w-[1180px] border-t border-[#111111] pt-6 text-[0.8125rem] leading-relaxed text-[#111111]">
        © 2026 Easync Compliances. Information on this page is general in nature and is not legal or tax advice. Regulatory requirements, approvals and timelines depend on the facts of each case and the decisions of the relevant authorities; no outcome is guaranteed.
      </div>
    </footer>
  );
}
