import React from "react";
import CtaButton from "./CtaButton";

export default function HeroServices() {
  return (
    <div className="bg-black bg-[radial-gradient(circle,rgba(255,255,255,.09)_1px,transparent_1.5px)] bg-[length:30px_30px] md:px-14 px-4 flex items-center justify-center pt-[120px] pb-12 min-h-[700px]">
      <div className="">
        <div className="space-y-4">
          <div className="text-[#EDEDEB] py-2 px-4 border border-[#A7A7A3] rounded-full w-fit mx-auto">
            SERVICES
          </div>
          <h1 className="text-[clamp(48px,5.5vw,80px)] leading-none text-white mb-6 font-bold">
            Web Development
          </h1>
          <p className="text-[clamp(18px,2vw,22px)] text-canvas leading-snug max-w-[700px] mb-8 w-full mx-auto text-center">
            We build custom business websites, e-commerce stores and responsive
            web applications, including product management, payment and shipping
            integrations.
          </p>
        </div>
        <div data-hero-item className="w-fit mx-auto">
          <CtaButton href="#" variant="hero" iconSize={15} data-magnetic>
            Lets discuss your project
          </CtaButton>
        </div>
      </div>
    </div>
  );
}
