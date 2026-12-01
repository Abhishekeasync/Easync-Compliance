"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { team } from "@/lib/content";

const count = team.length;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function RevealText({
  text,
  className,
  offset = 0,
  onCount,
}: {
  text: string;
  className: string;
  offset?: number;
  onCount?: (count: number) => void;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const widthRef = useRef(0);
  const words = text.split(/\s+/);
  const [starts, setStarts] = useState<number[] | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || starts) return;
    const spans = [...el.querySelectorAll<HTMLElement>("[data-word]")];
    const next: number[] = [];
    let last = Number.NEGATIVE_INFINITY;
    spans.forEach((span, index) => {
      const top = span.offsetTop;
      if (top - last > 2) {
        next.push(index);
        last = top;
      }
    });
    setStarts(next.length ? next : [0]);
  }, [starts, text]);

  useLayoutEffect(() => {
    if (starts) onCount?.(starts.length);
  }, [onCount, starts]);

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    widthRef.current = el.clientWidth;
    const observer = new ResizeObserver(() => {
      const width = el.clientWidth;
      if (Math.abs(width - widthRef.current) < 2) return;
      widthRef.current = width;
      setStarts(null);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!starts) {
    return (
      <p className={className} ref={ref}>
        {words.map((word, index) => (
          <span data-word key={`${word}-${index}`}>
            {word}{" "}
          </span>
        ))}
      </p>
    );
  }

  const lines = starts.map((start, index) => words.slice(start, starts[index + 1]));

  return (
    <p className={className} ref={ref}>
      {lines.map((line, index) => (
        <span className="v2-heard-line" key={`${index}-${line[0]}`} style={{ ["--i" as string]: offset + index }}>
          <span className="v2-heard-line-in">{line.join(" ")}</span>
        </span>
      ))}
    </p>
  );
}

function CardFace({ person, wire }: { person: (typeof team)[number]; wire?: boolean }) {
  const [titleLines, setTitleLines] = useState(1);
  const onTitleCount = useCallback((count: number) => setTitleLines(count), []);
  return (
    <div className={`v2-heard-layer ${wire ? "v2-heard-layer--wire" : "v2-heard-layer--paper"}`} aria-hidden={wire ? true : undefined}>
      <div className="v2-heard-row">
        <div className="v2-heard-side">
          <div className="v2-heard-photo">
            {wire ? null : (
              <Image
                src={person.image}
                alt=""
                fill
                sizes="240px"
                draggable={false}
                className="object-cover"
                style={{ objectPosition: "center 22%" }}
              />
            )}
          </div>
          <div className="v2-heard-plate v2-heard-plate--side" />
        </div>
        <div className="v2-heard-plate v2-heard-plate--quote">
          <div className="v2-heard-copy">
            {wire ? (
              <>
                <p className="v2-heard-title">{person.title}</p>
                <p className="v2-heard-quote">{person.body}</p>
              </>
            ) : (
              <>
                <RevealText text={person.title} className="v2-heard-title" onCount={onTitleCount} />
                <RevealText text={person.body} className="v2-heard-quote" offset={titleLines} />
              </>
            )}
          </div>
        </div>
      </div>
      <div className="v2-heard-plate v2-heard-plate--foot">
        <span className="v2-heard-rule" />
        <div className="v2-heard-sign">
          <span className="v2-heard-name">{person.name}</span>
          <span className="v2-heard-role">{person.role}</span>
        </div>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <span className="v2-heard-glyph" aria-hidden="true">
      <svg viewBox="0 0 11 11" fill="none">
        <path d="M6.82 2.1 0 8.95l1.57 1.57L8.42 3.65V9.24h2.1V0H1.28v2.1H6.82Z" fill="currentColor" />
      </svg>
    </span>
  );
}

export function Team() {
  const [visual, setVisual] = useState(1);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [instant, setInstant] = useState(false);
  const [paused, setPaused] = useState(false);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [settled, setSettled] = useState(false);
  const [dwell, setDwell] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const visualRef = useRef(visual);
  const skipLeave = useRef(false);
  const dragRef = useRef({ x: 0, y: 0, pointer: -1, axis: null as "x" | "y" | null, moved: 0 });

  const go = useCallback((dir: number) => {
    const from = visualRef.current;
    if ((from === count + 1 && dir > 0) || (from === 0 && dir < 0)) setInstant(true);
    setSettled(false);
    setDwell((current) => current + 1);
    setVisual((current) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let next = current + dir;
      if (reduce) {
        if (next > count) next = 1;
        if (next < 1) next = count;
        return next;
      }
      if (current === count + 1 && dir > 0) return 2;
      if (current === 0 && dir < 0) return count - 1;
      if (next < 0 || next > count + 1) return current;
      return next;
    });
  }, []);

  useEffect(() => {
    if (paused || dragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      go(1);
    }, 7200);
    return () => window.clearInterval(id);
  }, [dragging, dwell, go, paused]);

  useLayoutEffect(() => {
    const previous = visualRef.current;
    visualRef.current = visual;
    if (previous === visual || skipLeave.current) {
      skipLeave.current = false;
      return;
    }
    setLeaving(previous);
    const id = window.setTimeout(() => setLeaving((current) => (current === previous ? null : current)), 980);
    return () => window.clearTimeout(id);
  }, [visual]);

  useLayoutEffect(() => {
    if (!instant) return;
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => {
        setInstant(false);
      });
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [instant]);

  const onTrackEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (visual !== 0 && visual !== count + 1) return;
    const next = visual === 0 ? count : 1;
    const track = event.currentTarget;
    skipLeave.current = true;
    track.classList.add("is-instant");
    track.style.setProperty("--visual", String(next));
    void track.offsetWidth;
    setInstant(true);
    setSettled(true);
    setVisual(next);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    dragRef.current = { x: event.clientX, y: event.clientY, pointer: event.pointerId, axis: null, moved: 0 };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointer !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (drag.axis !== "x") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.moved = dx;
    setDragging(true);
    setDragX(dx);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointer !== event.pointerId) return;
    if (drag.axis === "x") {
      if (drag.moved <= -56) go(1);
      else if (drag.moved >= 56) go(-1);
    }
    dragRef.current.pointer = -1;
    setDragging(false);
    setDragX(0);
  };

  const index = ((visual - 1) % count + count) % count;
  const active = team[index];
  const slides = [
    { person: team[count - 1], key: `${team[count - 1].name}-before` },
    ...team.map((person) => ({ person, key: person.name })),
    { person: team[0], key: `${team[0].name}-after` },
    { person: team[1 % count], key: `${team[1 % count].name}-after-next` },
  ];

  return (
    <section
      id="team"
      ref={rootRef}
      className="v2-heard scroll-mt-28"
      aria-roledescription="carousel"
      aria-label="The team"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
      }}
      onFocusCapture={() => setPaused(true)}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (!(next instanceof Node) || !event.currentTarget.contains(next)) setPaused(false);
      }}
    >
      <div className="mx-auto w-full max-w-[920px] px-5 sm:px-8">
        <h2 data-motion className="v2-heard-heading">
          The people behind <em>your India entry.</em>
        </h2>
        <p data-motion className="v2-heard-lede">
          Chartered Accountants and Company Secretaries on your file. No call centres, no hand-offs.
        </p>
      </div>

      <div className="v2-heard-stage">
        <div className="v2-heard-frame" aria-hidden="true">
          <span className="v2-heard-hline v2-heard-hline--top" />
          <span className="v2-heard-hline v2-heard-hline--bot" />
          <span className="v2-heard-vline is-inner" style={{ ["--side" as string]: -1 }} />
          <span className="v2-heard-vline is-inner" style={{ ["--side" as string]: 1 }} />
          <span className="v2-heard-vline is-outer" style={{ ["--side" as string]: -1 }} />
          <span className="v2-heard-vline is-outer" style={{ ["--side" as string]: 1 }} />
        </div>

        <div
          className={`v2-heard-track${dragging ? " is-dragging" : ""}${instant ? " is-instant" : ""}`}
          style={{ ["--visual" as string]: visual, ["--drag" as string]: `${dragX}px` }}
          onTransitionEnd={onTrackEnd}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {slides.map((slide, slideIndex) => {
            const isActive = slideIndex === visual;
            const labelIndex = team.findIndex((person) => person.name === slide.person.name);
            return (
              <div
                key={slide.key}
                className={`v2-heard-slide${isActive ? " is-active" : ""}${slideIndex === leaving ? " is-leaving" : ""}${settled && isActive ? " is-settled" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${labelIndex + 1} of ${count}`}
                aria-hidden={isActive ? undefined : true}
              >
                <article className="v2-heard-card" inert={isActive ? undefined : true}>
                  <CardFace person={slide.person} wire />
                  <CardFace person={slide.person} />
                </article>
              </div>
            );
          })}
        </div>

        <div className="v2-heard-nav">
          <button type="button" className="v2-heard-arrow" data-dir="prev" aria-label="Previous team member" onClick={() => go(-1)}>
            <span className="v2-heard-oval" aria-hidden="true" />
            <Arrow />
          </button>
          <div className="v2-heard-counter" aria-hidden="true">
            <span className="v2-heard-digits">
              <span className="v2-heard-strip" style={{ transform: `translateY(-${index}em)` }}>
                {team.map((person, personIndex) => (
                  <span key={person.name}>{pad(personIndex + 1)}</span>
                ))}
              </span>
            </span>
            <span>/</span>
            <span>{pad(count)}</span>
          </div>
          <button type="button" className="v2-heard-arrow" data-dir="next" aria-label="Next team member" onClick={() => go(1)}>
            <span className="v2-heard-oval" aria-hidden="true" />
            <Arrow />
          </button>
        </div>
      </div>
      <p className="v2-heard-live" aria-live={paused ? "polite" : "off"}>
        {active.name}, {active.role}, {index + 1} of {count}
      </p>
    </section>
  );
}
