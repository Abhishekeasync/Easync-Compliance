import { LenisRoot } from "@/components/v2/LenisRoot";
import type { Metadata } from "next";
import { Caveat, Figtree, Fraunces } from "next/font/google";
import "../easync/v2/v2.css";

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

export const metadata: Metadata = {
  title: "Easync Compliances – Set Up Your Business in India",
  description:
    "CA-led India entry for US companies: entity structuring, incorporation, registrations, FDI reporting and ongoing compliance, handled by one team.",
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <LenisRoot>
      <div className={`${sans.variable} ${text.variable} ${hand.variable} v2`}>{children}</div>
    </LenisRoot>
  );
}