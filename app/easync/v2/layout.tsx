import { V2Shell } from "@/components/v2/V2Shell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Easync Compliances – Set Up Your Business in India",
  description:
    "CA-led India entry for US companies: entity structuring, incorporation, registrations, FDI reporting and ongoing compliance, handled by one team.",
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <V2Shell>{children}</V2Shell>;
}