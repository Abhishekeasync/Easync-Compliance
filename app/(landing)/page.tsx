import { Faq } from "@/components/v2/Faq";
import { Marquee } from "@/components/v2/Marquee";
import { MobileBar, Nav } from "@/components/v2/Nav";
import { ScrollReveal } from "@/components/v2/ScrollReveal";
import { Services } from "@/components/v2/Services";
import {
  FinalCta,
  Footer,
  Hero,
  Intro,
  Roadmap,
  Structures,
  WhoWeHelp,
  WhyIndia,
  WhyUs,
} from "@/components/v2/Sections";
import { Team } from "@/components/v2/Team";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top" className="pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))] sm:pb-0">
        <Hero />
        <Marquee />
        <ScrollReveal>
          <WhyIndia />
        </ScrollReveal>
        <Services />
        <ScrollReveal>
          <WhoWeHelp />
        </ScrollReveal>
        <Roadmap />
        <ScrollReveal>
          <Structures />
        </ScrollReveal>
        <ScrollReveal>
          <Intro />
        </ScrollReveal>
        <ScrollReveal>
          <WhyUs />
        </ScrollReveal>
        <ScrollReveal>
          <Team />
        </ScrollReveal>
        <ScrollReveal>
          <Faq />
        </ScrollReveal>
        <ScrollReveal>
          <FinalCta />
        </ScrollReveal>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}