"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/v2-gsap";

const REVEAL_START = 0.88;

function revealElements(elements: Element[]) {
  if (!elements.length) return;
  gsap.to(elements, {
    opacity: 1,
    y: 0,
    duration: 0.75,
    ease: "power3.out",
    stagger: 0.07,
    overwrite: "auto",
    clearProps: "opacity,transform",
  });
}

/** Elements whose top has already crossed the reveal line (or sat above it). */
function pastRevealLine(element: Element) {
  return element.getBoundingClientRect().top < window.innerHeight * REVEAL_START;
}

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

          const revealFresh = (batch: Element[]) => {
            const fresh = batch.filter((element) => !seen.has(element));
            if (!fresh.length) return;
            fresh.forEach((element) => seen.add(element));
            revealElements(fresh);
          };

          // Catch elements IntersectionObserver skipped during a fast Lenis scroll
          // (common at the page bottom: footer / final CTA stay opacity:0 forever).
          const revealMissed = () => {
            revealFresh(marked.filter((element) => !seen.has(element) && pastRevealLine(element)));
          };

          gsap.set(marked, { opacity: 0, y: 16 });
          ScrollTrigger.batch(marked, {
            interval: 0.08,
            batchMax: 4,
            start: `top ${REVEAL_START * 100}%`,
            once: true,
            onEnter: revealFresh,
            onEnterBack: revealFresh,
          });

          // Initial pass for anything already in/past view, plus a scrollEnd net
          // for overshoots where onEnter never fired.
          revealMissed();
          ScrollTrigger.addEventListener("scrollEnd", revealMissed);

          return () => {
            ScrollTrigger.removeEventListener("scrollEnd", revealMissed);
          };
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
                start: `top ${REVEAL_START * 100}%`,
                toggleActions: "play none none none",
                once: true,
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
