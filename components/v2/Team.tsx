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
        className="group relative aspect-[3/4] w-full cursor-pointer [perspective:1200px] focus:outline-none"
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
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
              draggable={false}
              className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          {/* Back Face */}
          <div className="absolute inset-0 flex flex-col justify-center overflow-hidden rounded-2xl border border-[#d5360c]/25 bg-[#171412] p-5 text-white shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <h3 className="font-serif text-lg leading-snug font-medium text-white">
              {person.title}
            </h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-white/90">
              {person.body}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3.5">
        <h3 className="font-serif text-[17px] font-medium leading-snug text-[#171412]">
          {person.name}
        </h3>
        <p className="mt-0.5 text-[13px] text-[#524d45]">{person.role}</p>
      </div>
    </div>
  );
}

export function Team() {
  return (
    <section
      id="team"
      aria-label="Our Team"
      className="scroll-mt-28 py-16 sm:py-24"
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
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {team.map((person) => (
            <TeamCard key={person.name} person={person} />
          ))}
        </div>
      </div>
    </section>
  );
}
