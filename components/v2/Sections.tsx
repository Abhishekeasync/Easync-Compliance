import Image from "next/image";
import { Building2, Clock, Eye, FileText, TrendingUp, UserRound, type LucideIcon } from "lucide-react";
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
  "m-0 max-w-[14ch] text-[clamp(2.25rem,3.6vw,3.35rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance";

function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Hero() {
  return (
    <section className="v2-hero relative isolate overflow-hidden px-5 sm:px-8">
      <ScrollReveal
        immediate
        className="v2-hero-inner relative z-[1] mx-auto w-full max-w-[1180px] grid items-start gap-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(440px,520px)] lg:items-stretch lg:gap-[clamp(2rem,3.25vw,3rem)]"
      >
        <div className="v2-hero-copy flex min-h-0 flex-col lg:justify-center lg:gap-8">
          <div className="flex flex-col">
            <p data-motion className="m-0 font-[family-name:var(--font-v2)] text-[0.8125rem] font-semibold leading-snug text-[#b82e0a] sm:text-[0.875rem]">
              India entry for US companies, startups and founders
            </p>
            <h1 data-motion className="v2-hero-title m-0 pb-0 font-normal text-balance">
              Set up your business in India, <em className="italic text-[#d5360c]">without the guesswork.</em>
            </h1>
            <p data-motion className="mt-4 mb-0 text-lg leading-relaxed sm:mt-5">
              From choosing the right structure to incorporation, registrations, RBI reporting and yearly compliance, one Chartered Accountant-led team handles your Indian entity end to end.
            </p>
            <div data-motion className="v2-hero-actions mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              <PillLink href="#consult">Talk to an advisor</PillLink>
              <QuietLink href="#how">See how it works</QuietLink>
            </div>
          </div>
          <ProofLines />
        </div>
        <div
          data-motion
          id="consult"
          className="v2-hero-panel scroll-mt-[calc(env(safe-area-inset-top,0px)+6.75rem)] self-stretch p-5 sm:p-6 lg:p-7"
        >
          <Form id="consult-form" elevated />
        </div>
      </ScrollReveal>
    </section>
  );
}

export function WhyIndia() {
  return (
    <section id="why-india" className="v2-why-india relative isolate overflow-hidden scroll-mt-28 px-5 pt-[42px] pb-14 sm:px-8 sm:pt-[50px] sm:pb-20">
      <Wrap className="relative z-[1] !px-0">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,400px)] lg:gap-14">
          <div data-motion className="v2-why-copy max-w-[46rem]">
            <h2 className={display}>
              Global capital is moving to India. <em className="italic text-[#d5360c]">US companies are leading it.</em>
            </h2>
            <p className="mt-6 mb-0 text-lg leading-relaxed text-[#111111]">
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
        <div className="v2-why-stats mt-12 grid grid-cols-1 border-t border-[#111111] sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              data-motion
              key={stat.title}
              className="border-b border-[#111111] py-6 sm:max-xl:odd:border-r sm:max-xl:odd:pr-6 sm:max-xl:even:pl-6 xl:border-b-0 xl:px-5 xl:py-6 xl:first:pl-0 xl:last:pr-0 xl:[&:not(:last-child)]:border-r"
            >
              <p className="m-0 text-[clamp(2.2rem,3.2vw,3rem)] leading-none font-normal tracking-[-0.04em] tabular-nums text-[#d5360c]">
                {stat.prefix}
                {stat.value}
                {stat.suffix}
              </p>
              <h3 className="mt-3.5 mb-0 text-base leading-snug font-medium tracking-[-0.02em]">{stat.title}</h3>
              <p className="mt-1.5 mb-0 max-w-[28ch] text-[0.8125rem] leading-relaxed text-[#111111]/85">{stat.body}</p>
            </article>
          ))}
        </div>
        <div data-motion className="v2-why-foot mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 max-w-[38rem] text-[clamp(1.1rem,1.5vw,1.35rem)] leading-snug tracking-[-0.025em]">
            The opportunity is clear. <span className="text-[#d5360c]">The regulations are where most companies get stuck.</span> That&apos;s the part we handle.
          </p>
          <div className="shrink-0">
            <PillLink href="#consult">Talk to an advisor</PillLink>
          </div>
        </div>
        <p className="v2-why-foot mt-4 mb-0 max-w-[70ch] text-sm leading-relaxed text-[#111111]">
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
    <section className="px-5 pt-5 pb-10 sm:px-8 sm:pt-0 sm:-mt-[50px] sm:pb-20">
      <Wrap className="!px-0">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,440px)] lg:gap-14">
          <div data-motion>
            <h2 className={`${display} max-w-[14ch]`}>
              India is a big opportunity. <em className="italic text-[#d5360c]">The paperwork shouldn&apos;t slow you down.</em>
            </h2>
            <p className="mt-4 mb-0 max-w-[28ch] text-base leading-snug sm:mt-6 sm:text-lg">One team for the whole filing</p>
            <p className="mt-3 mb-0 max-w-[46rem] text-base leading-relaxed text-[#111111] sm:mt-4 sm:text-lg">
              Setting up in India means company law, foreign-investment rules, tax registrations and RBI reporting, each with its own forms and deadlines. Most foreign companies end up juggling a lawyer, an accountant and a filing agent. We bring it under one roof.
            </p>
            <div className="mt-6 sm:mt-8">
              <PillLink href="#how">See how it works</PillLink>
            </div>
          </div>
          <div data-motion className="mx-auto flex w-full max-w-[280px] items-center justify-center sm:max-w-[420px] lg:mx-0 lg:justify-end lg:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/illustrations/filing.svg"
              alt=""
              width={250}
              height={228}
              className="h-auto w-full max-w-[240px] select-none sm:max-w-[400px]"
              decoding="async"
            />
          </div>
        </div>
        <div className="mt-10 grid gap-7 border-t border-[#111111] pt-8 sm:mt-16 sm:gap-10 sm:pt-10 md:grid-cols-3">
          {points.map((point) => (
            <div data-motion key={point.title}>
              <h3 className="m-0 text-[1.3rem] leading-tight font-normal tracking-[-0.03em] sm:text-[1.45rem]">{point.title}</h3>
              <p className="mt-2.5 mb-0 text-[0.9375rem] leading-relaxed text-[#111111] sm:mt-3 sm:text-base">{point.body}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export function WhoWeHelp() {
  return (
    <section className="px-5 pt-1 pb-14 sm:px-8 sm:pt-10 sm:pb-20">
      <Wrap className="!px-0">
        <h2 data-motion className={`${display} mx-0`}>
          Built for companies <em className="italic text-[#d5360c]">expanding into India</em>
        </h2>
        <div className="mt-6 border-t border-[#111111]">
          {audiences.map((card, index) => (
            <article data-motion key={card.title} className="grid items-center gap-6 border-b border-[#111111] py-10 md:grid-cols-12 md:gap-12 md:py-12">
              <div className={`relative aspect-[16/10] overflow-hidden rounded-[28px] md:col-span-7 ${index % 2 ? "md:order-2" : ""}`}>
                <Image src={card.image} alt={card.alt} fill sizes="(max-width: 768px) 100vw, 680px" className="object-cover" />
              </div>
              <div className="md:col-span-5">
                <h3 className="m-0 text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.02] font-normal tracking-[-0.035em]">{card.title}</h3>
                <p className="mt-4 mb-0 max-w-[36ch] text-lg leading-relaxed text-[#111111]">{card.body}</p>
                <div className="mt-6">
                  <PillLink href="#consult">Talk to an advisor</PillLink>
                </div>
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
    <section id="how" className="scroll-mt-28 px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-20">
      <div data-motion className="mx-auto w-full max-w-[840px] text-center">
        <h2 className="m-0 pb-1 text-[clamp(2.25rem,3.6vw,3.35rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance">
          Your India entry, <em className="italic text-[#d5360c]">step by step</em>
        </h2>
        <p className="mx-auto mt-6 mb-0 max-w-[40rem] text-lg leading-relaxed text-[#111111]">
          A clear path from your first call to a fully operational, compliant Indian entity. Most of it happens online, so you usually don&apos;t need to travel to India.
        </p>
      </div>
      <div data-motion>
        <RoadmapWheel />
      </div>
      <div data-motion>
        <RoadmapClose />
      </div>
    </section>
  );
}

export function Structures() {
  return (
    <section id="structures" className="scroll-mt-28 px-5 pt-8 pb-10 sm:px-8 sm:pt-10 sm:pb-20">
      <div data-motion className="mx-auto w-full max-w-[46rem] text-center">
        <h2 className="m-0 text-[clamp(2.25rem,3.6vw,3.35rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance">
          The right entity <em className="italic text-[#d5360c]">for your India plans</em>
        </h2>
        <p className="mx-auto mt-6 mb-0 max-w-[40rem] text-lg leading-relaxed text-[#111111]">
          Foreign companies have several ways to operate in India. Each comes with different rules on ownership, activities and approvals. We help you pick the one that fits.
        </p>
      </div>
      <EntityStack />
    </section>
  );
}

const reasonIcons: Record<(typeof reasons)[number]["icon"], LucideIcon> = {
  building: Building2,
  person: UserRound,
  doc: FileText,
  clock: Clock,
  eye: Eye,
  trend: TrendingUp,
};

const reasonMeta = [
  { tone: "ink", place: "v2-reach-card--lead" },
  { tone: "paper", place: "v2-reach-card--a" },
  { tone: "wash", place: "v2-reach-card--b" },
  { tone: "paper", place: "v2-reach-card--c" },
  { tone: "wash", place: "v2-reach-card--d" },
  { tone: "paper", place: "v2-reach-card--e" },
] as const;

export function WhyUs() {
  return (
    <section className="v2-reach px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-20">
      <Wrap className="!px-0">
        <h2 data-motion className={`v2-reach-title ${display}`}>
          An advisor you can <em className="italic text-[#d5360c]">actually reach</em>
        </h2>
        <div className="v2-reach-grid mt-12">
          {reasons.map((reason, index) => {
            const Icon = reasonIcons[reason.icon];
            const meta = reasonMeta[index];
            const lead = index === 0;
            return (
              <article
                data-motion
                key={reason.title}
                className={`v2-reach-card v2-reach-card--${meta.tone} ${meta.place}`}
              >
                <div className="v2-reach-head">
                  <span className="v2-reach-mark" aria-hidden="true">
                    <Icon size={lead ? 18 : 14} strokeWidth={1.75} />
                  </span>
                  <h3 className="v2-reach-name">{reason.title}</h3>
                </div>
                <p className="v2-reach-body">{reason.body}</p>
                {lead ? (
                  <div className="v2-reach-action">
                    <PillLink href="#consult" tone="white">
                      Talk to an advisor
                    </PillLink>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </Wrap>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="px-5 pt-8 pb-0 sm:px-8 sm:pt-10 sm:pb-20">
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-12 lg:grid-cols-[minmax(0,1.06fr)_minmax(440px,520px)] lg:gap-[clamp(2rem,3.25vw,3rem)]">
        <div data-motion>
          <h2 className="m-0 max-w-[12ch] text-[clamp(2.25rem,3.6vw,3.35rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance">
            Ready to set up in India? <em className="italic text-[#d5360c]">Let&apos;s map out your entry.</em>
          </h2>
          <p className="mt-6 mb-0 max-w-[36rem] text-lg leading-relaxed text-[#111111]">
            Book a free, no-obligation consultation with a senior advisor. We&apos;ll recommend the right structure and give you a clear plan. Consultations are scheduled in US time zones.
          </p>
          <div className="mt-6">
            <PillLink href="mailto:Contact@easynccompliances.com">Email us</PillLink>
          </div>
        </div>
        <div data-motion className="v2-hero-panel p-5 sm:p-6 lg:p-7">
          <Form id="consult-end" fieldPrefix="end" elevated />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#111111] px-5 pt-5 pb-[calc(8.25rem+env(safe-area-inset-bottom,0px))] text-sm leading-relaxed sm:px-8 sm:pt-16 sm:pb-12">
      <ScrollReveal className="mx-auto grid w-full max-w-[1180px] gap-7 sm:gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div data-motion>
          <a href="#top" aria-label="Easync Compliances home" className="inline-flex no-underline">
            <Image
              src="/logo/easync-compliances-black.png"
              alt="Easync Compliances"
              width={112}
              height={112}
              sizes="(max-width: 640px) 44px, 56px"
              className="h-11 w-auto sm:h-14"
            />
          </a>
          <p className="mt-3 mb-0 max-w-[28ch] text-[0.9375rem] leading-relaxed text-[#111111] sm:mt-4 sm:text-base">{footer.blurb}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3 sm:gap-8 lg:contents">
          {footer.columns.map((column) => (
            <div data-motion key={column.title}>
              <h3 className="mt-0 mb-2.5 text-[0.9375rem] font-medium tracking-[-0.02em] sm:mb-4 sm:text-base">{column.title}</h3>
              {column.links.map((link) => (
                <a key={link.label} href={link.href} className="mb-2 block text-[0.875rem] leading-snug text-[#111111] no-underline hover:text-[#111111] sm:mb-2.5 sm:text-sm sm:leading-relaxed">
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </ScrollReveal>
      <div className="mx-auto mt-8 w-full max-w-[1180px] border-t border-[#111111] pt-4 text-[0.75rem] leading-relaxed text-[#111111] sm:mt-10 sm:pt-6 sm:text-[0.8125rem]">
        © 2026 Easync Compliances Private Limited | CIN: U74990MH2020PTC334456
        <br />
        Information on this page is general in nature and is not legal or tax advice. Regulatory requirements, approvals and timelines depend on the facts of each case and the decisions of the relevant authorities; no outcome is guaranteed.
      </div>
    </footer>
  );
}
