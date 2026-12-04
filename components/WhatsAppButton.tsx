"use client";

import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  /** Editable custom text displayed next to the chat icon */
  text?: string;
  /** Optional pre-filled WhatsApp message */
  message?: string;
}

export function WhatsAppButton({
  text = "Drop a Message",
  message = "Hi, I'd like to learn more about setting up my business in India.",
}: WhatsAppButtonProps) {
  const href = message
    ? `https://wa.me/918796444271?text=${encodeURIComponent(message)}`
    : "https://wa.me/918796444271";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={text || "Drop a Message"}
      title={text || "Drop a Message"}
      className="group fixed right-6 bottom-6 z-[70] hidden items-center gap-2.5 rounded-full border border-[#111111] bg-[#111111] px-4 py-3 text-[#f0f0f0] shadow-[0_10px_28px_rgb(17_17_17_/_18%)] transition-all duration-200 hover:scale-[1.03] hover:border-[#d5360c] hover:bg-[#d5360c] hover:shadow-[0_12px_30px_rgb(213_54_12_/_22%)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5360c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f0f0f0] sm:flex"
    >
      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center">
        <span
          className="absolute inset-0 rounded-full bg-[#d5360c]/35 opacity-0 motion-safe:group-hover:animate-ping motion-safe:group-hover:opacity-100"
          aria-hidden="true"
        />
        <MessageCircle
          className="relative h-6 w-6 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </span>
      {text && (
        <span className="hidden font-[family-name:var(--font-v2),sans-serif] text-sm font-semibold tracking-[-0.01em] sm:inline">
          {text}
        </span>
      )}
    </a>
  );
}
