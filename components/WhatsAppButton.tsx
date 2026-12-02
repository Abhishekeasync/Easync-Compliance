"use client";

interface WhatsAppButtonProps {
  /** Editable custom text displayed next to the WhatsApp icon */
  text?: string;
  /** Optional pre-filled WhatsApp message */
  message?: string;
}

export function WhatsAppButton({
  text = "Chat with us",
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
      aria-label={text ? `${text} on WhatsApp` : "Chat on WhatsApp"}
      title="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-[0_6px_20px_rgba(37,211,102,0.38)] transition-all duration-200 hover:scale-105 hover:bg-[#20bd5a] hover:shadow-[0_8px_24px_rgba(37,211,102,0.48)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center">
        <span
          className="absolute inset-0 rounded-full bg-white/40 motion-safe:animate-ping"
          aria-hidden="true"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="relative h-7 w-7 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.813 2 .953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
        </svg>
      </span>
      {text && (
        <span className="hidden text-sm font-semibold tracking-tight sm:inline">
          {text}
        </span>
      )}
    </a>
  );
}
