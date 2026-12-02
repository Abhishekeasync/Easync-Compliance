import {
  BadgeCheck,
  Building2,
  Compass,
  FileCheck2,
  TrendingUp,
} from "lucide-react";
import { PillLink } from "@/components/v2/Pill";
import { steps } from "@/lib/content";

const stepIcons = [Compass, FileCheck2, Building2, BadgeCheck, TrendingUp] as const;

export function RoadmapWheel() {
  return (
    <div className="mx-auto mt-10 w-full max-w-[1260px] sm:mt-12">
      <ol className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, index) => {
          const label = step.n.padStart(2, "0");
          const Icon = stepIcons[index] ?? Compass;

          return (
            <li key={step.n} data-motion className="h-full">
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[18px] border border-[#111111]/8 bg-white p-4 shadow-[0_2px_14px_rgba(17,17,17,0.03)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#111111]/20 hover:shadow-[0_12px_28px_rgba(17,17,17,0.06)] sm:p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#111111]/10 bg-[#f6f5f3] text-[#111111] transition-all duration-300 group-hover:border-[#d5360c]/30 group-hover:bg-[#d5360c]/[0.06] group-hover:text-[#d5360c]">
                      <Icon className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
                    </div>
                    <span className="font-[family-name:var(--font-fraunces),Georgia,serif] text-[1.25rem] leading-none font-normal tracking-[-0.03em] text-[#111111]/20 tabular-nums transition-colors duration-300 group-hover:text-[#d5360c]">
                      {label}
                    </span>
                  </div>

                  <p className="m-0 mt-3.5 font-[family-name:var(--font-v2)] text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#111111]/45">
                    Step {label}
                  </p>
                  <h3 className="m-0 mt-1 text-[1.05rem] leading-[1.22] font-normal tracking-[-0.02em] text-[#d5360c] lg:min-h-[2.56rem]">
                    {step.title}
                  </h3>
                  <p className="mt-2 mb-0 text-[0.8125rem] leading-[1.55] text-[#111111]/75 text-pretty">
                    {step.body}
                  </p>
                </div>

                <div className="mt-4 h-px w-full overflow-hidden rounded-full bg-[#111111]/8">
                  <div className="h-full w-0 bg-[#d5360c] transition-all duration-500 ease-out group-hover:w-full" />
                </div>
              </article>
            </li>
          );
        })}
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
