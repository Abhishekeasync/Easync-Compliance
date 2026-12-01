import { LenisRoot } from "@/components/v2/LenisRoot";
import { Caveat, Figtree, Fraunces } from "next/font/google";
import "@/app/easync/v2/v2.css";

const sans = Figtree({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600"],
  variable: "--font-v2",
});

const hand = Caveat({
  subsets: ["latin"],
  display: "swap",
  weight: "600",
  variable: "--font-hand",
});

const text = Fraunces({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export function V2Shell({ children }: { children: React.ReactNode }) {
  return (
    <LenisRoot>
      <div className={`${sans.variable} ${text.variable} ${hand.variable} v2`}>{children}</div>
    </LenisRoot>
  );
}