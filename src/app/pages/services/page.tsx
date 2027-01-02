import CaseStudies from "@/components/CaseStudies";
import FaqSection from "@/components/FaqSection";
import HeroServices from "@/components/HeroServices";
import ProcessPath from "@/components/ProcessPath";
import WhoWeAre from "@/components/WhoWeAre";
import WhyZurzzle from "@/components/WhyZurzzle";
export default function ServicesPage() {
  return (
    <main className="">
      <HeroServices />
      <WhoWeAre />
      <WhyZurzzle />
      <div className="bg-black text-white">
        <CaseStudies />
        <ProcessPath />
      </div>
      <div className="md:pt-32 pt-14">
        <FaqSection />
      </div>
    </main>
  );
}
