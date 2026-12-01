"use client";

import React, { useEffect, useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/v2-gsap";
import { mountFeatureIcon } from "./featureIconMotion";
import { getServicePathById } from "@/lib/content";
import { PillLink } from "@/components/v2/Pill";
import { servicesStagesData, getIconSvg, ServiceCardItem, ServiceStage } from "./servicesStagesData";

gsap.registerPlugin(SplitText);

type CardTheme = { bg: string; badge: string; border: string };

const themes: Record<"terracotta" | "sand" | "sage" | "slate" | "warm-stone", CardTheme> = {
  terracotta: {
    bg: "bg-[#fbeee9]",
    badge: "border-[#d5360c]/25 bg-white/70 text-[#9c2505]",
    border: "border-[#d5360c]/15 hover:border-[#d5360c]/35",
  },
  sand: {
    bg: "bg-[#f9f4ea]",
    badge: "border-[#8a6828]/25 bg-white/70 text-[#684c16]",
    border: "border-[#8a6828]/15 hover:border-[#8a6828]/35",
  },
  sage: {
    bg: "bg-[#edf3ee]",
    badge: "border-[#3d5a44]/25 bg-white/70 text-[#294230]",
    border: "border-[#3d5a44]/15 hover:border-[#3d5a44]/35",
  },
  slate: {
    bg: "bg-[#edf2f6]",
    badge: "border-[#2c475d]/25 bg-white/70 text-[#1b3447]",
    border: "border-[#2c475d]/15 hover:border-[#2c475d]/35",
  },
  "warm-stone": {
    bg: "bg-[#f3f0ea]",
    badge: "border-[#524d45]/25 bg-white/70 text-[#3d3830]",
    border: "border-[#524d45]/15 hover:border-[#524d45]/35",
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

const FeatureIconSvg = React.memo(function FeatureIconSvg({
  iconSvg,
}: {
  iconSvg: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const svg = hostRef.current?.querySelector("svg");
    if (!(svg instanceof SVGSVGElement)) return;
    return mountFeatureIcon(svg);
  }, [iconSvg]);

  return (
    <div
      ref={hostRef}
      className="features_icon pointer-events-none mt-4 flex min-h-[104px] items-end justify-center self-center overflow-hidden text-[#111111] opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.04] [&>svg]:block [&>svg]:h-auto [&>svg]:max-h-[104px] [&>svg]:w-auto [&>svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: iconSvg }}
    />
  );
});

function ServiceCardComponent({ card }: { card: ServiceCardItem }) {
  const [showItems, setShowItems] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const theme = colorBgMap[card.color] || themes.slate;
  const iconSvg = getIconSvg(card.iconId);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (showItems && listRef.current) {
      const rows = listRef.current.querySelectorAll("li");
      gsap.fromTo(
        rows,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, ease: "power3.out", stagger: 0.045, overwrite: true },
      );
    } else if (!showItems && descRef.current) {
      gsap.fromTo(
        descRef.current,
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", overwrite: true },
      );
    }
  }, [showItems]);

  return (
    <article
      className={`features_card group relative flex min-h-[350px] flex-col justify-between overflow-hidden rounded-[24px] border [backface-visibility:hidden] ${theme.border} p-6 text-[#111111] shadow-[0_2px_16px_rgba(17,17,17,0.03)] transition-shadow duration-500 ease-out hover:shadow-[0_14px_38px_rgba(17,17,17,0.09)] ${theme.bg}`}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          {card.note && (
            <span
              className={`inline-block rounded-full border px-3 py-1 font-[family-name:var(--font-v2),sans-serif] text-[0.72rem] font-semibold tracking-wide uppercase ${theme.badge}`}
            >
              {card.note}
            </span>
          )}
          <button
            type="button"
            aria-expanded={showItems}
            onClick={(e) => {
              e.stopPropagation();
              setShowItems((prev) => !prev);
            }}
            className={`flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${
              showItems
                ? "border-[#d5360c] bg-[#d5360c] text-white hover:border-[#b82d09] hover:bg-[#b82d09]"
                : "border-[#d5360c]/30 bg-[#d5360c]/10 text-[#d5360c] hover:border-[#d5360c] hover:bg-[#d5360c] hover:text-white"
            }`}
          >
            <span>{showItems ? "Summary" : "Details"}</span>
            <svg
              className={`size-3 transition-transform duration-300 ${showItems ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        <h3 className="m-0 mt-2 text-[clamp(1.35rem,1.9vw,1.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] font-[family-name:var(--font-v2),sans-serif] text-[#111111]">
          {card.title}
        </h3>

        <div className="relative mt-2 min-h-[4.75rem]">
          {showItems ? (
            <ul
              ref={listRef}
              className="m-0 flex list-none flex-col gap-1.5 p-0 pt-1 text-xs font-medium leading-snug text-[#111111]/85"
            >
              {card.items.map((item) => (
                <li key={item} className="flex items-start gap-1.5">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#111111]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div
              ref={descRef}
              className="features_card-desc m-0 font-[family-name:var(--font-v2),sans-serif] text-[0.92rem] font-medium leading-relaxed tracking-[-0.01em] text-[#111111]/80"
            >
              {card.desc}
            </div>
          )}
        </div>
      </div>

      <FeatureIconSvg iconSvg={iconSvg} />
    </article>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const refreshTimerRef = useRef<number | null>(null);

  const [openStages, setOpenStages] = useState<Record<string, boolean>>({
    p1: true,
    p2: false,
    p3: false,
    p4: false,
    p5: false,
  });

  // GSAP / SplitText mutate the DOM; defer until after hydration to avoid mismatches.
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
        const splits: SplitText[] = [];

        gsap.set(allCards, { transformOrigin: "top center" });

        grids.forEach((grid) => {
          gsap.set(grid, { perspective: 900 });
          const cards = gsap.utils.toArray<HTMLElement>(".features_card", grid);

          cards.forEach((card, index) => {
            const desc = card.querySelector<HTMLElement>(".features_card-desc");
            let descWords: Element[] = [];
            if (desc) {
              const split = new SplitText(desc, { type: "lines, words", mask: "lines" });
              splits.push(split);
              descWords = split.words;
              gsap.set(descWords, { yPercent: 110 });
            }

            gsap.set(card, { rotationX: -65, z: -500, opacity: 0 });

            ScrollTrigger.create({
              trigger: card,
              start: "top 95%",
              once: true,
              onEnter: () => {
                const colDelay = (index % 3) * 0.05;
                gsap.to(card, {
                  rotationX: 0,
                  z: 0,
                  opacity: 1,
                  duration: 0.9,
                  ease: "power3.out",
                  delay: colDelay,
                  clearProps: "transform,opacity",
                });

                if (descWords.length) {
                  gsap.to(descWords, {
                    yPercent: 0,
                    duration: 0.75,
                    ease: "power4.out",
                    stagger: 0.025,
                    delay: colDelay + 0.16,
                    clearProps: "transform",
                  });
                }
              },
            });
          });
        });

        return () => {
          gsap.killTweensOf(allCards);
          gsap.set(allCards, { clearProps: "transform,opacity" });
          splits.forEach((s) => {
            if (s.elements.some((el) => el.isConnected)) {
              s.revert();
            }
          });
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
    };
  }, []);

  const toggleStage = (id: string) => {
    if (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches) {
      return;
    }

    const willOpen = !openStages[id];

    setOpenStages((prev) => {
      const next: Record<string, boolean> = {};
      Object.keys(prev).forEach((key) => {
        next[key] = key === id ? willOpen : false;
      });
      return next;
    });

    if (
      willOpen &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const stageEl = stageRefs.current[id];
      if (stageEl) {
        const cards = stageEl.querySelectorAll<HTMLElement>(".features_card");
        if (cards.length) {
          gsap.set(stageEl.querySelectorAll(".features_grid"), { perspective: 900 });
          gsap.fromTo(
            cards,
            { transformOrigin: "top center", rotationX: -65, z: -500, opacity: 0 },
            {
              rotationX: 0,
              z: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.05,
              overwrite: true,
              clearProps: "transform,opacity",
            },
          );
        }
      }
    }

    if (refreshTimerRef.current) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 650);
  };

  return (
    <section ref={sectionRef} id="services" className="scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto w-full max-w-[1360px]">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-4 sm:mb-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="m-0 max-w-[18ch] text-[clamp(2.6rem,5.2vw,4.6rem)] font-normal leading-[0.94] tracking-[-0.035em] text-[#111111] text-balance font-[family-name:var(--font-fraunces),Georgia,serif]">
              Everything your Indian entity needs, <em className="italic">under one roof</em>
            </h2>
            <p className="m-0 max-w-[34rem] text-base leading-relaxed text-[#111111]/80 sm:text-lg font-[family-name:var(--font-v2),sans-serif]">
              Setup is only the start. Once you&apos;re operating, we handle governance, tax, accounting, transactions and legal work, so you never have to find a new advisor.
            </p>
          </div>
        </div>

        {/* Stages / Services Rows */}
        <div className="flex flex-col gap-10 lg:gap-16">
          {servicesStagesData.map((stage: ServiceStage) => {
            const isOpen = !!openStages[stage.id];
            const serviceHref = getServicePathById(stage.id);

            return (
              <div
                key={stage.id}
                ref={(el) => {
                  stageRefs.current[stage.id] = el;
                }}
                className={`features_item flex flex-col gap-0 border-b border-[#111111]/20 pb-10 lg:flex-row lg:gap-10 lg:border-b-0 lg:pb-0 ${
                  isOpen ? "is-open" : ""
                }`}
              >
                {/* Left Aside (Sticky on desktop, clickable accordion toggle on mobile/tablet) */}
                <div
                  onClick={() => toggleStage(stage.id)}
                  className="features_aside relative flex w-full shrink-0 cursor-pointer flex-col items-start gap-4 pt-2 pr-12 lg:sticky lg:top-28 lg:w-[380px] lg:cursor-default lg:self-start lg:pt-0 lg:pr-0"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#111111] text-xs font-semibold text-white tabular-nums">
                      {stage.num}
                    </span>
                    <span className="features_phase rounded-full border border-[#111111] px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#111111] font-[family-name:var(--font-v2),sans-serif]">
                      {stage.phase}
                    </span>
                  </div>

                  <h3 className="m-0 text-[clamp(1.85rem,2.5vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#111111] font-[family-name:var(--font-fraunces),Georgia,serif]">
                    {stage.title}
                  </h3>

                  <p className="m-0 max-w-[28ch] text-[0.95rem] leading-snug font-medium text-[#111111]/70 font-[family-name:var(--font-v2),sans-serif]">
                    {stage.description}
                  </p>

                  {serviceHref ? (
                    <div
                      className="mt-1"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <PillLink href={serviceHref} className="mt-2">
                        Learn more
                      </PillLink>
                    </div>
                  ) : null}

                  {/* Toggle button for mobile/tablet */}
                  <button
                    type="button"
                    className="features_toggle absolute right-0 top-3 flex size-9 items-center justify-center lg:hidden"
                    aria-expanded={isOpen}
                    aria-label={stage.title}
                  >
                    <span
                      className={`block h-[1.5px] w-5 bg-[#111111] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    />
                    <span
                      className={`absolute block h-[1.5px] w-5 bg-[#111111] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                        isOpen ? "rotate-[135deg]" : "rotate-90"
                      }`}
                    />
                  </button>
                </div>

                {/* Cards Body with Loopsii Grid Style & Animated Expander */}
                <div
                  className={`features_body grid flex-1 transition-[grid-template-rows] duration-600 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] lg:grid-rows-[1fr]"
                  }`}
                >
                  <div className="features_body-inner min-h-0 overflow-hidden">
                    <div className="features_grid grid grid-cols-1 gap-5 pt-5 sm:grid-cols-2 lg:grid-cols-3 lg:pt-0">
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
