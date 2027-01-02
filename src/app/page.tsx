import HomeHero from "@/components/HomeHero";
import ServicesSection from "@/components/ServicesSection";
import TechStack from "@/components/TechStack";
import FaqSection from "@/components/FaqSection";
import WhyZurzzle from "@/components/WhyZurzzle";
import WhoWeAre from "@/components/WhoWeAre";
import CaseStudies from "@/components/CaseStudies";
import ProcessPath from "@/components/ProcessPath";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <div className="bg-particle absolute inset-0 pointer-events-none -z-10" />
      <HomeHero />
      <WhoWeAre />
      <ServicesSection />
      <WhyZurzzle />
      <div className="bg-black text-white">
        <CaseStudies />
      <ProcessPath />
      </div>
      <TechStack />
      <FaqSection />
    </main>
  );
}
