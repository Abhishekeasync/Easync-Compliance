"use client";

import Image from "next/image";
import { useState } from "react";
import { team } from "@/lib/content";

type TeamMember = (typeof team)[number];

function TeamCard({ person }: { person: TeamMember }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex h-full w-full min-w-0 max-w-[15.5rem] flex-col justify-self-center overflow-x-clip md:col-span-2 md:max-w-[17rem] md:[&:nth-child(4)]:col-start-2 md:[&:nth-child(5)]:col-start-4 lg:col-span-1 lg:max-w-none lg:[&:nth-child(4)]:col-start-auto lg:[&:nth-child(5)]:col-start-auto">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${person.name}, ${person.role}. Click or hover to view details.`}
        onClick={() => setFlipped((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((prev) => !prev);
          }
        }}
        className="group relative flex w-full min-w-0 flex-1 cursor-pointer flex-col overflow-hidden rounded-2xl [perspective:1200px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d5360c]/50 focus-visible:ring-offset-2"
      >
        <div
          className={`grid h-full min-h-full w-full min-w-0 max-w-full flex-1 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* Portrait floor. The bio can grow the card past this, but never shorter. */}
          <div aria-hidden="true" className="col-start-1 row-start-1 aspect-[4/5] w-full min-w-0 max-w-full min-h-[12.5rem] [backface-visibility:hidden]" />

          {/* Front Face */}
          <div className="relative col-start-1 row-start-1 h-full w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-[#524d45]/15 bg-[#1f1c19] shadow-sm [backface-visibility:hidden]">
            <Image
              src={person.image}
              alt={person.alt}
              fill
              sizes="(max-width: 1024px) 42vw, 18vw"
              draggable={false}
              className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          {/* Back Face */}
          <div className="relative col-start-1 row-start-1 flex h-full w-full min-w-0 max-w-full flex-col justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#524d45]/15 bg-[#f6f3ee] px-3 py-3 shadow-[0_14px_34px_rgba(23,20,18,0.08)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:gap-3 sm:px-3.5 sm:py-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgba(213,54,12,0.1),transparent_70%)]"
            />

            <div className="relative">
              <span
                aria-hidden="true"
                className="mb-1.5 block h-[2px] w-6 rounded-full bg-[#d5360c] sm:mb-3.5 sm:w-7"
              />
              <h3 className="m-0 font-[family-name:var(--font-fraunces),Georgia,serif] text-[0.8125rem] leading-[1.15] font-normal tracking-[-0.02em] text-[#171412] text-balance sm:text-[0.95rem] sm:leading-[1.2]">
                {person.title}
              </h3>
              <p className="mt-1.5 mb-0 font-[family-name:var(--font-v2),sans-serif] text-[0.6875rem] leading-[1.4] tracking-[-0.005em] text-[#524d45] text-pretty sm:mt-2 sm:text-[0.75rem] sm:leading-[1.45]">
                {person.body}
              </p>
            </div>

            <div className="relative mt-2 flex items-center justify-between gap-1.5 sm:mt-3 sm:gap-2">
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-[#524d45]/20 to-transparent"
              />
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#d5360c] px-2 py-0.5 font-[family-name:var(--font-v2),sans-serif] text-[0.5625rem] font-semibold tracking-[-0.01em] text-white transition-colors duration-200 group-hover:bg-[#b82e0a] sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[0.65rem]">
                Flip back
                <span aria-hidden="true">↺</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        onClick={() => setFlipped((prev) => !prev)}
        className="mt-2.5 cursor-pointer sm:mt-3.5"
      >
        <h3 className="font-[family-name:var(--font-fraunces),Georgia,serif] text-[13px] font-medium leading-tight text-balance text-[#171412] sm:text-[15px] sm:leading-snug">
          {person.name}
        </h3>
        <p className="mt-0.5 min-h-[2.75em] font-[family-name:var(--font-v2),sans-serif] text-[11px] leading-snug text-pretty text-[#524d45] sm:text-[13px]">
          {person.role}
        </p>
      </div>
    </div>
  );
}

export function Team() {
  return (
    <section
      id="team"
      aria-label="Our Team"
      className="scroll-mt-28 pt-8 pb-10 sm:pt-10 sm:pb-14"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        {/* Heading & Subtitle */}
        <h2 className="max-w-[16ch] font-serif text-[clamp(1.65rem,4.2vw,2.625rem)] font-normal leading-[1.12] tracking-tight text-balance text-[#171412] sm:max-w-none sm:leading-[1.15]">
          The people behind{" "}
          <em className="italic text-[#d5360c]">your India entry</em>
        </h2>
        <p className="mt-3 max-w-[40rem] text-[13px] leading-relaxed text-pretty text-[#524d45] sm:mt-3.5 sm:text-[15px]">
          Chartered Accountants and Company Secretaries who personally handle
          your incorporation, filings and compliance. No call centres, no
          hand-offs.
        </p>

        {/* Credential Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#524d45]/15 bg-[#f3f0ea] px-3 py-1.5 text-[12px] text-[#524d45] sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px]">
            <span className="font-semibold text-[#171412]">3</span>
            <span>Chartered Accountants</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#524d45]/15 bg-[#f3f0ea] px-3 py-1.5 text-[12px] text-[#524d45] sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px]">
            <span className="font-semibold text-[#171412]">2</span>
            <span>Company Secretaries</span>
          </div>
        </div>

        {/* Team Grid */}
        <div className="mt-6 grid grid-cols-2 items-stretch justify-items-center gap-x-3 gap-y-6 sm:mt-8 sm:gap-4 md:grid-cols-6 lg:grid-cols-5">
          {team.map((person) => (
            <TeamCard key={person.name} person={person} />
          ))}
        </div>
      </div>
    </section>
  );
}
