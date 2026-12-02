import type { Metadata } from "next";
import { Tracking } from "@/components/Tracking";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  title: "Easync Compliances – Set Up Your Business in India",
  description:
    "CA-led India entry for US companies: entity structuring, incorporation, registrations, FDI reporting and ongoing compliance, handled by one team.",
  openGraph: {
    title: "Easync Compliances – Set up your business in India",
    description: "One CA-led team for your India entity, from structure to incorporation to yearly compliance.",
  },
  icons: {
    icon: "/logo/easync-compliances-black.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="m-0 antialiased">
        <Tracking />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}