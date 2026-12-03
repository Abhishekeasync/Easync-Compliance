"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { PillLink } from "@/components/v2/Pill";
import { faqs } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState<boolean[]>(() => faqs.map((_, index) => index === 0));

  return (
    <section id="faq" className="scroll-mt-28 px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-20">
      <div className="mx-auto w-full max-w-[860px]">
        <h2 data-motion className="m-0 max-w-[14ch] text-[clamp(2.25rem,3.6vw,3.35rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance">
          Questions foreign founders <em className="italic text-[#d5360c]">ask us</em>
        </h2>
        <div data-motion className="mt-12 border-t border-[#111111]">
          {faqs.map((item, index) => {
            const isOpen = open[index];
            return (
              <div key={item.q} className="border-b border-[#111111]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen((current) => current.map((value, i) => (i === index ? !value : value)))}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 bg-transparent py-6 text-left text-[clamp(1.2rem,2vw,1.55rem)] leading-snug tracking-[-0.03em] text-[#111111]"
                >
                  {item.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#111111]" aria-hidden="true">
                    <Plus size={16} strokeWidth={1.75} className={`transition duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`} />
                  </span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="mt-0 mb-6 max-w-[65ch] text-base leading-relaxed text-[#111111]">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div data-motion className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 max-w-[36rem] text-lg leading-relaxed text-[#111111]">
            Don&apos;t see your question? Ask it on a free consultation call.
          </p>
          <PillLink href="#consult">Talk to an advisor</PillLink>
        </div>
      </div>
    </section>
  );
}
