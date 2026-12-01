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
          { x: -56, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            stagger: 0.2,
            delay: 0.48,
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
      className="v2-hero-proof m-0 mt-14 flex list-none flex-col divide-y divide-[#111111]/18 border-t border-[#111111]/22 p-0 sm:mt-16 lg:mt-[4.25rem]"
    >
      {proof.map((item) => (
        <li
          key={item}
          className="v2-proof-line flex items-start gap-2.5 py-3.5 font-[family-name:var(--font-v2)] text-[0.9rem] font-medium leading-snug text-[#111111] first:pt-4 last:pb-0"
        >
          <span className="flex h-[1.25lh] shrink-0 items-center" aria-hidden>
            <span className="size-[0.4em] bg-[#111111]" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
