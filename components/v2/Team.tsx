"use client";

import Image from "next/image";
import { useState } from "react";
import { team } from "@/lib/content";

type TeamMember = (typeof team)[number];

function TeamCard({ person }: { person: TeamMember }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col">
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
        className="group relative aspect-[4/5] sm:aspect-[3/4] w-full cursor-pointer [perspective:1200px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d5360c]/50 focus-visible:ring-offset-2"
      >
        <div
          className={`relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* Front Face */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#524d45]/15 bg-[#1f1c19] shadow-sm [backface-visibility:hidden]">
            <Image
              src={person.image}
              alt={person.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              draggable={false}
              className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          {/* Back Face */}
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#524d45]/15 bg-[#f6f3ee] px-3.5 py-3.5 shadow-[0_14px_34px_rgba(23,20,18,0.08)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:px-5 sm:py-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgba(213,54,12,0.1),transparent_70%)]"
            />

            <div className="relative">
              <span
                aria-hidden="true"
                className="mb-2 block h-[2px] w-7 rounded-full bg-[#d5360c] sm:mb-3.5"
              />
              <h3 className="m-0 max-w-[16ch] font-[family-name:var(--font-fraunces),Georgia,serif] text-[1rem] leading-[1.2] font-normal tracking-[-0.02em] text-[#171412] text-balance sm:text-[1.08rem] sm:leading-[1.22]">
                {person.title}
              </h3>
              <p className="mt-2 mb-0 max-w-[32ch] font-[family-name:var(--font-v2),sans-serif] text-[0.78rem] leading-[1.52] tracking-[-0.005em] text-[#524d45] text-pretty sm:mt-3 sm:text-[0.8125rem] sm:leading-[1.6]">
                {person.body}
              </p>
            </div>

            <div className="relative mt-2.5 flex items-center justify-between gap-2 sm:mt-6 sm:gap-3">
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-[#524d45]/20 to-transparent"
              />
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#171412] px-2.5 py-1 font-[family-name:var(--font-v2),sans-serif] text-[0.625rem] font-semibold tracking-[-0.01em] text-white transition-colors duration-200 group-hover:bg-[#d5360c] sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[0.65rem]">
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
        <h3 className="font-[family-name:var(--font-fraunces),Georgia,serif] text-[15px] font-medium leading-snug text-[#171412] sm:text-[17px]">
          {person.name}
        </h3>
        <p className="mt-0.5 font-[family-name:var(--font-v2),sans-serif] text-[12px] text-[#524d45] sm:text-[13px]">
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
        <h2 className="font-serif text-3xl font-normal tracking-tight text-[#171412] sm:text-[42px] sm:leading-[1.15]">
          The people behind{" "}
          <em className="italic text-[#d5360c]">your India entry</em>
        </h2>
        <p className="mt-3.5 max-w-[540px] text-[15px] leading-relaxed text-[#524d45]">
          Chartered Accountants and Company Secretaries who personally handle
          your incorporation, filings and compliance. No call centres, no
          hand-offs.
        </p>

        {/* Credential Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#524d45]/15 bg-[#f3f0ea] px-4 py-2 text-[13px] text-[#524d45]">
            <span className="font-semibold text-[#171412]">3</span>
            <span>Chartered Accountants</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#524d45]/15 bg-[#f3f0ea] px-4 py-2 text-[13px] text-[#524d45]">
            <span className="font-semibold text-[#171412]">2</span>
            <span>Company Secretaries</span>
          </div>
        </div>

        {/* Team Grid */}
        <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-6 sm:mt-10 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
          {team.map((person) => (
            <TeamCard key={person.name} person={person} />
          ))}
        </div>
      </div>
    </section>
  );
}
