import { marqueeItems } from "@/lib/content";

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="overflow-hidden border-y border-[#111111] py-4" aria-hidden="true">
      <div className="v2-marquee-track v2-marquee-animate flex w-max gap-10 text-[0.95rem] leading-none whitespace-nowrap">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="inline-flex items-center gap-10">
            {item}
            <span className="size-1.5 rounded-full bg-[#111111]" />
          </span>
        ))}
      </div>
    </div>
  );
}