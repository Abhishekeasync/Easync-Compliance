import { Footer } from "@/components/v2/Sections";
import { PillLink } from "@/components/v2/Pill";
import { MobileBar, Nav } from "@/components/v2/Nav";
import { V2Shell } from "@/components/v2/V2Shell";

export default function NotFound() {
  return (
    <V2Shell>
      <Nav />
      <main id="top" className="flex min-h-[75dvh] flex-col justify-center px-5 pt-28 pb-24 sm:px-8">
        <div className="mx-auto w-full max-w-[640px] text-center">
          <p className="m-0 font-[family-name:var(--font-v2)] text-[0.875rem] font-semibold text-[#d5360c]">404</p>
          <h1 className="m-0 mt-3 text-[clamp(2.5rem,6vw,4rem)] leading-[0.98] font-normal tracking-[-0.03em] text-balance">
            This page is not <em className="italic">on the map.</em>
          </h1>
          <p className="mx-auto m-0 mt-5 max-w-[42ch] font-[family-name:var(--font-v2)] text-[1rem] font-medium leading-[1.55] text-[#111111]">
            The link may be outdated or the URL may be wrong. Head back home or book a consultation if you were looking
            for India entry help.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <PillLink href="/">Back to home</PillLink>
            <PillLink href="/#consult" tone="white">
              Book a consultation
            </PillLink>
          </div>
        </div>
      </main>
      <Footer />
      <MobileBar />
    </V2Shell>
  );
}