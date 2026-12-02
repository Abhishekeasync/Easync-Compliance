"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/v2-gsap";
import { proof } from "@/lib/content";

export function ProofLines() {
  const listRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const list = listRef.current;
      if (!list) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = gsap.utils.toArray<HTMLElement>(".v2-proof-line", list);
        gsap.fromTo(
          lines,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.07,
            delay: 0.32,
            clearProps: "transform,opacity",
          },
        );
      });

      return () => mm.revert();
    },
    { scope: listRef },
  );

  return (
    <ul
      ref={listRef}
      className="v2-hero-proof m-0 mt-6 grid list-none grid-cols-1 gap-2 p-0 sm:mt-8 sm:grid-cols-3 sm:gap-2.5 lg:mt-0"
    >
      {proof.map((item) => (
        <li
          key={item}
          className="v2-proof-line flex min-h-[2.75rem] min-w-0 items-center gap-2.5 rounded-2xl border border-[#111111]/14 bg-white/70 px-3.5 py-2.5 font-[family-name:var(--font-v2)] text-[0.8rem] font-semibold leading-snug tracking-[-0.012em] text-[#111111] sm:text-[0.8125rem]"
        >
          <span className="size-[5px] shrink-0 bg-[#111111]" aria-hidden />
          <span className="min-w-0 text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}