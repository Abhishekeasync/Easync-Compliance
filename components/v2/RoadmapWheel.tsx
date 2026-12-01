"use client";

import { useRef } from "react";
import { PillLink } from "@/components/v2/Pill";
import { ScrollReveal } from "@/components/v2/ScrollReveal";
import { useLenisInstance } from "@/components/v2/LenisRoot";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/v2-gsap";
import { steps } from "@/lib/content";

const STEP = 40;
const STOPS = steps.length - 1;
const TURN = STOPS * STEP;
/** Scroll distance while pinned: 11× viewport for 6 steps → 6 + (steps − 1). */
const TRACK_SCROLL_VH = 6 + STOPS;
const tones = ["#f0f0f0", "#f0f0f0", "#f0f0f0", "#f0f0f0", "#f0f0f0"];

export function RoadmapWheel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const lenis = useLenisInstance();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const wheel = track.querySelector<HTMLElement>(".v2-roadmap-wheel");
        const stops = STOPS;
        const idle = 1400;
        const pass = 0.48;
        let timer = 0;
        let settling = false;
        let dir = 1;
        let trigger: ScrollTrigger | null = null;
        const glide = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

        const promote = (active: boolean) => {
          if (!wheel) return;
          const next = active ? "transform" : "auto";
          if (wheel.style.willChange !== next) wheel.style.willChange = next;
        };

        const settleTo = (dest: number, gap: number) => {
          const lenis = lenisRef.current;
          if (lenis) {
            settling = true;
            const dist = Math.abs(dest - lenis.scroll);
            const duration = Math.min(1.25, Math.max(0.8, (dist / gap) * 1.1));
            lenis.scrollTo(dest, {
              duration,
              easing: glide,
              programmatic: true,
              onComplete: () => {
                settling = false;
              },
            });
            return;
          }

          const start = window.scrollY;
          const dist = dest - start;
          const duration = Math.min(1.25, Math.max(0.8, (Math.abs(dist) / gap) * 1.1)) * 1000;
          const began = performance.now();
          settling = true;
          const ease = glide;
          const tick = (now: number) => {
            if (!settling) return;
            const t = Math.min(1, (now - began) / duration);
            window.scrollTo(0, start + dist * ease(t));
            if (t < 1) requestAnimationFrame(tick);
            else settling = false;
          };
          requestAnimationFrame(tick);
        };

        const snap = () => {
          if (!trigger || settling || lenisRef.current?.isTouching || !trigger.isActive) return;
          const range = trigger.end - trigger.start;
          if (range <= 0) return;
          const y = trigger.scroll();
          const scaled = trigger.progress * stops;
          if (scaled <= 0.001 || scaled >= stops - 0.001) return;
          const next = Math.min(stops, Math.ceil(scaled - 1e-4));
          const prev = next - 1;
          const along = scaled - prev;
          const destIndex = (dir > 0 ? along > pass : along >= 1 - pass) ? next : prev;
          const dest = trigger.start + (destIndex / stops) * range;
          if (Math.abs(dest - y) < 2) return;
          settleTo(dest, range / stops);
        };

        const arm = () => {
          window.clearTimeout(timer);
          timer = window.setTimeout(snap, idle);
        };

        const cancelSettle = () => {
          settling = false;
        };

        const release = () => {
          window.clearTimeout(timer);
          if (wheel) wheel.style.willChange = "auto";
        };

        let target = 0;
        let current = 0;
        let shown = Number.NaN;
        const follow = (_time: number, delta: number) => {
          if (current === target) return;
          const step = 1 - Math.exp(-(delta || 16) / 280);
          current += (target - current) * step;
          if (Math.abs(target - current) < 0.04) current = target;
          const next = Math.round(current * 20) / 20;
          if (next === shown) return;
          shown = next;
          track.style.setProperty("--wheel", next.toString());
        };

        trigger = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          onToggle: (self) => promote(self.isActive),
          onUpdate: (self) => {
            target = -TURN * self.progress;
            promote(self.isActive);
            if (settling) return;
            if (self.direction) dir = self.direction;
            if (lenisRef.current?.isTouching || !self.isActive || Math.abs(self.getVelocity()) > 80) {
              window.clearTimeout(timer);
              return;
            }
            arm();
          },
        });

        target = -TURN * trigger.progress;
        current = target;
        shown = Math.round(current * 20) / 20;
        track.style.setProperty("--wheel", shown.toString());
        promote(Boolean(trigger.isActive));
        gsap.ticker.add(follow);
        window.addEventListener("wheel", cancelSettle, { passive: true });

        return () => {
          settling = false;
          gsap.ticker.remove(follow);
          release();
          window.removeEventListener("wheel", cancelSettle);
        };
      });

      return () => mm.revert();
    },
    { scope: trackRef },
  );

  return (
    <div
      ref={trackRef}
      className="v2-roadmap-track"
      style={{ ["--roadmap-scroll" as string]: TRACK_SCROLL_VH }}
    >
      <div className="v2-roadmap-entry" aria-hidden="true" />
      <div className="v2-roadmap-pin">
        <div className="v2-roadmap-wheel">
          <svg className="v2-roadmap-ring" viewBox="0 0 2400 2400" aria-hidden="true">
            <circle cx="1200" cy="1200" r="1090" fill="none" stroke="currentColor" strokeWidth="18" strokeDasharray="2 16" />
          </svg>
          <ol className="contents">
            {steps.map((step, index) => {
              const label = step.n.padStart(2, "0");
              return (
                <li
                  key={step.n}
                  className="v2-roadmap-card"
                  style={{ ["--i" as string]: index, ["--tone" as string]: tones[index] }}
                >
                  <article className="overflow-hidden rounded-[28px] border border-[#111111] bg-[#f0f0f0]">
                    <div className="v2-roadmap-reel" aria-hidden="true">
                      <span className="v2-roadmap-digit v2-roadmap-digit--tens" data-reel={label[0]}>
                        {label[0]}
                      </span>
                      <span className="v2-roadmap-digit v2-roadmap-digit--ones" data-reel={label[1]}>
                        {label[1]}
                      </span>
                    </div>
                    <div className="px-7 pt-5 pb-7 sm:px-8 sm:pt-6 sm:pb-8">
                      <h3 className="m-0 text-[1.35rem] leading-none font-normal tracking-[-0.03em] text-[#d5360c]">
                        {step.title}
                      </h3>
                      <p className="mt-3 mb-0 text-[0.95rem] leading-relaxed text-[#111111]">{step.body}</p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function RoadmapClose() {
  return (
    <ScrollReveal className="mx-auto w-full max-w-[36rem] px-5 py-16 text-center sm:px-8 sm:py-24">
      <p data-motion className="m-0 text-base leading-relaxed text-[#111111]">
        Every engagement starts with a written scope, a fixed fee and a timeline for your case, before any work begins.
      </p>
      <div data-motion className="mt-6 flex justify-center">
        <PillLink href="#consult">Start with a free call</PillLink>
      </div>
    </ScrollReveal>
  );
}