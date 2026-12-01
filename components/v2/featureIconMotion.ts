"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin, CustomEase);

const FPS = 1 / 30;

const getEase = (name: string, curve: string) =>
  CustomEase.get(name) || CustomEase.create(name, curve);

interface SvgLayerState {
  el: SVGGraphicsElement;
  x: number;
  y: number;
  r: number;
  sx: number;
  sy: number;
  apply: () => void;
}

function toLayerState(el: SVGGraphicsElement): SvgLayerState {
  const ds = el.dataset;
  const state: SvgLayerState = {
    el,
    x: Number(ds.x ?? 0),
    y: Number(ds.y ?? 0),
    r: Number(ds.r ?? 0),
    sx: Number(ds.sx ?? 1),
    sy: Number(ds.sy ?? 1),
    apply: () => {
      el.setAttribute(
        "transform",
        `translate(${state.x} ${state.y}) rotate(${state.r}) scale(${state.sx} ${state.sy})`,
      );
    },
  };
  return state;
}

function getLayer(svg: SVGSVGElement, name: string): SvgLayerState | null {
  const el = svg.querySelector<SVGGraphicsElement>(`[data-l="${name}"]`);
  return el ? toLayerState(el) : null;
}

function getLayers(svg: SVGSVGElement, selector: string): SvgLayerState[] {
  return Array.from(svg.querySelectorAll<SVGGraphicsElement>(selector)).map(toLayerState);
}

function withApply<T extends gsap.TweenVars>(
  target: SvgLayerState | SvgLayerState[],
  vars: T,
): T {
  return {
    ...vars,
    onUpdate: () => {
      if (Array.isArray(target)) {
        target.forEach((item) => item.apply());
      } else {
        target.apply();
      }
    },
  };
}

function createSpinIcon(svg: SVGSVGElement): gsap.core.Animation | null {
  const layer = getLayer(svg, "Vector");
  if (!layer) return null;
  return gsap.to(
    layer,
    withApply(layer, {
      r: "+=360",
      duration: 360 / 69,
      ease: "none",
      repeat: -1,
    }),
  );
}

function createTranslateLoop(
  layerName: string,
  prop: "x" | "y",
  from: number,
  to: number,
  duration: number,
  ease: gsap.EaseString | gsap.EaseFunction = "none",
  repeatDelay = 0,
) {
  return (svg: SVGSVGElement): gsap.core.Animation | null => {
    const layer = getLayer(svg, layerName);
    if (!layer) return null;
    layer[prop] = from;
    layer.apply();
    return gsap.to(
      layer,
      withApply(layer, {
        [prop]: to,
        duration,
        ease,
        repeat: -1,
        repeatDelay,
      }),
    );
  };
}

function createDrawSvgLoop(
  segments: Array<{ from: string; to: string; duration: number; ease: gsap.EaseFunction }>,
) {
  return (svg: SVGSVGElement): gsap.core.Animation | null => {
    const path = svg.querySelector<SVGPathElement>("[data-trim] path");
    if (!path) return null;
    const tl = gsap.timeline({ repeat: -1 });
    gsap.set(path, { drawSVG: segments[0].from });
    segments.forEach(({ from, to, duration, ease }) => {
      tl.fromTo(path, { drawSVG: from }, { drawSVG: to, duration, ease, immediateRender: false });
    });
    return tl;
  };
}

function distributeHorizontally(layers: SvgLayerState[], step: number) {
  if (!layers.length) return;
  layers.sort((a, b) => a.x - b.x);
  const startX = layers[0].x;
  layers.forEach((layer, idx) => {
    layer.x = startX + idx * step;
    layer.apply();
  });
}

type IconBuilder = (svg: SVGSVGElement) => gsap.core.Animation | null;

function getBuilders(): Record<string, IconBuilder> {
  const aeOut = getEase("aeOut", ".33,0,.25,1");
  const aeInOut = getEase("aeInOut", ".33,0,.67,1");
  const aeIn = getEase("aeIn", ".75,0,.67,1");
  const aeSine = getEase("aeSine", ".25,0,.75,1");
  const aeStrong = getEase("aeStrong", ".75,0,.83,1");

  return {
    reusable: createSpinIcon,
    "final-invoice": createSpinIcon,
    "follow-ups": createSpinIcon,

    agreements: createDrawSvgLoop([
      { from: "0% 0%", to: "0% 100%", duration: 36.67 * FPS, ease: aeOut },
      { from: "0% 100%", to: "100% 100%", duration: 18.33 * FPS, ease: aeOut },
    ]),

    "todays-plate": createDrawSvgLoop([
      { from: "100% 100%", to: "0% 100%", duration: 25.1 * FPS, ease: aeSine },
      { from: "0% 100%", to: "0% 0%", duration: 26.9 * FPS, ease: aeOut },
    ]),

    deliverables: createDrawSvgLoop([
      { from: "100% 100%", to: "0% 100%", duration: 25.44 * FPS, ease: aeSine },
      { from: "0% 100%", to: "0% 0%", duration: 25.56 * FPS, ease: aeSine },
    ]),

    "deposit-invoice": (svg) => {
      const vectors = getLayers(svg, '[clip-path] [data-l^="Vector"]');
      if (!vectors.length) return null;
      vectors.sort((a, b) => a.x - b.x);
      const offsets = [0, 36, 90, 160, 255, 349, 420, 474];
      const scales = [0.97, 1.83, 2.38, 3.18, 4.19, 3.18, 2.38, 1.83];
      const getX = (idx: number) => -589 + 509 * Math.floor(idx / 8) + offsets[idx % 8];
      const getSx = (idx: number) => scales[idx % 8];
      const progress = { p: 0 };

      const update = () => {
        vectors.forEach((v, idx) => {
          v.x = getX(idx) + (getX(idx + 4) - getX(idx)) * progress.p;
          v.sx = getSx(idx) + (getSx(idx + 4) - getSx(idx)) * progress.p;
          v.apply();
        });
      };

      vectors.forEach((v) => Object.assign(v, { y: 121.04, r: 0, sy: 1 }));
      update();

      return gsap.to(progress, {
        p: 1,
        duration: 1,
        ease: aeOut,
        repeat: -1,
        repeatDelay: 23 * FPS,
        onUpdate: update,
      });
    },

    "client-portal": (svg) => {
      distributeHorizontally(getLayers(svg, '[data-l="Null 7"] [data-l]'), 104.15);
      return createTranslateLoop("Null 7", "x", 294.65, 398.8, 104.15 / 117.8)(svg);
    },

    gantt: (svg) => {
      distributeHorizontally(getLayers(svg, '[data-l="Null 8"] [data-l]'), 33.43);
      return createTranslateLoop("Null 8", "x", -29.42, 4.01, 33.43 / 95.4)(svg);
    },

    "meetings-hub": (svg) => {
      const s2 = getLayer(svg, "Shape Layer 2");
      const s3 = getLayer(svg, "Shape Layer 3");
      const s4 = getLayer(svg, "Shape Layer 4");
      if (!s2 || !s3 || !s4) return null;

      const halfDur = 17.33 * FPS;
      const hubA = getEase("hubA", ".75,0,.83,.76");
      const hubB = getEase("hubB", ".17,.13,0,1");
      const hubC = getEase("hubC", ".75,0,0,1");
      const interp = (a: number, b: number, t: number, easeFn: gsap.EaseFunction) =>
        a + (b - a) * easeFn(Math.min(1, Math.max(0, t)));

      const state = { t: 0 };
      const update = () => {
        const { t } = state;
        s2.x =
          t < halfDur
            ? interp(55, 93.81, t / halfDur, hubA)
            : interp(93.81, 168.8, (t - halfDur) / halfDur, hubB);
        s3.x = interp(168.8, 272.54, (t - halfDur) / halfDur, aeOut);
        s4.x = interp(-51.73, 55, (t - halfDur) / halfDur, hubC);
        s2.apply();
        s3.apply();
        s4.apply();
      };

      update();
      return gsap.to(state, {
        t: 2 * halfDur,
        duration: 2 * halfDur,
        ease: "none",
        repeat: -1,
        repeatDelay: 53 * FPS - 2 * halfDur,
        onUpdate: update,
      });
    },

    "ai-meeting": (svg) => {
      const layer = getLayer(svg, "Shape Layer 2");
      if (!layer) return null;
      const tl = gsap.timeline({ repeat: -1, repeatRefresh: true });
      tl.to(layer, withApply(layer, { r: "+=90", duration: 18 * FPS, ease: aeInOut }), 0);
      tl.to(layer, withApply(layer, { r: "+=90", duration: 18 * FPS, ease: aeInOut }), 27 * FPS);
      tl.set({}, {}, 53 * FPS);
      return tl;
    },

    "time-tracking": (svg) => {
      const layer = getLayer(svg, "Time tracking");
      if (!layer) return null;
      const tl = gsap.timeline({ repeat: -1 });
      tl.set(layer, withApply(layer, { r: 0 }), 0);
      [7, 14, 22, 29, 37, 44].forEach((frame, idx) => {
        tl.to(
          layer,
          withApply(layer, { r: (idx + 1) * 28, duration: FPS, ease: "none" }),
          frame * FPS,
        );
      });
      tl.set({}, {}, 52 * FPS);
      return tl;
    },

    dictation: (svg) => {
      const bars = Array.from(svg.querySelectorAll<SVGRectElement>("[data-bar]"));
      if (!bars.length) return null;
      const maxHeights = [48, 88, 120, 76, 40];
      const state = { t: 0 };
      return gsap.to(state, {
        t: 1,
        duration: 53 * FPS,
        ease: "none",
        repeat: -1,
        onUpdate: () => {
          bars.forEach((bar, idx) => {
            const wave = 0.5 + 0.5 * Math.sin(2 * Math.PI * (state.t * (idx % 2 ? 2 : 1) + idx * 0.23));
            const height = 22 + (maxHeights[idx] - 22) * wave;
            bar.setAttribute("height", height.toFixed(2));
            bar.setAttribute("y", ((120 - height) / 2).toFixed(2));
          });
        },
      });
    },

    "qa-change-log": createTranslateLoop("Null 12", "x", 130.05, 646.19, 516.14 / 295),
    "handoff-docs": (svg) =>
      createTranslateLoop("Null 9", "y", 1, -138.5, 53 * FPS, aeIn)(svg),
    "earnings-forecast": (svg) =>
      createTranslateLoop("Null 11", "y", -60.36, 60, 31 * FPS, aeStrong, 22 * FPS)(svg),
    "capacity-check": createTranslateLoop("Null 10", "x", 0, 254.67, 52 * FPS),

    "retro-notes": (svg) => {
      const layers = getLayers(svg, "[clip-path] [data-l]").filter((item) => {
        const idx = Number(item.el.dataset.i);
        if (idx <= 4) {
          item.el.style.display = "none";
          return false;
        }
        return true;
      });
      if (!layers.length) return null;
      layers.sort((a, b) => b.x - a.x);

      const dur = 14.47 * FPS;
      const tl = gsap.timeline({ repeat: -1 });
      layers.forEach((item, idx) => {
        const origin = { x: item.x, y: 48.27 };
        const start = idx * 4.83 * FPS;
        tl.to(item, withApply(item, { x: origin.x + 142, y: origin.y + 144, duration: dur, ease: aeIn }), start);
        tl.fromTo(
          item,
          { x: origin.x - 108, y: origin.y - 114 },
          withApply(item, { x: origin.x, y: origin.y, duration: dur, ease: aeOut, immediateRender: false }),
          start + 24 * FPS,
        );
      });
      tl.set({}, {}, 53 * FPS);
      return tl;
    },

    pipeline: (svg) => {
      const corners: Array<[SvgLayerState | null, number, number]> = [
        [getLayer(svg, "l top"), 0, 1],
        [getLayer(svg, "r top"), 151, 1],
        [getLayer(svg, "l bottom"), 0, 153],
        [getLayer(svg, "r bottom"), 151, 153],
      ];
      if (corners.some(([c]) => !c)) return null;

      const dur = 18.9 * FPS;
      const tl = gsap.timeline({ repeat: -1, repeatDelay: FPS });
      corners.forEach(([layer, tx, ty]) => {
        if (!layer) return;
        const startPos = { x: layer.x, y: layer.y };
        tl.to(layer, withApply(layer, { x: tx, y: ty, duration: dur, ease: aeOut }), 0);
        tl.to(layer, withApply(layer, { ...startPos, duration: dur, ease: aeOut }), 33.09 * FPS);
      });
      return tl;
    },
  };
}

/**
 * Attaches Loopsii's continuous looping SVG animation to a rendered FeatureIcon SVG
 * and plays/pauses it automatically via IntersectionObserver.
 */
export function mountFeatureIcon(svg: SVGSVGElement): () => void {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const iconId = svg.dataset.icon;
  if (!iconId) return () => {};

  const builder = getBuilders()[iconId];
  if (!builder) return () => {};

  const anim = builder(svg);
  if (!anim) return () => {};

  anim.pause();

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        anim.play();
      } else {
        anim.pause();
      }
    },
    { rootMargin: "50px 0px" },
  );

  observer.observe(svg);

  return () => {
    observer.disconnect();
    anim.kill();
  };
}
