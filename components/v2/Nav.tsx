"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navLinks } from "@/lib/content";
import { PillLink, RopeLabel } from "@/components/v2/Pill";
import { gsap, useGSAP } from "@/lib/v2-gsap";

function siteHref(pathname: string, href: string) {
  if (!href.startsWith("#") || pathname === "/") return href;
  return `/${href}`;
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const consultHref = siteHref(pathname, "#consult");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".v2-nav-shell", {
          y: -12,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform",
        });
      });
      return () => mm.revert();
    },
    { scope: headerRef },
  );

  useGSAP(
    () => {
      if (!open) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".v2-mobile-link", {
          y: 10,
          opacity: 0,
          duration: 0.35,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "opacity,transform",
        });
      });
      return () => mm.revert();
    },
    { scope: headerRef, dependencies: [open], revertOnUpdate: true },
  );

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <a className="v2-skip" href="#top">
        Skip to content
      </a>
      <div className="v2-nav-shell mx-auto flex w-full max-w-[1180px] items-center justify-between gap-3 rounded-full border border-[#111111] bg-[#f0f0f0] py-1.5 pr-1.5 pl-3 sm:pl-4">
        <a href="/" aria-label="Easync Compliances home" className="inline-flex shrink-0 items-center no-underline">
          <Image
            src="/logo/easync-compliances-black.png"
            alt="Easync Compliances"
            width={2000}
            height={2000}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </a>
        <nav className="hidden lg:block" aria-label="Primary">
          <ul className="m-0 flex list-none items-center gap-6 p-0">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={siteHref(pathname, link.href)} className="text-[0.95rem] text-[#111111] no-underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="group rounded-full px-3 py-2.5 text-[0.95rem] leading-none text-[#111111] lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <RopeLabel>{open ? "Close" : "Menu"}</RopeLabel>
          </button>
          <PillLink href={consultHref}>Consult</PillLink>
        </div>
      </div>
      {open ? (
        <nav className="mx-auto mt-2 w-full max-w-[1180px] rounded-[28px] border border-[#111111] bg-[#f0f0f0] p-6 lg:hidden" aria-label="Mobile">
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={siteHref(pathname, link.href)}
                  onClick={() => setOpen(false)}
                  className="v2-mobile-link text-[1.75rem] leading-none tracking-[-0.03em] text-[#111111] no-underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

export function MobileBar() {
  const pathname = usePathname();
  const consultHref = siteHref(pathname, "#consult");

  return (
    <div className="fixed inset-x-4 bottom-4 z-[60] sm:hidden">
      <a
        href={consultHref}
        className="block rounded-full bg-[#d5360c] px-4 py-3.5 text-center text-[0.95rem] leading-none text-[#111111] no-underline"
      >
        Book a free consultation
      </a>
    </div>
  );
}
