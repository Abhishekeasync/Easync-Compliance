"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { RopeLabel } from "@/components/v2/Pill";

export const THANK_YOU_NAME_KEY = "easync_thankyou_name";

export function FormThankYou({
  name,
  page = false,
}: {
  name?: string;
  page?: boolean;
}) {
  const [storedName, setStoredName] = useState(name ?? "");

  useEffect(() => {
    if (name) return;
    try {
      const saved = window.sessionStorage.getItem(THANK_YOU_NAME_KEY) ?? "";
      if (saved) {
        setStoredName(saved);
        window.sessionStorage.removeItem(THANK_YOU_NAME_KEY);
      }
    } catch {
      // Ignore storage errors.
    }
  }, [name]);

  const firstName = storedName.trim().split(/\s+/)[0];
  const greeting = firstName ? `Thank you, ${firstName}.` : "Thank you.";

  return (
    <div
      className={`v2-form-thanks relative text-[#111111] ${page ? "v2-form-thanks--page" : ""}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="v2-form-thanks-mark" aria-hidden="true">
        <Check size={22} strokeWidth={2.25} />
      </div>

      <h1
        className={
          page
            ? "m-0 text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1.02] font-normal tracking-[-0.03em] text-balance"
            : "m-0 text-[1.85rem] leading-[1.05] font-normal tracking-[-0.03em]"
        }
      >
        {greeting}
      </h1>

      <p
        className={
          page
            ? "m-0 max-w-[42ch] font-[family-name:var(--font-v2)] text-[1.05rem] font-medium leading-[1.55] text-[#111111]"
            : "mt-2 mb-0 max-w-[36ch] text-[0.95rem] leading-relaxed text-[#111111]"
        }
      >
        We&apos;ve Received Your Enquiry!
        <br />
        Thank you for considering Easync Compliances.
        <br />
        Our team will be in touch shortly to help you navigate your business setup journey.
      </p>

      <div className="v2-form-thanks-actions">
        <a
          href="https://calendly.com/complianceseasync/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center rounded-full border border-[#d5360c] bg-[#d5360c] px-5 py-3.5 text-[0.95rem] leading-none text-white no-underline transition duration-200 hover:border-[#111111] hover:bg-[#111111] active:scale-[0.98]"
        >
          <span className="block overflow-hidden leading-none">
            <RopeLabel>Schedule a Call</RopeLabel>
          </span>
        </a>
        <a
          href="https://wa.me/918796444271?text=Hi%2C%20I%20just%20submitted%20a%20consultation%20request."
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center rounded-full border border-[#111111] bg-[#f0f0f0] px-5 py-3.5 text-[0.95rem] leading-none text-[#111111] no-underline transition duration-200 hover:border-[#d5360c] hover:bg-[#d5360c] hover:text-white active:scale-[0.98]"
        >
          <span className="block overflow-hidden leading-none">
            <RopeLabel>Drop a Message</RopeLabel>
          </span>
        </a>
      </div>

      <p
        className={
          page
            ? "m-0 mt-2 font-[family-name:var(--font-v2)] text-[0.8125rem] font-medium leading-normal text-[#111111]/75"
            : "mt-4 mb-0 text-center text-[0.8125rem] leading-normal text-[#111111]"
        }
      >
        Your details stay confidential ·{" "}
        <a href="/privacy" className="text-[#111111] underline underline-offset-2">
          Privacy policy
        </a>
      </p>
    </div>
  );
}
