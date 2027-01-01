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
        const q = gsap.utils.selector(section);
        const heading = q("[data-case-heading]");
        const cards = q("[data-case-card]");

        gsap.set([heading, cards], { y: 32, opacity: 0 });

        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: section.current,
              start: "top 72%",
              once: true,
            },
          })
          .to(heading, { y: 0, opacity: 1, duration: 0.75 })
          .to(cards, {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
          }, "-=0.45");
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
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

        return () => gsap.set(grid.current, { x: 0 });
      });

      document.fonts.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: section }
  );

  return (
    <section ref={section} className="overflow-clip font-['Geist',sans-serif] antialiased md:px-14 px-4 bg-black text-white">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600&family=Geist+Mono&display=swap" />

      <div className="mx-auto flex h-full max-w-[1440px] flex-col py-[clamp(20px,7vh,120px)]">
        <div className="flex shrink-0 items-end justify-between gap-4 pb-[clamp(16px,4vh,40px)] max-sm:flex-col max-sm:items-start">
          <div data-case-heading>
            <span className="font-['Geist_Mono',monospace] text-xs uppercase tracking-wider inline-flex items-center gap-2 rounded-full bg-overlay py-[7px] pl-2.5 pr-3.5 border border-[#3A3A39]">
              <span className="size-[9px] rounded-full bg-[#ffffff]" />
              (06) CASE STUDIES
            </span>
            <h2 className="mt-4 text-[clamp(34px,4.1vw,60px)] font-semibold leading-[72px] tracking-[-.01em] max-sm:leading-[48px]">
              Case Studies
            </h2>
          </div>
          <a data-magnetic href="#" className="group flex h-14 w-[180px] shrink-0 items-center justify-between rounded-full bg-[#d8f000] px-[22px] text-black">
            ALL CASES
            <span className="grid size-8 place-items-center rounded-full bg-white">
              <svg
          width='9'
          height='9'
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          <g fill="currentColor">
            <path d="M6.39994 0H4.2666V2.13333H6.39994V0Z" />
            <path d="M8.53324 0H6.3999V2.13333H8.53324V0Z" />
            <path d="M10.6668 0H8.53345V2.13333H10.6668V0Z" />
            <path d="M10.6668 2.1333H8.53345V4.26663H10.6668V2.1333Z" />
            <path d="M10.6668 4.26672H8.53345V6.40006H10.6668V4.26672Z" />
            <path d="M8.53324 2.1333H6.3999V4.26663H8.53324V2.1333Z" />
            <path d="M6.39994 4.26672H4.2666V6.40006H6.39994V4.26672Z" />
            <path d="M4.26639 6.40002H2.13306V8.53336H4.26639V6.40002Z" />
            <path d="M2.13333 8.53333H0V10.6667H2.13333V8.53333Z" />
          </g>
        </svg>
            </span>
          </a>
        </div>

        <div ref={viewport} className="min-h-0 flex-1 pb-6 max-lg:overflow-visible lg:overflow-clip">
          <div ref={grid} className="flex w-max gap-7 motion-safe:h-full max-lg:w-full max-lg:flex-col">
            {cases.map((c) => (
              <article data-case-card key={c.id} className="flex h-full max-h-[632px] w-[580px] max-w-[82vw] shrink-0 flex-col rounded-3xl bg-[#212121] p-5 pb-9 max-sm:pb-5 group border border-[#333] max-lg:h-auto max-lg:max-h-none max-lg:w-full max-lg:max-w-none">
                <div className="md:h-[400px] h-[180px] min-h-[80px] w-full shrink rounded-xl bg-[#3a3a39] overflow-hidden"><img src={c.image} alt={`${c.title} project preview`} className="object-cover w-full h-full group-hover:scale-105 transition-all duration-300" /></div>
                <div className="shrink-0 px-4 pt-[clamp(16px,5vh,50px)] max-sm:px-1">
                  <p className="text-xs leading-4">{c.category}</p>
                  <h3 className="mt-[11px] md:text-4xl text-3xl font-semibold leading-[44px]">{c.title}</h3>
                  <p className="mt-[13px] text-lg leading-[23px] text-[#999] max-sm:line-clamp-3 max-sm:text-base">{c.text}</p>
                  <a data-magnetic href={c.href} className="mt-6 inline-flex h-12 w-[188px] items-center justify-center rounded-full border border-[#F5F5F2] transition-colors hover:bg-lime hover:border-lime hover:text-black">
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