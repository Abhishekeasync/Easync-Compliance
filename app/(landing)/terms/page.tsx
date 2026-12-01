import { LegalDocument } from "@/components/v2/LegalDocument";
import { termsSections } from "@/lib/legal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and conditions – Easync Compliances",
  description: "Terms of use for the Easync Compliances website operated by Teotia & Co.",
};

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms and conditions"
      intro="Please read these terms before using our website. They set out what you can expect from us online and how you may use the Site."
      sections={termsSections}
    />
  );
}