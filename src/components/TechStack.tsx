"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import { TbApi } from "react-icons/tb";
import {
  SiTurborepo, SiGraphql, SiReacthookform, SiAntdesign, SiMui, SiApollographql,
  SiReact, SiTypescript, SiPython, SiScala, SiNodedotjs, SiPhp, SiMongodb,
  SiPostgresql, SiMysql, SiRedis, SiDocker, SiKubernetes, SiGooglecloud,
  SiGithubactions, SiFlutter, SiSwift, SiKotlin, SiExpo,
} from "react-icons/si";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Item = [name: string, Icon: IconType];
type Group = { title: string; items: Item[] };

// Tailwind ko poori class string chahiye, isliye har tab ki classes yahan likhi hain
const tabs: { id: string; label: string; panel: string; tab: string; groups: Group[] }[] = [
  {
    id: "web",
    label: "Web Platform",
    panel: "group-has-[#web:checked]:block",
    tab: "group-has-[#web:checked]:pl-3.5 group-has-[#web:checked]:text-black max-md:group-has-[#web:checked]:border-black group-has-[#web:focus-visible]:outline-2",
    groups: [
      { title: "Front-End", items: [
        ["Turborepo", SiTurborepo], ["GraphQL", SiGraphql], ["React Hook Form", SiReacthookform],
        ["Ant Design", SiAntdesign], ["Material UI", SiMui], ["Apollo Client", SiApollographql],
        ["React.js", SiReact], ["REST API", TbApi], ["TypeScript", SiTypescript],
      ] },
      { title: "Back-End", items: [
        ["Python", SiPython], ["Scala", SiScala], ["Java", FaJava], ["Node.js", SiNodedotjs], ["PHP", SiPhp],
      ] },
    ],
  },
  {
    id: "db",
    label: "Database",
    panel: "group-has-[#db:checked]:block",
    tab: "group-has-[#db:checked]:pl-3.5 group-has-[#db:checked]:text-black max-md:group-has-[#db:checked]:border-black group-has-[#db:focus-visible]:outline-2",
    groups: [{ title: "Database", items: [["MongoDB", SiMongodb], ["PostgreSQL", SiPostgresql], ["MySQL", SiMysql], ["Redis", SiRedis]] }],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    panel: "group-has-[#cloud:checked]:block",
    tab: "group-has-[#cloud:checked]:pl-3.5 group-has-[#cloud:checked]:text-black max-md:group-has-[#cloud:checked]:border-black group-has-[#cloud:focus-visible]:outline-2",
    groups: [{ title: "Cloud & DevOps", items: [["Docker", SiDocker], ["Kubernetes", SiKubernetes], ["Google Cloud", SiGooglecloud], ["GitHub Actions", SiGithubactions]] }],
  },
  {
    id: "mobile",
    label: "Mobile apps",
    panel: "group-has-[#mobile:checked]:block",
    tab: "group-has-[#mobile:checked]:pl-3.5 group-has-[#mobile:checked]:text-black max-md:group-has-[#mobile:checked]:border-black group-has-[#mobile:focus-visible]:outline-2",
    groups: [{ title: "Mobile apps", items: [["Flutter", SiFlutter], ["Swift", SiSwift], ["Kotlin", SiKotlin], ["Expo", SiExpo]] }],
  },
];

export default function TechStack() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(section);
        const heading = q("[data-tech-heading]");
        const tabs = q("[data-tech-tab]");
        const panels = q("[data-tech-panel]");
        const activePanel = panels.find((panel) => getComputedStyle(panel).display !== "none");
        const cards = activePanel
          ? Array.from(activePanel.querySelectorAll<HTMLElement>("[data-tech-card]"))
          : [];

        gsap.set([heading, tabs, panels, cards], { y: 28, opacity: 0 });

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
          .to(tabs, { y: 0, opacity: 1, duration: 0.55, stagger: 0.07 }, "-=0.35")
          .to(panels, { y: 0, opacity: 1, duration: 0.8 }, "-=0.3")
          .to(cards, {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.07,
          }, "-=0.5");
      });
    },
    { scope: section }
  );

  return (
    <section ref={section} className="pb-14 md:px-14 px-4 md:pb-32">
      <div className="mx-auto max-w-[1440px]">
        <div data-tech-heading className="border-b border-neutral-200 pb-8 text-center md:h-[159px] md:pb-0">
        <p className="inline-flex h-[30px] items-center gap-2 rounded-full bg-overlay pr-3.5 pl-2.5 font-mono text-xs tracking-wider uppercase">
          <span className="size-2.5 rounded-full bg-neutral-800" />
          (03) Technologies we use
        </p>
        <h2 className="mt-4.25 leading-12 font-semibold tracking-tight text-[clamp(34px,4.1vw,60px)] md:leading-17.5">
          Technology stack
        </h2>
      </div>

      <div className="group md:grid md:grid-cols-[180px_1fr]">
        {tabs.map((t, i) => (
          <input key={t.id} type="radio" name="stack" id={t.id} defaultChecked={i === 0} className="sr-only" />
        ))}

        <nav className="relative flex gap-5 overflow-x-auto py-5 md:col-start-1 md:row-start-1 md:flex-col md:gap-2 md:border-r md:border-neutral-200 md:pt-16">
          {/* sliding black line */}
          <span className="absolute top-16 left-0 hidden h-[29px] w-1 bg-black transition-transform duration-300 group-has-[#cloud:checked]:translate-y-[74px] group-has-[#db:checked]:translate-y-[37px] group-has-[#mobile:checked]:translate-y-[111px] motion-reduce:transition-none md:block" />
          {tabs.map((t) => (
            <label data-tech-tab key={t.id} htmlFor={t.id} className={`h-[29px] shrink-0 cursor-pointer border-l-4 border-transparent font-semibold leading-[29px] whitespace-nowrap text-neutral-500 transition-all hover:text-black motion-reduce:transition-none ${t.tab}`}>
              {t.label}
            </label>
          ))}
        </nav>

        {tabs.map((t) => (
          <div data-tech-panel key={t.id} className={`hidden space-y-16 pt-3 md:col-start-2 md:row-start-1 md:min-h-[694px] md:pt-16 md:pl-8 lg:pl-[115px] ${t.panel}`}>
            {t.groups.map((g, gi) => (
              <div key={g.title}>
                <h3 className="mb-[26px] text-[clamp(24px,3.5vw,36px)] font-semibold tracking-tight">{g.title}</h3>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map(([name, Icon], i) => (
                    <li data-tech-card key={name} className="group/card flex h-20 items-center justify-between gap-3 rounded-2xl bg-[#F3F3F3] pr-[23px] pl-[31px] transition-[translate,background-color,color] duration-300 hover:-translate-y-1 hover:bg-black hover:text-white motion-reduce:transition-none border border-black">
                      <Icon aria-hidden className="size-[50px] shrink-0 transition-[scale,rotate] duration-300 group-hover/card:scale-110 group-hover/card:-rotate-6 motion-reduce:transition-none" />
                      <span className="text-right font-mono text-xs tracking-wider uppercase">[{name}]</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
      </div>
      
    </section>
  );
}
