import AtmosphereSection from "@/components/AtmosphereSection";
import ContactSection from "@/components/ContactSection";
import CoreLayersSection from "@/components/CoreLayersSection";
import FloatingNavbar from "@/components/FloatingNavbar";
import HeroSection from "@/components/HeroSection";
import SEOHead from "@/components/SEOHead";
import StructureSection from "@/components/StructureSection";
import { profile } from "@/data/profile";

export default function Home() {
  const title = `${profile.name}${profile.nameEn ? ` ${profile.nameEn}` : ""}｜${profile.title}`;
  const description = profile.summary;

  return (
    <>
      <SEOHead title={title} description={description} canonicalPath="/" />
      <FloatingNavbar />
      <main className="bg-[#0a111d] text-slate-100">
        <HeroSection />
        <StructureSection />
        <AtmosphereSection />
        <CoreLayersSection />
        <ContactSection />
      </main>
    </>
  );
}
