"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import CtaButton from "@/components/CtaButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Faq = {
  q: [string, string];
  a: ReactNode;
};

const faqs: Faq[] = [
  {
    q: ["How quickly can Zurzzle deliver a custom", "software solution?"],
    a: (
      <>
        <p>
          The exact timeline for developing custom software is shaped by your{" "}
          <Br />
          project&apos;s complexity and scope of requirements. On average, we
          take:
        </p>
        <ul>
          <Li>2–3 months for the simplest solutions (e.g., one-pagers).</Li>
          <Li>
            3–6 months for average-complexity projects (e.g., SMB ecommerce).
          </Li>
          <Li>
            9+ months or more for complex projects (e.g., a feature-rich web{" "}
            <Br />
            app or an online marketplace).
          </Li>
        </ul>
        <p>
          But no matter the final complexity, your project timeline will surely{" "}
          <Br />
          include all the necessary tasks — from requirements gathering and{" "}
          <Br />
          design to development, testing, and deployment, to leveraging our
          full-
          <Br />
          stack expertise further to achieve more results.
        </p>
        <p className="pb-6">
          Need it more quickly? Let&apos;s talk and understand together what
          needs <Br />
          to be done.
        </p>
      </>
    ),
  },
  {
    q: [
      "In which cities do you carry out the Full-cycle",
      "Software Development?",
    ],
    a: <p className="pb-6">Add your answer about cities and locations here.</p>,
  },
  {
    q: [
      "How much does it cost to employ Zurzzle&apos;s",
      "software development expertise?",
    ],
    a: <p className="pb-6">Add your answer about pricing here.</p>,
  },
  {
    q: ["How does Wezom guarantee the quality of", "new software products?"],
    a: <p className="pb-6">Add your answer about quality assurance here.</p>,
  },
];

function Br() {
  return <br className="max-sm:hidden" />;
}

function Li({ children }: { children: ReactNode }) {
  return (
    <li className="relative pl-6 before:absolute before:left-[9px] before:content-['•']">
      {children}
    </li>
  );
}

const mono = "font-['Geist_Mono',monospace] text-xs leading-4 tracking-[.09em]";

function CallCard() {
  return (
    <div className="h-[344px] rounded-3xl bg-[#0b0b0b] p-7 text-white shadow-[0_30px_50px_-8px_rgba(0,0,0,.4)] max-xl:h-auto">
      <div className={`${mono} flex items-center gap-2.5 text-[#c4c4c4]`}>
        <span className="size-[7px] rounded-full bg-lime" />
        STILL UNSURE?
      </div>
      <h3 className="mb-3 mt-[13px] text-2xl font-semibold leading-[30px]">
        Ask us on a free 30-minute call.
      </h3>
      <p className="text-base leading-[21px] text-[#c9c9c9]">
        We look at your site, socials and ads live, and you <Br />
        keep the plan either way.
      </p>
      <CtaButton data-magnetic href="#" className="mb-[18px] mt-7" />
      <p className="text-sm leading-5 text-[#c9c9c9]">
        Or write to{" "}
        <a
          href="mailto:hello@zurzzle.com"
          className="text-white hover:underline"
        >
          hello@zurzzle.com
        </a>
      </p>
      <p className={`${mono} mt-[37px] text-[#c4c4c4]`}>
        WE REPLY WITHIN 2 HOURS
      </p>
    </div>
  );
}

function FaqItem({ faq, index }: { faq: Faq; index: number }) {
  return (
    <details
      name="faq"
      open={index === 0}
      className="group relative border-b border-[#e8e8e3] before:absolute before:-left-10 before:top-[29px] before:size-3 before:rounded-full before:border-2 before:border-[#dedfd3] before:bg-[#eeefe8] max-sm:before:-left-[31px] [&::details-content]:h-0 [&::details-content]:overflow-hidden [&::details-content]:[transition:height_.35s,content-visibility_.35s_allow-discrete] [&[open]::details-content]:h-auto"
    >
      <summary className="grid cursor-pointer list-none grid-cols-[35px_1fr_40px] items-center py-6 group-open:pb-[27px] group-open:pt-[26px] [&::-webkit-details-marker]:hidden">
        <span className="font-['Geist_Mono',monospace] text-xs text-[#555]">
          0{index + 1}
        </span>
        <span className="text-[22px] font-semibold leading-[29px] text-[#3a3a3a] group-open:-ml-[7px] group-open:text-[#1a1a1a] max-sm:text-lg max-sm:leading-[25px] max-sm:group-open:ml-0">
          {faq.q[0]} <Br />
          {faq.q[1]}
        </span>
        <span className="relative size-10 justify-self-end rounded-full transition-all before:absolute before:left-[13px] before:top-[19.25px] before:h-[1.5px] before:w-3.5 before:bg-[#111] after:absolute after:left-[13px] after:top-[19.25px] after:h-[1.5px] after:w-3.5 after:rotate-90 after:bg-[#111] group-open:rotate-45 group-open:bg-[#1f1f1f] group-open:before:bg-white group-open:after:bg-white" />
      </summary>
      <div className="pl-[30px] pr-5 text-[15.5px] leading-[21px] text-[#3d3d3d] max-sm:pb-5 max-sm:pl-0 max-sm:pr-0">
        {faq.a}
      </div>
    </details>
  );
}

export default function FaqSection() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(section);
        const heading = q("[data-faq-heading]");
        const callCard = q("[data-faq-call]");
        const items = q("[data-faq-item]");

        gsap.set([heading, callCard, items], { y: 28, opacity: 0 });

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
          .to(callCard, { y: 0, opacity: 1, duration: 0.75 }, "-=0.45")
          .to(items, {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
          }, "-=0.55");
      });
    },
    { scope: section }
  );

  return (
    <section ref={section} className="font-['Geist',sans-serif] text-[#0e0e0e] antialiased [interpolate-size:allow-keywords] pb-14 md:px-14 px-4 md:pb-32">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono&display=swap"
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-[440px_minmax(0,616px)] justify-between max-xl:max-w-[700px] max-xl:grid-cols-1 max-xl:gap-5">
        <div data-faq-heading>
          <span
            className={`${mono} inline-flex h-[30px] items-center gap-2 rounded-full bg-overlay pl-2.5 pr-[13px] text-xs`}
          >
            <span className="size-[9px] rounded-full bg-[#1c1c1c]" />
            (05) FAQ
          </span>
          <h2 className="mb-[38px] mt-4 text-[clamp(34px,4.1vw,60px)] font-semibold leading-[72px] tracking-[-.015em] max-sm:leading-[50px]">
            Questions <br />
            answered.
          </h2>
          <div data-faq-call>
            <CallCard />
          </div>
        </div>

        <div className="relative mt-[47px] pl-[33px] before:absolute before:bottom-0 before:-left-px before:-top-px before:w-0.5 before:bg-[#dedfd3] max-sm:pl-6">
          {faqs.map((faq, i) => (
            <div data-faq-item key={faq.q.join("-")}>
              <FaqItem faq={faq} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
