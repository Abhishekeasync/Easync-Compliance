import { LegalDocument } from "@/components/v2/LegalDocument";
import { privacySections } from "@/lib/legal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy – Easync Compliances",
  description:
    "How Easync Compliances (Teotia & Co.) collects, uses and protects personal data when you use our website or services.",
};

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy policy"
      intro="This policy describes how we handle personal information when you browse our site, submit an enquiry or work with us on India entity setup and compliance."
      sections={privacySections}
    />
  );
}