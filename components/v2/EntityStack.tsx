"use client";

import { useRef } from "react";
import { PillLink } from "@/components/v2/Pill";
import { entities } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/v2-gsap";

const total = entities.length;
const sans = "font-[family-name:var(--font-v2)]";

function EntityVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="v2-entity-mock">
        <p className={`${sans} m-0 text-[0.8rem] font-medium text-[#111111]/65`}>Entity status</p>
        <MotionGauge />
        <MotionChips
          items={[
            { label: "Ownership", value: "100% parent", color: "#d5360c" },
            { label: "Operations", value: "Full", color: "#9dbad2" },
            { label: "Compliance", value: "ROC + GST", color: "#111111" },
          ]}
        />
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="v2-entity-mock">
        <p className={`${sans} m-0 text-[0.8rem] font-medium text-[#111111]/65`}>Partnership</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {["Agreement", "Board seats", "Capital", "Exit terms"].map((pill) => (
            <span
              key={pill}
              className={`v2-entity-bit ${sans} rounded-full border border-[#111111]/15 bg-white px-3 py-1.5 text-[0.7rem] font-semibold text-[#111111]`}
            >
              {pill}
            </span>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-2">
          <div className="v2-entity-bit rounded-xl bg-white p-4">
            <p className={`${sans} m-0 text-[0.65rem] font-semibold text-[#111111]/65 uppercase`}>You</p>
            <p className={`${sans} mt-2 mb-0 text-2xl font-bold tracking-tight text-[#111111]`}>50%</p>
          </div>
          <div className="v2-entity-bit rounded-xl bg-[#111111] p-4 text-[#f0f0f0]">
            <p className={`${sans} m-0 text-[0.65rem] font-semibold text-[#f0f0f0]/50 uppercase`}>Partner</p>
            <p className={`${sans} mt-2 mb-0 text-2xl font-bold tracking-tight`}>50%</p>
          </div>
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="v2-entity-mock">
        <p className={`${sans} m-0 text-[0.8rem] font-medium text-[#111111]/65`}>LLP filings</p>
        <ul className="m-0 mt-8 flex list-none flex-col gap-0 p-0">
          {["Form FiLLiP", "LLPIN issued", "DPIN for partners", "Annual Form 11"].map((row, i) => (
            <li key={row} className={`v2-entity-bit ${sans} flex items-center justify-between border-t border-[#111111]/10 py-3.5 text-[0.82rem] font-medium text-[#111111] first:border-t-0`}>
              <span>{row}</span>
              <span className="size-2 rounded-full bg-[#111111]" style={{ opacity: 0.15 + i * 0.2 }} />
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (index === 3) {
    return (
      <div className="v2-entity-mock">
        <p className={`${sans} m-0 text-[0.8rem] font-medium text-[#111111]/65`}>RBI approval</p>
        <div className="mt-10 flex flex-col items-center gap-4">
          <span className={`v2-entity-bit ${sans} rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#111111] shadow-sm`}>Foreign parent</span>
          <div className="v2-entity-line flex h-12 w-px bg-[#111111]/25" aria-hidden />
          <span className={`v2-entity-bit ${sans} rounded-lg bg-[#111111] px-4 py-2.5 text-xs font-semibold text-[#f0f0f0]`}>India branch</span>
          <p className={`v2-entity-bit ${sans} m-0 mt-2 max-w-[14rem] text-center text-[0.75rem] leading-snug text-[#111111]/55`}>Permitted activities only; profits repatriated</p>
        </div>
      </div>
    );
  }
  return (
    <div className="v2-entity-mock">
      <p className={`${sans} m-0 text-[0.8rem] font-medium text-[#111111]/65`}>Presence type</p>
      <div className="mt-8 grid gap-2">
        {[
          { label: "Liaison", sub: "Research & networking", on: true },
          { label: "Project", sub: "Single contract delivery", on: false },
        ].map((mode) => (
          <div
            key={mode.label}
            className={`v2-entity-bit rounded-2xl border p-4 ${mode.on ? "border-[#111111] bg-white" : "border-[#111111]/10 bg-white/60"}`}
          >
            <p className={`${sans} m-0 text-sm font-semibold text-[#111111]`}>{mode.label}</p>
            <p className={`${sans} mt-1 mb-0 text-[0.72rem] text-[#111111]/55`}>{mode.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MotionGauge() {
  return (
    <div className="relative mx-auto mt-6 h-40 w-full max-w-[17rem]">
      <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
        <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#e2e2e2" strokeWidth="18" strokeLinecap="round" />
        <path className="v2-gauge-red" d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#d5360c" strokeWidth="18" strokeLinecap="round" strokeDasharray="220 400" />
        <path className="v2-gauge-blue" d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#9dbad2" strokeWidth="18" strokeLinecap="round" strokeDasharray="90 400" strokeDashoffset="-220" />
      </svg>
      <div className="v2-entity-bit absolute inset-x-0 bottom-2 text-center">
        <p className={`${sans} m-0 text-3xl font-bold tracking-tight text-[#111111]`}>Pvt Ltd</p>
        <p className={`${sans} m-0 mt-1 text-[0.68rem] font-medium text-[#111111]/50`}>Most common India entry</p>
      </div>
    </div>
  );
}

function MotionChips({ items }: { items: { label: string; value: string; color: string }[] }) {
  return (
    <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 rounded-xl bg-white p-3">
      {items.map((item) => (
        <div key={item.label} className="v2-entity-bit flex items-center gap-1.5">
          <span className="size-2.5 shrink-0 rounded-sm" style={{ backgroundColor: item.color }} />
          <p className={`${sans} m-0 text-[0.68rem] leading-none text-[#111111]/60`}>
            {item.label} <span className="font-semibold text-[#111111]">{item.value}</span>
          </p>
        </div>
      ))}
    </div>
  );
}

export function EntityStack() {
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const list = listRef.current;
      if (!list) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".v2-entity-card", list);
        const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        const stickTop = (index: number) => (8.75 + index * 0.8) * rootSize;

        cards.forEach((card, index) => {
          const next = cards[index + 1];
          if (!next) return;
          const veil = card.querySelector<HTMLElement>(".v2-entity-veil");

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: next,
              start: () => `top ${Math.round(stickTop(index) + window.innerHeight * 0.42)}px`,
              end: () => `top ${Math.round(stickTop(index))}px`,
              scrub: 0.85,
              onToggle: (self) => {
                card.style.willChange = self.isActive ? "transform" : "auto";
                if (veil) veil.style.willChange = self.isActive ? "opacity" : "auto";
              },
              onUpdate: (self) => {
                const cardWill = self.isActive ? "transform" : "auto";
                if (card.style.willChange !== cardWill) card.style.willChange = cardWill;
                if (!veil) return;
                const veilWill = self.isActive ? "opacity" : "auto";
                if (veil.style.willChange !== veilWill) veil.style.willChange = veilWill;
              },
            },
          });
          timeline.to(card, { scale: 0.992, transformOrigin: "top center" }, 0);
          const active = Boolean(timeline.scrollTrigger?.isActive);
          card.style.willChange = active ? "transform" : "auto";
          if (veil) veil.style.willChange = active ? "opacity" : "auto";
        });

        return () => {
          cards.forEach((card) => {
            card.style.willChange = "auto";
            const veil = card.querySelector<HTMLElement>(".v2-entity-veil");
            if (veil) veil.style.willChange = "auto";
          });
        };
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".v2-entity-mock", list).forEach((mock) => {
          const bits = gsap.utils.toArray<HTMLElement>(".v2-entity-bit", mock);
          const red = mock.querySelector(".v2-gauge-red");
          const blue = mock.querySelector(".v2-gauge-blue");
          const line = mock.querySelector(".v2-entity-line");
          const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: mock,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          });

          if (red) tl.fromTo(red, { strokeDasharray: "0 400" }, { strokeDasharray: "220 400", duration: 1.25, ease: "power2.inOut" }, 0);
          if (blue) tl.fromTo(blue, { strokeDasharray: "0 400" }, { strokeDasharray: "90 400", duration: 0.9, ease: "power2.inOut" }, 0.55);
          if (line) tl.fromTo(line, { scaleY: 0, transformOrigin: "top center" }, { scaleY: 1, duration: 0.65, ease: "power2.inOut" }, 0.2);
          if (bits.length) tl.from(bits, { y: 14, opacity: 0, duration: 0.8, stagger: 0.1 }, red ? 0.4 : 0.05);
        });

        gsap.utils.toArray<HTMLElement>(".v2-entity-tag", list).forEach((tag) => {
          const text = tag.querySelector<HTMLElement>(".v2-entity-tag-text");
          if (!(text instanceof HTMLElement)) return;
          gsap.timeline({
            scrollTrigger: {
              trigger: tag,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }).from(text, {
            xPercent: -120,
            duration: 0.95,
            ease: "power3.out",
          });
        });
      });

      return () => mm.revert();
    },
    { scope: listRef },
  );

  return (
    <div ref={listRef} className="v2-entity-stack mx-auto mt-16 flex w-full max-w-[95.625rem] flex-col">
      {entities.map((entity, index) => (
        <div key={entity.title} className="v2-entity-stick max-lg:mb-6" style={{ "--i": index } as React.CSSProperties}>
        <article className="v2-entity-card relative flex min-h-0 origin-top items-stretch overflow-clip rounded-[clamp(1.25rem,3.8vw,3.75rem)] bg-white shadow-[0_4px_45px_rgba(0,0,0,0.05)] max-lg:flex-col lg:min-h-[36.875rem] lg:gap-[clamp(3rem,7.5vw,7.5rem)]">
          <div className="flex min-h-0 flex-1 flex-col justify-between self-stretch py-12 pl-10 max-lg:gap-7 max-lg:p-5 sm:max-lg:p-7 sm:pl-14 sm:py-14 lg:py-16 lg:pl-[clamp(3rem,5vw,5rem)]">
            <div className="flex flex-col gap-4 lg:gap-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-6">
                <p className="m-0 shrink-0 text-[clamp(1.15rem,1.8vw,1.4rem)] italic leading-none text-[#111111]">
                  {index + 1}
                  <span className="text-[#111111]/65">/{total}</span>
                </p>
                <h3
                  className={`${sans} m-0 text-[clamp(1.65rem,2.55vw,2.15rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111111]`}
                >
                  {entity.title}
                </h3>
              </div>
              <p className={`${sans} m-0 max-w-[32rem] text-[clamp(0.98rem,1.15vw,1.12rem)] font-medium leading-[1.45] text-[#111111]/88`}>
                {entity.body}
              </p>
              <span className={`v2-entity-tag ${sans} mt-1 inline-flex w-fit overflow-hidden rounded-full border border-[#d5360c]/35 px-3 py-1 text-[0.68rem] font-semibold tracking-[0.04em] text-[#d5360c] uppercase`}>
                <span className="v2-entity-tag-text inline-block">{entity.tag}</span>
              </span>
              <ul className="m-0 mt-2 flex list-none flex-col divide-y divide-[#111111]/20 p-0 lg:mt-3">
                {entity.points.map((point) => (
                  <li key={point} className={`${sans} flex items-start gap-2.5 py-[0.85rem] text-[0.92rem] font-medium leading-snug text-[#111111] first:pt-0 last:pb-0`}>
                    <span className="flex h-[1.25lh] shrink-0 items-center" aria-hidden>
                      <span className="size-[0.45em] bg-[#111111]" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-2">
              <PillLink href="#consult">Talk to an advisor</PillLink>
            </div>
          </div>
          <div
            className="flex w-full shrink-0 items-center justify-center self-stretch max-lg:rounded-b-[clamp(1.25rem,3.8vw,3.75rem)] max-lg:px-5 max-lg:py-8 sm:max-lg:px-6 sm:max-lg:py-10 lg:w-[min(49%,30rem)] lg:rounded-r-[clamp(1.75rem,3.8vw,3.75rem)] lg:py-12 lg:pr-6"
            style={{ backgroundColor: entity.accent }}
          >
            <EntityVisual index={index} />
          </div>
        </article>
        </div>
      ))}
    </div>
  );
}