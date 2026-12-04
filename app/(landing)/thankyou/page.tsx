import { FormThankYou } from "@/components/v2/FormThankYou";
import { Footer } from "@/components/v2/Sections";
import { MobileBar, Nav } from "@/components/v2/Nav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank you – Easync Compliances",
  description: `We've Received Your Enquiry!
Thank you for considering Easync Compliances.
Our team will be in touch shortly to help you navigate your business setup journey.`,
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <Nav />
      <main
        id="top"
        className="px-5 pt-[max(7.5rem,6rem+4vh)] pb-24 sm:px-8 sm:pb-28"
      >
        <div className="mx-auto w-full max-w-[560px]">
          <FormThankYou page />
        </div>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
