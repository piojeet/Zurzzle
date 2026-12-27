"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const IMAGE = "https://images.unsplash.com/photo-1579621970795-87facc2f976d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const cases = Array.from({ length: 4 }, (_, i) => ({
  id: i,
  category: "LOGISTICS (TRANSPORTATION)",
  title: "Motion TMS",
  text: "Customized healthcare temporary staffing application to streamline medical staff shift scheduling, credential management, healthcare staff database, payroll, and more.",
  image: IMAGE,
  href: "#",
}));

export default function CaseStudies() {
  const section = useRef(null);
  const viewport = useRef(null);
  const grid = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const distance = () => Math.max(0, grid.current.offsetWidth - viewport.current.clientWidth);

        gsap.to(grid.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      document.fonts.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: section }
  );

  return (
    <section ref={section} className="overflow-clip font-['Geist',sans-serif] antialiased">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600&family=Geist+Mono&display=swap" />

      <div className="mx-auto flex h-full max-w-[1440px] flex-col px-[120px] py-[clamp(20px,7vh,120px)] max-lg:px-10 max-sm:px-5">
        <div className="flex shrink-0 items-end justify-between gap-4 pb-[clamp(16px,4vh,40px)] max-sm:flex-col max-sm:items-start">
          <div>
            <span className="font-['Geist_Mono',monospace] text-xs uppercase tracking-wider inline-flex items-center gap-2 rounded-full bg-overlay py-[7px] pl-2.5 pr-3.5">
              <span className="size-[9px] rounded-full bg-[#1e1e1e]" />
              (06) CASE STUDIES
            </span>
            <h2 className="mt-4 text-[clamp(34px,4.1vw,60px)] font-semibold leading-[72px] tracking-[-.01em] max-sm:leading-[48px]">
              Case Studies
            </h2>
          </div>
          <a href="#" className="group flex h-14 w-[180px] shrink-0 items-center justify-between rounded-full bg-[#d8f000] px-[22px] text-black">
            ALL CASES
            <span className="grid size-8 place-items-center rounded-full bg-white">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <path d="M5 3h6v6M11 3 8 6" />
                <path d="M7 7l-4 4" strokeDasharray="2 1" />
              </svg>
            </span>
          </a>
        </div>

        <div ref={viewport} className="min-h-0 flex-1 overflow-x-auto pb-6 motion-safe:overflow-clip">
          <div ref={grid} className="flex w-max gap-7 motion-safe:h-full">
            {cases.map((c) => (
              <article key={c.id} className="flex h-full max-h-[632px] w-[580px] max-w-[82vw] shrink-0 flex-col rounded-3xl bg-[#f3f3f3] p-5 pb-9 max-sm:pb-5 group border border-[#333]">
                <div className="h-[400px] min-h-[80px] w-full shrink rounded-xl bg-[#3a3a39] overflow-hidden"><img src={c.image} alt={`${c.title} project preview`} className="object-cover w-full h-full group-hover:scale-105 transition-all duration-300" /></div>
                <div className="shrink-0 px-4 pt-[clamp(16px,5vh,50px)] max-sm:px-1">
                  <p className="text-xs leading-4">{c.category}</p>
                  <h3 className="mt-[11px] text-4xl font-semibold leading-[44px]">{c.title}</h3>
                  <p className="mt-[13px] text-lg leading-[23px] text-[#999] max-sm:line-clamp-3 max-sm:text-base">{c.text}</p>
                  <a href={c.href} className="mt-6 inline-flex h-12 w-[188px] items-center justify-center rounded-full border border-black transition-colors hover:bg-lime hover:border-lime hover:text-black">
                    View Case Study
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}