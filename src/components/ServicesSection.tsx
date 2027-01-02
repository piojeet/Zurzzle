"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Service = {
  title: string;
  text: string;
  list: string[];
  image?: string;
};

const services: Service[] = [
  {
    title: "Web Development",
    text: "Websites and online stores that load quickly, read clearly and grow with your business.",
    list: [
      "Landing Pages",
      "Business Websites",
      "E-commerce Stores",
      "CMS Development",
      "Website Maintenance",
    ],
    image: "/d73b4a2a87e19ee29021ff1428b8c736baea2ab0.avif"
  },
  {
    title: "Software Development",
    text: "Custom software shaped around the way your team actually works",
    list: [
      "Custom Software",
      "SaaS Products",
      "API development and integration",
      "Cloud solutions and deployment",
      "Business dashboards",
      "Web application development",
    ],
    image: "/d827a2eec237fafa88cd076c8c56eb710621edc2.avif"
  },
  {
    title: "Digital Marketing",
    text: "Screens, websites and brands worked out with your users in mind, before the build begins.",
    list: [
      "SEO optimization & On-page SEO",
      "Keyword research",
      "Content writing",
      "Blog writing",
      "Social media marketing",
      "Social media management",
      "Digital advertising",
      "Performance tracking",
    ],
    image: "/35cc06706eaf0413adcfb045cc9d79ef7d690240.avif"
  },
  {
    title: "AI Solutions",
    text: "Practical AI that saves time on repetitive work and helps you decide faster.",
    list: [
      "AI integration and automation",
      "AI agents that carry out routine tasks",
      "Chatbots that answer questions using your own information ",
      "AI workflow automation",
      "AI-powered business process integration",
    ],
    image: "/14a57c2b00b59e961c137b1c037f3a318db54025.avif"
  },
  {
    title: "Design",
    text: "Screens, websites and brands worked out with your users in mind, before the build begins.",
    list: [
      "UI/UX research & design",
      "Wireframes & prototypes",
      "Website design & mockups",
      "Landing pages",
      "Website redesign",
      "Mobile-first responsive design",
      "Logo and branding",
      "Social media & marketing creatives",
    ],
    image: "/c59894ff85a7f466610462c70eea87cf3e8af52f.avif"
  },
];

const Arrow = (
  <svg
    width="11"
    height="11"
    viewBox="0 0 11 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
      <g fill="currentColor">
        <path d="M6.39994 0H4.2666V2.13333H6.39994V0Z" />
        <path d="M8.53324 0H6.3999V2.13333H8.53324V0Z" />
        <path d="M10.6668 0H8.53345V2.13333H10.6668V0Z" />
        <path
          d="M10.6668 2.1333H8.53345V4.26663H10.6668V2.1333Z"
        />
        <path
          d="M10.6668 4.26672H8.53345V6.40006H10.6668V4.26672Z"
        />
        <path
          d="M8.53324 2.1333H6.3999V4.26663H8.53324V2.1333Z"
        />
        <path
          d="M6.39994 4.26672H4.2666V6.40006H6.39994V4.26672Z"
        />
        <path
          d="M4.26639 6.40002H2.13306V8.53336H4.26639V6.40002Z"
        />
        <path d="M2.13333 8.53333H0V10.6667H2.13333V8.53333Z" />
      </g>
  </svg>
);

const pad = (n: number) => String(n).padStart(2, "0");

const colors = [
  "bg-[#0e0f11] text-white",
  "bg-white",
  "bg-[#dff985]",
  "bg-[#18191c] text-white",
  "bg-[#edeee8]",
];
const mono = "font-['Geist_Mono',monospace] text-xs uppercase tracking-wider";

export default function Services() {
  const [active, setActive] = useState(services.length - 1);
  const [paused, setPaused] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(section);
        const badge = q("[data-services-badge]");
        const heading = q("[data-services-heading]");
        const cards = q("[data-service-card]");

        gsap.set([badge, heading, cards], { y: 32, opacity: 0 });

        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: section.current,
              start: "top 72%",
              once: true,
            },
          })
          .to(badge, { y: 0, opacity: 1, duration: 0.55 })
          .to(heading, { y: 0, opacity: 1, duration: 0.85 }, "-=0.25")
          .to(cards, {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
          }, "-=0.45");
      });
    },
    { scope: section }
  );

  useEffect(() => {
    const media = window.matchMedia("(min-width: 901px)");
    const syncViewport = () => setIsDesktop(media.matches);

    syncViewport();
    media.addEventListener("change", syncViewport);
    return () => media.removeEventListener("change", syncViewport);
  }, []);

  return (
    <section ref={section} className="pb-[120px] text-[#0e0f11] max-[900px]:py-[60px] md:px-14 px-4">
      <div className="mx-auto max-w-[1440px]">
        <span
          data-services-badge
          className={`${mono} inline-flex items-center gap-2 rounded-full bg-overlay py-[7px] pl-2.5 pr-3.5`}
        >
          <span className="size-[9px] rounded-full bg-[#1e1e1e]" />
          (02) Services
        </span>

        <div data-services-heading className="mb-20 mt-[22px] grid grid-cols-[1fr_400px] items-center gap-[30px] max-[900px]:mb-10 max-[900px]:grid-cols-1">
          <h2 className="text-[clamp(34px,4.1vw,60px)] font-semibold leading-[1.2] tracking-tight">
            What we design,
            <br />
            build and run.
          </h2>
          <p className="text-lg leading-[23px] text-gray">
            Bring us a rough idea, a website that needs rebuilding, or a job your team is tired of doing by hand.
          </p>
        </div>

        <div
          className="ml-1.5 flex h-[560px] gap-2 [container-type:inline-size] max-[900px]:ml-0 max-[900px]:h-auto max-[900px]:flex-col"
          onMouseEnter={() => isDesktop && setPaused(true)}
          onMouseLeave={() => isDesktop && setPaused(false)}
          onFocus={() => isDesktop && setPaused(true)}
          onBlur={() => isDesktop && setPaused(false)}
        >
          {services.map((s, i) => {
            const open = active === i;
            return (
              <article
                data-service-card
                key={s.title}
                className={`relative basis-[92px] shrink-0 overflow-hidden rounded-[22px] border transition-all duration-600 ease-[cubic-bezier(.7,0,.2,1)] motion-reduce:transition-none max-[900px]:w-full max-[900px]:basis-auto ${
                  open
                    ? `grow border-transparent ${colors[i]}`
                    : `grow-0 border-transparent ${colors[i]}`
                }`}
              >
                {!open && (
                  <button
                    type="button"
                    aria-expanded="false"
                    onClick={() => setActive(i)}
                    className="absolute inset-0 flex cursor-pointer flex-col items-center pb-7 pt-[30px] max-[900px]:static max-[900px]:w-full max-[900px]:flex-row max-[900px]:gap-4 max-[900px]:px-5 max-[900px]:py-[18px]"
                  >
                    <span className={mono}>{pad(i + 1)}</span>
                    <span className="mb-6 mt-auto rotate-180 whitespace-nowrap text-[28px] font-semibold [writing-mode:vertical-rl] max-[900px]:m-0 max-[900px]:rotate-0 max-[900px]:whitespace-normal max-[900px]:text-lg max-[900px]:[writing-mode:horizontal-tb]">
                      {s.title}
                    </span>
                    <span
                      className="text-[28px] font-light leading-8 max-[900px]:ml-auto"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                )}

                <div
                  className={`absolute inset-y-0 left-0 grid w-[calc(100cqw-400px)] grid-cols-[332fr_315fr] gap-[38px] pb-[26px] pl-[91px] pr-4 pt-[23px] transition-[opacity,visibility] duration-400 max-[900px]:static max-[900px]:grid max-[900px]:max-h-0 max-[900px]:w-full max-[900px]:grid-cols-1 max-[900px]:gap-5 max-[900px]:overflow-hidden max-[900px]:px-5 max-[900px]:pb-0 max-[900px]:pt-0 max-[900px]:transition-[max-height,opacity,padding] max-[900px]:duration-500 max-[900px]:ease-in-out ${
                    open
                      ? "visible opacity-100 delay-300 duration-400 max-[900px]:max-h-[800px] max-[900px]:pb-6 max-[900px]:pt-16 max-[900px]:opacity-100 max-[900px]:delay-0"
                      : "invisible opacity-0 max-[900px]:pointer-events-none max-[900px]:opacity-0"
                  }`}
                >
                  <span
                    className={`${mono} absolute left-7 top-[23px] grid h-7 w-[34px] place-items-center rounded-full bg-lime text-black max-[900px]:left-5`}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className="absolute bottom-[23px] left-[25px] grid size-10 place-items-center rounded-full bg-lime text-black text-[22px] max-[900px]:hidden"
                    aria-hidden="true"
                  >
                    −
                  </span>

                  <div className="min-h-0 overflow-hidden rounded-[18px] bg-[#e0e1db] max-[900px]:h-[220px]">
                    {s.image && (
                      <Image src={s.image} alt={s.title} width={332} height={220} className="object-cover w-full h-full" />
                    )}
                  </div>

                  <div className="flex min-h-0 flex-col items-start lg:pt-3">
                    <h3 className="md:text-4xl text-3xl font-semibold leading-[1.2]">
                      {s.title}
                    </h3>
                    <p className="mb-[26px] mt-[18px] text-base leading-[21px]">
                      {s.text}
                    </p>
                    <small className="mb-3 text-xs text-[#969696]">
                      What&apos;s included
                    </small>
                    <ul className="grid gap-[9px]">
                      {s.list.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-[9px] leading-[19px]"
                        >
                          <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-[#1e1e1e] text-[11px] text-white">
                            ✓
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                    data-magnetic
                      href="#"
                      className={`group mt-auto flex h-14 items-center gap-[22px] rounded-full pl-[23px] pr-[22px] max-[900px]:mt-6 ${
                        i === 0 || i === 3
                          ? "bg-white text-[#1e1e1e]"
                          : "bg-[#1e1e1e] text-white"
                      }`}
                    >
                      Learn More
                      <span
                        className={`grid size-8 place-items-center rounded-full transition-transform group-hover:rotate-45 ${
                          i === 0 || i === 3
                            ? "bg-black text-white"
                            : "bg-white text-black"
                        }`}
                      >
                        {Arrow}
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className={`${mono} mt-[22px] flex flex-wrap items-center gap-3`}>
          <div className="mr-4 flex gap-1.5">
            {services.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Show ${s.title}`}
                onClick={() => setActive(i)}
                className={`h-1 cursor-pointer overflow-hidden rounded-full bg-[#999] transition-all ${active === i ? "w-14" : "w-7"}`}
              >
                {isDesktop && active === i && (
                  <span
                    className="block h-full origin-left animate-[fill_4s_linear_forwards] bg-[#0e0f11] motion-reduce:animate-none"
                    style={{
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    onAnimationEnd={() => {
                      if (isDesktop) setActive((i + 1) % services.length);
                    }}
                  />
                )}
              </button>
            ))}
          </div>
          <span className="rounded-full bg-lime px-[9px] py-1">
            {pad(active + 1)} / {pad(services.length)}
          </span>
          <span>{services[active].title}</span>
          <span className="ml-auto flex items-center gap-2 text-[#555] max-[900px]:ml-0">
            <span className="size-[7px] rounded-full bg-[#1e1e1e]" />
            Scroll to switch channels, or pick one
          </span>
        </div>
      </div>
    </section>
  );
}
