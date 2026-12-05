"use client";

import { MessageCircle } from "lucide-react";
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
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 bg-[#f0f0f0] px-3 pt-[max(0.85rem,env(safe-area-inset-top))] sm:px-6 sm:pt-4">
      <a className="v2-skip" href="#top">
        Skip to content
      </a>
      <div className="v2-nav-shell mx-auto flex w-full max-w-[1180px] min-w-0 items-center justify-between gap-2 rounded-full border border-[#111111] bg-[#f0f0f0] py-1.5 pr-1.5 pl-2.5 sm:gap-3 sm:pl-4">
        <a href="/" aria-label="Easync Compliances home" className="inline-flex shrink-0 items-center no-underline">
          <Image
            src="/logo/easync-compliances-black.png"
            alt="Easync Compliances"
            width={88}
            height={88}
            sizes="(min-width: 640px) 44px, 36px"
            priority
            className="h-9 w-auto sm:h-11"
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
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            className="group rounded-full px-2.5 py-2.5 text-[0.9rem] leading-none text-[#111111] sm:px-3 sm:text-[0.95rem] lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <RopeLabel>{open ? "Close" : "Menu"}</RopeLabel>
          </button>
          <PillLink href={consultHref} className="max-sm:gap-2 max-sm:py-1 max-sm:pr-1 max-sm:pl-3.5 max-sm:text-[0.875rem] [&_.size-9]:max-sm:size-8">
            Talk to an advisor
          </PillLink>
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
  const whatsappHref =
    "https://wa.me/918796444271?text=" +
    encodeURIComponent("Hi, I'd like to learn more about setting up my business in India.");

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] px-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:hidden">
      <div className="pointer-events-auto mx-auto flex w-full max-w-[420px] flex-col items-end gap-2.5">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Drop a Message"
          title="Drop a Message"
          className="grid size-12 shrink-0 place-items-center rounded-full border border-[#111111] bg-[#111111] text-[#f0f0f0] shadow-[0_10px_28px_rgb(17_17_17_/_18%)] transition duration-200 active:scale-[0.97]"
        >
          <MessageCircle className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </a>
        <a
          href={consultHref}
          className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#d5360c] px-4 py-3.5 text-center text-[0.95rem] leading-none text-white no-underline shadow-[0_10px_28px_rgb(17_17_17_/_18%)] transition duration-200 active:scale-[0.98]"
        >
          Book a free consultation
        </a>
      </div>
    </div>
  );
}
