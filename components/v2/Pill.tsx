import { ArrowUpRight } from "lucide-react";

export function RopeLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="v2-rope">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

const base =
  "group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-[0.95rem] leading-none no-underline transition duration-200 active:scale-[0.98]";

export function PillLink({
  href,
  children,
  tone = "black",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "black" | "white";
  className?: string;
}) {
  const toneClass =
    tone === "black"
      ? "bg-[#d5360c] text-white"
      : "border border-[#111111] bg-[#f0f0f0] text-[#111111] hover:border-[#d5360c] hover:bg-[#d5360c] hover:text-white";
  const disc = "bg-[#111111] text-[#f0f0f0]";

  return (
    <a href={href} className={`${base} ${toneClass} ${className}`}>
      <RopeLabel>{children}</RopeLabel>
      <span
        className={`grid size-9 place-items-center rounded-full transition duration-200 group-hover:translate-x-0.5 ${disc}`}
        aria-hidden="true"
      >
        <ArrowUpRight size={16} strokeWidth={1.75} />
      </span>
    </a>
  );
}

export function QuietLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center rounded-full border border-[#111111] bg-[#f0f0f0] px-5 py-3.5 text-[0.95rem] leading-none text-[#111111] no-underline transition duration-200 hover:border-[#d5360c] hover:bg-[#d5360c] hover:text-white active:scale-[0.98] ${className}`}
    >
      <span className="block overflow-hidden leading-none">
        <RopeLabel>{children}</RopeLabel>
      </span>
    </a>
  );
}
