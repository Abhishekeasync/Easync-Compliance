"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/v2-gsap";
import { getServicePathById } from "@/lib/content";
import { useLenisInstance } from "@/components/v2/LenisRoot";
import { PillLink } from "@/components/v2/Pill";
import { servicesStagesData, ServiceCardItem, ServiceStage } from "./servicesStagesData";

const MOBILE_NAV_OFFSET = 96;

type CardTheme = {
  surface: string;
  iconBg: string;
  badge: string;
  border: string;
  accent: string;
};

const themes: Record<"terracotta" | "sand" | "sage" | "slate" | "warm-stone", CardTheme> = {
  terracotta: {
    surface: "bg-white",
    iconBg: "bg-[#fbeee9]/80",
    badge: "border-[#d5360c]/20 bg-[#fbeee9]/70 text-[#9c2505]",
    border: "border-[#111111]/10",
    accent: "bg-[#d5360c]",
  },
  sand: {
    surface: "bg-white",
    iconBg: "bg-[#f9f4ea]/85",
    badge: "border-[#8a6828]/20 bg-[#f9f4ea]/80 text-[#684c16]",
    border: "border-[#111111]/10",
    accent: "bg-[#8a6828]",
  },
  sage: {
    surface: "bg-white",
    iconBg: "bg-[#edf3ee]/85",
    badge: "border-[#3d5a44]/20 bg-[#edf3ee]/80 text-[#294230]",
    border: "border-[#111111]/10",
    accent: "bg-[#3d5a44]",
  },
  slate: {
    surface: "bg-white",
    iconBg: "bg-[#edf2f6]/85",
    badge: "border-[#2c475d]/20 bg-[#edf2f6]/80 text-[#1b3447]",
    border: "border-[#111111]/10",
    accent: "bg-[#2c475d]",
  },
  "warm-stone": {
    surface: "bg-white",
    iconBg: "bg-[#f3f0ea]/85",
    badge: "border-[#524d45]/20 bg-[#f3f0ea]/80 text-[#3d3830]",
    border: "border-[#111111]/10",
    accent: "bg-[#524d45]",
  },
};

const colorBgMap: Record<string, CardTheme> = {
  ...themes,
  sky: themes.slate,
  steel: themes["warm-stone"],
  coral: themes.terracotta,
  apricot: themes.terracotta,
  main: themes.sand,
  "lime-light": themes.sand,
};

function ServiceCardComponent({ card }: { card: ServiceCardItem }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const theme = colorBgMap[card.color] || themes.slate;

  const toggleFlip = () => setIsFlipped((prev) => !prev);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isFlipped}
      onClick={toggleFlip}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      }}
      className="features_card group relative flex h-full cursor-pointer [perspective:1000px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d5360c]/50 focus-visible:ring-offset-2"
    >
      <div
        className={`grid h-full w-full flex-1 transition-transform duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front Face */}
        <div
          className={`col-start-1 row-start-1 flex h-full min-h-[13.5rem] flex-col justify-between overflow-hidden rounded-[22px] border p-4 text-[#111111] shadow-[0_1px_3px_rgba(17,17,17,0.04),0_8px_24px_rgba(17,17,17,0.03)] transition-shadow duration-300 ease-out [backface-visibility:hidden] group-hover:shadow-[0_14px_34px_rgba(17,17,17,0.08)] sm:min-h-[340px] sm:p-6 ${theme.surface} ${theme.border}`}
        >
          <div className="flex flex-col gap-2 sm:gap-3.5">
            <div className="flex items-center justify-between gap-2">
              {card.note ? (
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 font-[family-name:var(--font-v2),sans-serif] text-[0.625rem] font-semibold tracking-wider uppercase sm:px-2.5 sm:text-[0.68rem] ${theme.badge}`}
                >
                  {card.note}
                </span>
              ) : (
                <span />
              )}
            </div>

            <h3 className="m-0 pt-0.5 text-[1.05rem] font-semibold leading-[1.2] tracking-[-0.025em] font-[family-name:var(--font-v2),sans-serif] text-[#111111] sm:pt-1 sm:text-[clamp(1.28rem,1.75vw,1.55rem)]">
              {card.title}
            </h3>

            <div className="features_card-desc m-0 font-[family-name:var(--font-v2),sans-serif] text-[0.8125rem] font-normal leading-relaxed tracking-[-0.005em] text-[#111111]/70 sm:text-[1.02rem]">
              {card.desc}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center border-t border-[#111111]/8 pt-3 font-[family-name:var(--font-v2),sans-serif] text-[0.6875rem] font-medium sm:mt-4 sm:pt-3.5 sm:text-[0.75rem]">
            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#111111] px-3 py-1 font-semibold tracking-[-0.01em] text-white transition-colors duration-200 group-hover:bg-[#d5360c] sm:px-4 sm:py-1.5">
              Flip for details
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </div>
        </div>

        {/* Back Face */}
        <div
          className={`col-start-1 row-start-1 flex h-full min-h-[13.5rem] flex-col justify-between overflow-hidden rounded-[22px] border p-4 font-[family-name:var(--font-v2),sans-serif] text-[#111111] shadow-[0_14px_34px_rgba(17,17,17,0.08)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:min-h-[340px] sm:p-6 ${theme.surface} ${theme.border}`}
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="m-0 min-w-0 text-[0.95rem] font-semibold leading-snug tracking-[-0.02em] text-[#111111] sm:text-[1.12rem]">
              {card.title}
            </h3>
            <span
              className={`shrink-0 inline-flex items-center rounded-full border px-2 py-0.5 text-[0.6rem] font-semibold tracking-wider uppercase sm:px-2.5 sm:text-[0.65rem] ${theme.badge}`}
            >
              Included
            </span>
          </div>

          <ul className="m-0 flex list-none flex-col gap-2 py-2.5 p-0 text-[0.78rem] font-medium leading-snug text-[#111111]/80 sm:my-auto sm:gap-2.5 sm:py-3 sm:text-[0.86rem]">
            {card.items.map((item) => (
              <li key={item} className="flex items-start gap-2 sm:gap-2.5">
                <span className={`mt-[0.45em] size-1.5 shrink-0 rounded-full ${theme.accent}`} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-center border-t border-[#111111]/8 pt-3 text-[0.6875rem] font-medium sm:pt-3.5 sm:text-[0.75rem]">
            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#d5360c] px-3 py-1 font-semibold tracking-[-0.01em] text-white sm:px-4 sm:py-1.5">
              Flip back
              <span aria-hidden="true">↺</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const refreshTimerRef = useRef<number | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const pinRafRef = useRef<number | null>(null);
  const lenis = useLenisInstance();

  const [openStages, setOpenStages] = useState<Record<string, boolean>>({
    p1: true,
    p2: false,
    p3: false,
    p4: false,
    p5: false,
  });

  const [motionReady, setMotionReady] = useState(false);
  useEffect(() => {
    setMotionReady(true);
  }, []);

  useGSAP(
    () => {
      if (!motionReady) return;

      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const grids = gsap.utils.toArray<HTMLElement>(".features_grid", root);
        const allCards = gsap.utils.toArray<HTMLElement>(".features_card", root);

        grids.forEach((grid) => {
          const cards = gsap.utils.toArray<HTMLElement>(".features_card", grid);

          cards.forEach((card, index) => {
            gsap.set(card, { y: 20, opacity: 0 });

            ScrollTrigger.create({
              trigger: card,
              start: "top 92%",
              once: true,
              onEnter: () => {
                gsap.to(card, {
                  y: 0,
                  opacity: 1,
                  duration: 0.6,
                  ease: "power3.out",
                  delay: (index % 3) * 0.06,
                  clearProps: "transform,opacity",
                });
              },
            });
          });
        });

        return () => {
          gsap.killTweensOf(allCards);
          gsap.set(allCards, { clearProps: "transform,opacity" });
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [motionReady] },
  );

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current) {
        window.clearTimeout(refreshTimerRef.current);
      }
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
      if (pinRafRef.current) {
        window.cancelAnimationFrame(pinRafRef.current);
      }
    };
  }, []);

  const pinStageTitle = (stageEl: HTMLElement) => {
    const target = stageEl.querySelector<HTMLElement>(".features_aside") ?? stageEl;
    if (pinRafRef.current) {
      window.cancelAnimationFrame(pinRafRef.current);
    }

    let frames = 0;
    const maxFrames = 42; // covers the ~600ms accordion height transition

    const tick = () => {
      const drift = target.getBoundingClientRect().top - MOBILE_NAV_OFFSET;
      if (Math.abs(drift) > 0.5) {
        const nextY = window.scrollY + drift;
        if (lenis) {
          lenis.scrollTo(nextY, { immediate: true });
        } else {
          window.scrollTo(0, nextY);
        }
      }
      frames += 1;
      if (frames < maxFrames) {
        pinRafRef.current = window.requestAnimationFrame(tick);
      } else {
        pinRafRef.current = null;
      }
    };

    pinRafRef.current = window.requestAnimationFrame(tick);
  };

  const toggleStage = (id: string) => {
    if (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches) {
      return;
    }

    const willOpen = !openStages[id];
    const stageEl = stageRefs.current[id];

    setOpenStages((prev) => {
      const next: Record<string, boolean> = {};
      Object.keys(prev).forEach((key) => {
        next[key] = key === id ? willOpen : false;
      });
      return next;
    });

    if (
      willOpen &&
      stageEl &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const cards = stageEl.querySelectorAll<HTMLElement>(".features_card");
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: "power3.out",
            stagger: 0.05,
            overwrite: true,
            clearProps: "transform,opacity",
          },
        );
      }
    }

    if (willOpen && stageEl) {
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
      // After React commits the open/close, keep the stage title pinned under the
      // fixed nav while heights animate — otherwise collapsing a taller stage
      // above drops the viewport onto the last card.
      scrollTimerRef.current = window.setTimeout(() => {
        pinStageTitle(stageEl);
      }, 16);
    }

    if (refreshTimerRef.current) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 650);
  };

  return (
    <section ref={sectionRef} id="services" className="scroll-mt-28 px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-20">
      <div className="mx-auto w-full max-w-[1180px]">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-5 border-b border-[#111111]/10 pb-10 sm:mb-20 sm:pb-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="m-0 max-w-[18ch] text-[clamp(2.25rem,3.6vw,3.35rem)] font-normal leading-[1.05] tracking-[-0.03em] text-[#111111] text-balance font-[family-name:var(--font-fraunces),Georgia,serif]">
              Everything your Indian entity needs, <em className="italic text-[#d5360c]">under one roof</em>
            </h2>
            <p className="m-0 max-w-[32rem] text-[1.05rem] leading-[1.55] tracking-[-0.01em] text-[#111111]/68 text-pretty sm:text-[1.2rem] lg:pb-1 font-[family-name:var(--font-v2),sans-serif]">
              <span className="font-bold text-[#b82d08]">Setup is only the start.</span>{" "}
              Once you&apos;re operating, we handle governance, tax, accounting, transactions, and legal work,
              <br />
              so you never have to find a new advisor.
            </p>
          </div>
        </div>

        {/* Stages / Services Rows */}
        <div className="flex flex-col gap-10 lg:gap-20">
          {servicesStagesData.map((stage: ServiceStage, idx: number) => {
            const isOpen = !!openStages[stage.id];
            const serviceHref = getServicePathById(stage.id);

            return (
              <div
                key={stage.id}
                ref={(el) => {
                  stageRefs.current[stage.id] = el;
                }}
                className={`features_item flex flex-col gap-0 border-b border-[#111111]/12 pb-10 [overflow-anchor:none] lg:flex-row lg:gap-8 xl:gap-12 lg:border-b-0 lg:pb-0 ${
                  idx > 0 ? "lg:border-t lg:border-[#111111]/10 lg:pt-16" : ""
                } ${isOpen ? "is-open" : ""}`}
              >
                {/* Left Aside (Sticky on desktop, accordion toggle on mobile/tablet) */}
                <div
                  onClick={() => toggleStage(stage.id)}
                  className="features_aside relative flex w-full shrink-0 cursor-pointer flex-col items-start gap-3.5 pt-2 pr-12 lg:sticky lg:top-28 lg:w-[min(100%,17.5rem)] lg:cursor-default lg:self-start lg:pt-0 lg:pr-0"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#111111] text-[0.72rem] font-semibold text-white tabular-nums">
                      {stage.num}
                    </span>
                    <span className="features_phase rounded-full border border-[#111111]/20 bg-[#111111]/[0.03] px-3 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider text-[#111111]/80 font-[family-name:var(--font-v2),sans-serif]">
                      {stage.phase}
                    </span>
                  </div>

                  <h3 className="m-0 text-[clamp(1.75rem,2.3vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#111111] font-[family-name:var(--font-fraunces),Georgia,serif]">
                    {stage.title}
                  </h3>

                  <p className="m-0 max-w-[30ch] text-lg leading-relaxed font-normal text-[#111111]/70 font-[family-name:var(--font-v2),sans-serif]">
                    {stage.description}
                  </p>

                  {serviceHref ? (
                    <div
                      className="mt-1"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <PillLink href={serviceHref} className="mt-1" aria-label={`Learn more about ${stage.title}`}>
                        Learn more
                      </PillLink>
                    </div>
                  ) : null}

                  {/* Toggle button for mobile/tablet */}
                  <button
                    type="button"
                    className="features_toggle absolute right-0 top-3 flex size-9 items-center justify-center rounded-full border border-[#111111]/10 bg-white lg:hidden"
                    aria-expanded={isOpen}
                    aria-label={stage.title}
                  >
                    <span
                      className={`block h-[1.5px] w-4 bg-[#111111] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    />
                    <span
                      className={`absolute block h-[1.5px] w-4 bg-[#111111] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                        isOpen ? "rotate-[135deg]" : "rotate-90"
                      }`}
                    />
                  </button>
                </div>

                {/* Cards Grid */}
                <div
                  className={`features_body grid flex-1 transition-[grid-template-rows] duration-600 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] lg:grid-rows-[1fr]"
                  }`}
                >
                  <div className="features_body-inner min-h-0 overflow-hidden">
                    <div
                      className="features_grid grid grid-cols-1 gap-5 pt-5 sm:grid-cols-2 lg:pt-0"
                      data-count={stage.cards.length}
                    >
                      {stage.cards.map((card) => (
                        <ServiceCardComponent key={card.id} card={card} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
