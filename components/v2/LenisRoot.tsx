"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger } from "@/lib/v2-gsap";

const LenisContext = createContext<Lenis | null>(null);

export function useLenisInstance() {
  return useContext(LenisContext);
}

/** Scroll to a target element or position via the Lenis instance. */
export function useLenisScroll() {
  const lenis = useContext(LenisContext);
  return useCallback(
    (target: Parameters<Lenis["scrollTo"]>[0], options?: Parameters<Lenis["scrollTo"]>[1]) => {
      lenis?.scrollTo(target, options);
    },
    [lenis],
  );
}

const anchorEasing = (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t));

export function LenisRoot({ children }: { children: ReactNode }) {
  // Use a ref so setting the instance never triggers a re-render of the whole
  // subtree; the Context state update is the only render that propagates.
  const instanceRef = useRef<Lenis | null>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    // Disable native scroll-behavior so Lenis owns all easing.
    root.style.scrollBehavior = "auto";
    root.classList.add("v2-lenis");

    const instance = new Lenis({
      autoRaf: false,          // driven by gsap ticker for frame-perfect sync
      lerp: 0.12,
      duration: 0.85,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.05,
      syncTouch: true,
      syncTouchLerp: 0.12,
      smoothWheel: true,
      allowNestedScroll: true,
      respectReducedMotion: true, // honours prefers-reduced-motion automatically
      anchors: {
        // Sections already set scroll-margin-top to clear the fixed nav.
        // A second offset here stacks on that and stops short of the section.
        offset: 0,
        duration: 0.85,
        easing: anchorEasing,
      },
      // Opt out any element (or its subtree) that has scrollable overflow
      // and needs native scroll (e.g. dropdowns, code blocks, inner lists).
      prevent: (node) => Boolean(node.closest("[data-lenis-prevent]")),
    });

    instanceRef.current = instance;

    // Keep ScrollTrigger in sync on every Lenis scroll tick.
    const onScroll = () => ScrollTrigger.update();
    instance.on("scroll", onScroll);

    // Drive Lenis through the GSAP ticker instead of requestAnimationFrame so
    // all animations share a single timing source (no drift between scroll and
    // tweens).
    const onTick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(onTick);
    // Disable lag-smoothing so GSAP never drops frames to "catch up" — Lenis
    // already handles frame-budget gracefully.
    gsap.ticker.lagSmoothing(0);

    setLenis(instance);

    // Refresh once now, and again after all resources have loaded (images /
    // fonts can shift layout and throw off ScrollTrigger positions).
    ScrollTrigger.refresh();
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33); // restore default
      instance.destroy();
      instanceRef.current = null;
      setLenis(null);
      root.classList.remove("v2-lenis");
      root.style.scrollBehavior = "";
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}