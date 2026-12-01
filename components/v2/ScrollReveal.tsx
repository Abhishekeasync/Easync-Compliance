"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/v2-gsap";

export function ScrollReveal({
  children,
  className = "",
  as: Tag = "div",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const marked = gsap.utils.toArray<HTMLElement>("[data-motion]", root);
        const targets = marked.length ? marked : [root];

        if (!immediate && marked.length) {
          const seen = new WeakSet<Element>();
          gsap.set(marked, { opacity: 0, y: 16 });
          ScrollTrigger.batch(marked, {
            interval: 0.08,
            batchMax: 4,
            start: "top 88%",
            onEnter: (batch) => {
              const fresh = batch.filter((element) => !seen.has(element));
              if (!fresh.length) return;
              fresh.forEach((element) => seen.add(element));
              gsap.to(fresh, {
                opacity: 1,
                y: 0,
                duration: 0.75,
                ease: "power3.out",
                stagger: 0.07,
                overwrite: "auto",
                clearProps: "opacity,transform",
              });
            },
          });
          return;
        }

        gsap.from(targets, {
          opacity: 0,
          y: immediate ? 22 : 16,
          duration: immediate ? 0.9 : 0.75,
          ease: "power3.out",
          stagger: targets.length > 1 ? 0.07 : 0,
          overwrite: "auto",
          clearProps: "opacity,transform",
          scrollTrigger: immediate
            ? undefined
            : {
                trigger: root,
                start: "top 88%",
                toggleActions: "play none none none",
              },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className || undefined}>
      {children}
    </Tag>
  );
}
