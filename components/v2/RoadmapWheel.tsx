"use client";

import { useState } from "react";
import { PillLink } from "@/components/v2/Pill";
import { steps } from "@/lib/content";

type CardTheme = {
  surface: string;
  badge: string;
  border: string;
  accent: string;
};

const themes: Record<"terracotta" | "sand" | "sage" | "slate" | "warm-stone", CardTheme> = {
  terracotta: {
    surface: "bg-white",
    badge: "border-[#d5360c]/20 bg-[#fbeee9]/70 text-[#9c2505]",
    border: "border-[#111111]/10",
    accent: "bg-[#d5360c]",
  },
  sand: {
    surface: "bg-white",
    badge: "border-[#8a6828]/20 bg-[#f9f4ea]/80 text-[#684c16]",
    border: "border-[#111111]/10",
    accent: "bg-[#8a6828]",
  },
  sage: {
    surface: "bg-white",
    badge: "border-[#3d5a44]/20 bg-[#edf3ee]/80 text-[#294230]",
    border: "border-[#111111]/10",
    accent: "bg-[#3d5a44]",
  },
  slate: {
    surface: "bg-white",
    badge: "border-[#2c475d]/20 bg-[#edf2f6]/80 text-[#1b3447]",
    border: "border-[#111111]/10",
    accent: "bg-[#2c475d]",
  },
  "warm-stone": {
    surface: "bg-white",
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

function StepFlipCard({ step }: { step: (typeof steps)[number] }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const theme = colorBgMap[step.color] || themes.slate;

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
      className="features_card group relative h-full min-h-[280px] w-full flex-1 cursor-pointer [perspective:1000px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d5360c]/50 focus-visible:ring-offset-2 sm:min-h-[320px]"
    >
      <div
        className={`relative h-full min-h-[280px] w-full transition-transform duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] sm:min-h-[320px] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div
          className={`flex h-full min-h-[280px] flex-col overflow-hidden rounded-[22px] border p-4 text-[#111111] shadow-[0_1px_3px_rgba(17,17,17,0.04),0_8px_24px_rgba(17,17,17,0.03)] transition-shadow duration-300 ease-out [backface-visibility:hidden] group-hover:shadow-[0_14px_34px_rgba(17,17,17,0.08)] sm:min-h-[320px] sm:p-5 ${theme.surface} ${theme.border}`}
        >
          <div className="flex min-h-0 flex-1 flex-col gap-2.5">
            <span
              className={`inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-v2),sans-serif] text-[0.65rem] font-semibold tracking-wider uppercase ${theme.badge}`}
            >
              {step.note}
            </span>

            <h3 className="m-0 min-h-[2.6em] font-[family-name:var(--font-v2),sans-serif] text-[clamp(1.05rem,1.2vw,1.28rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-[#111111]">
              {step.title}
            </h3>

            <p className="features_card-desc m-0 flex-1 font-[family-name:var(--font-v2),sans-serif] text-[0.84rem] font-normal leading-relaxed tracking-[-0.005em] text-[#111111]/70">
              {step.body}
            </p>
          </div>

          <div className="mt-auto flex shrink-0 items-center justify-center border-t border-[#111111]/8 pt-3 font-[family-name:var(--font-v2),sans-serif] text-[0.7rem] font-medium">
            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#111111] px-3 py-1.5 font-semibold tracking-[-0.01em] text-white transition-colors duration-200 group-hover:bg-[#d5360c]">
              Flip for details
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </div>
        </div>

        <div
          className={`absolute inset-0 flex h-full w-full flex-col overflow-hidden rounded-[22px] border p-4 font-[family-name:var(--font-v2),sans-serif] text-[#111111] shadow-[0_14px_34px_rgba(17,17,17,0.08)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-5 ${theme.surface} ${theme.border}`}
        >
          <div className="flex min-h-[2.6em] items-start justify-between gap-2">
            <h3 className="m-0 min-w-0 text-[0.98rem] font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
              {step.title}
            </h3>
            <span
              className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[0.6rem] font-semibold tracking-wider uppercase ${theme.badge}`}
            >
              Included
            </span>
          </div>

          <ul className="m-0 flex min-h-0 flex-1 list-none flex-col justify-center gap-2 p-0 py-3 text-[0.78rem] font-medium leading-snug text-[#111111]/80">
            {step.items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className={`mt-[0.45em] size-1.5 shrink-0 rounded-full ${theme.accent}`} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex shrink-0 items-center justify-center border-t border-[#111111]/8 pt-3 text-[0.7rem] font-medium">
            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#d5360c] px-3 py-1.5 font-semibold tracking-[-0.01em] text-white">
              Flip back
              <span aria-hidden="true">↺</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RoadmapWheel() {
  return (
    <div className="v2-steps mx-auto mt-12 w-full max-w-[1180px] sm:mt-16">
      <ol className="m-0 grid list-none grid-cols-1 items-stretch gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3.5">
        {steps.map((step) => (
          <li key={step.n} className="flex min-w-0">
            <StepFlipCard step={step} />
          </li>
        ))}
      </ol>
    </div>
  );
}

export function RoadmapClose() {
  return (
    <div className="mx-auto mt-14 w-full max-w-[36rem] text-center sm:mt-16">
      <p className="m-0 text-base leading-relaxed text-[#111111]">
        Every engagement starts with a written scope, a fixed fee and a timeline for your case, before any work begins.
      </p>
      <div className="mt-6 flex justify-center">
        <PillLink href="#consult">Talk to an advisor</PillLink>
      </div>
    </div>
  );
}
