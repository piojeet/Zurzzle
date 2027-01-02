"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import CtaButton from "@/components/CtaButton";
import StoneScatter from "@/components/StoneScatter";

gsap.registerPlugin(useGSAP);

export default function HomeHero() {
  const hero = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(hero);
        const items = q("[data-hero-item]");
        const visual = q("[data-hero-visual]");

        gsap.set(items, { y: 28, opacity: 0 });
        gsap.set(visual, { y: 36, opacity: 0, scale: 0.96 });

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(items, {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            delay: 0.18,
          })
          .to(
            visual,
            { y: 0, opacity: 1, scale: 1, duration: 1.1 },
            "-=0.55"
          );
      });
    },
    { scope: hero }
  );

  return (
    <div ref={hero} className="min-h-screen bg-black bg-[radial-gradient(circle,rgba(255,255,255,.09)_1px,transparent_1.5px)] bg-[length:30px_30px] md:px-14 px-4 flex items-center pt-[120px] pb-12">
      <div className="max-w-[1440px] mx-auto h-full w-full flex flex-col-reverse lg:grid lg:grid-cols-2 grid-cols-1 gap-8">
        <div className="flex flex-col justify-center">
          <div data-hero-item className="text-canvas uppercase border border-muted rounded-full py-2 px-4 w-fit mb-6 text-[clamp(12px,1.5vw,16px)]">
            HUMAN INTELLIGENCE MAKES THEM POSSIBLE
          </div>
          <h1 data-hero-item className="text-[clamp(48px,5.5vw,80px)] leading-none text-white mb-6 font-bold">
            Software & AI Solutions
          </h1>
          <div data-hero-item className="text-[clamp(20px,2.5vw,24px)] text-lime mb-6">
            Backed by Human Experience
          </div>
          <p data-hero-item className="text-[clamp(14px,2vw,16px)] text-canvas leading-snug max-w-[500px] mb-8 w-full">
              We design, build and scale digital products—from high performing
              websites to custom software and AI-powered solutions.
            </p>
          <div data-hero-item>
            <CtaButton href="#" variant="hero" iconSize={15} data-magnetic>
              Lets discuss your project
            </CtaButton>
          </div>
        </div>

        <div data-hero-visual>
          <div className="max-w-[700px] aspect-square w-full space-y-6 lg:ml-auto mx-auto lg:mx-0">
            {/* <div className="bg-lime h-[250px] w-full rounded-lg">img</div> */}
            <StoneScatter />
            {/* <OrbScene /> */}
          </div>
        </div>
      </div>
    </div>
  );
}
