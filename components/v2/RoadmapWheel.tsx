"use client";

import { useEffect, useRef, useState } from "react";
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
  const [activeStep, setActiveStep] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (userInteracted) return;

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    if (!isDesktop) {
      // Mobile / tablet: activate each step as it scrolls into the middle band of the viewport
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
              if (!Number.isNaN(idx)) {
                setActiveStep(idx);
              }
            }
          }
        },
        { rootMargin: "-35% 0px -35% 0px", threshold: 0.15 },
      );

      itemRefs.current.forEach((el) => {
        if (el) observer.observe(el);
      });

      return () => observer.disconnect();
    }

    // Desktop (5-column row): once in view, step through 0 -> N-1
    const container = containerRef.current;
    if (!container) return;

    let intervalId: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (intervalId) return;
          intervalId = window.setInterval(() => {
            setActiveStep((prev) => (prev + 1) % steps.length);
          }, 2200);
        } else if (intervalId) {
          window.clearInterval(intervalId);
          intervalId = undefined;
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [userInteracted]);

  return (
    <div ref={containerRef} className="v2-steps mx-auto mt-12 w-full max-w-[1280px] sm:mt-16">
      <ol className="v2-steps-list m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        {steps.map((step, index) => {
          const label = step.n.padStart(2, "0");
          const Icon = stepIcons[index] ?? Compass;
          const id = `how-step-${step.n}`;

          return (
            <li
              key={step.n}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              data-step-index={index}
              className="v2-step relative flex"
            >
              <input
                type="radio"
                name="how-step"
                id={id}
                value={step.n}
                className="v2-step-input peer sr-only"
                checked={activeStep === index}
                onChange={() => {
                  setUserInteracted(true);
                  setActiveStep(index);
                }}
              />
              <label htmlFor={id} className="v2-step-card peer-focus-visible:ring-2 peer-focus-visible:ring-[#d5360c]/50 peer-focus-visible:ring-offset-2">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="v2-step-num">{label}</span>
                    <div className="v2-step-icon" aria-hidden="true">
                      <Icon className="h-5 w-5" strokeWidth={1.65} />
                    </div>
                  </div>

                  <h3 className="v2-step-title">{step.title}</h3>
                  <p className="v2-step-body">{step.body}</p>
                </div>

                <div className="v2-step-foot">
                  <span className="v2-step-progress" aria-hidden="true" />
                  <span className="v2-step-label">Step {step.n}</span>
                </div>
              </label>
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
