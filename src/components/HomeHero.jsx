import CtaButton from "@/components/CtaButton";
import OrbScene from "@/components/OrbScene/OrbScene";
import CubeCluster from "@/components/CubeCluster";

export default function HomeHero() {
  return (
    <div className="min-h-screen bg-black md:px-14 px-4 flex items-center pt-[120px] pb-12">
      <div className="max-w-[1440px] mx-auto h-full w-full grid lg:grid-cols-2 grid-cols-1 gap-8">
        <div>
          <div className="text-canvas uppercase border border-muted rounded-full py-2 px-4 w-fit mb-6 text-[clamp(12px,1.5vw,16px)]">
            HUMAN INTELLIGENCE MAKES THEM POSSIBLE
          </div>
          <h1 className="text-[clamp(48px,5.5vw,80px)] leading-none text-white mb-6">
            Software & AI Solutions
          </h1>
          <div className="text-[clamp(20px,2.5vw,24px)] text-lime mb-6">
            Backed by Human Experience
          </div>
          <p className="text-[clamp(14px,2vw,16px)] text-canvas leading-snug max-w-[500px] mb-8 w-full">
              We design, build and scale digital products—from high performing
              websites to custom software and AI-powered solutions.
            </p>
          <div>
            <CtaButton href="#" variant="hero" iconSize={15}>
              Lets discuss your project
            </CtaButton>
          </div>
        </div>

        <div className="">
          <div className="max-w-[600px] aspect-square w-full space-y-6 lg:ml-auto mx-auto lg:mx-0">
            {/* <div className="bg-lime h-[250px] w-full rounded-lg">img</div> */}
            <CubeCluster />
            {/* <OrbScene /> */}
          </div>
        </div>
      </div>
    </div>
  );
}
