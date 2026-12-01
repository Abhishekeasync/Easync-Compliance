import { Footer } from "@/components/v2/Sections";
import { MobileBar, Nav } from "@/components/v2/Nav";

export function ServiceDetailFallback() {
  return (
    <>
      <Nav />
      <main
        id="top"
        className="px-5 pt-[max(7.5rem,6rem+4vh)] pb-24 sm:px-8 sm:pb-28"
        aria-busy="true"
        aria-label="Loading service"
      >
        <div className="mx-auto w-full max-w-[720px] animate-pulse space-y-6">
          <div className="h-4 w-28 rounded bg-[#111111]/10" />
          <div className="h-12 w-full max-w-lg rounded bg-[#111111]/10" />
          <div className="h-5 w-64 rounded bg-[#111111]/10" />
          <div className="aspect-[16/10] w-full rounded-2xl bg-[#111111]/8" />
          <div className="h-4 w-full rounded bg-[#111111]/8" />
          <div className="h-4 w-[92%] rounded bg-[#111111]/8" />
        </div>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}