"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function WhoWeAre() {
  const section = useRef(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(section);
        const badge = q("[data-who-badge]");
        const heading = q("[data-who-heading]");
        const image = q("[data-who-image]");
        const copy = q("[data-who-copy]");
        const initialTargets = [...badge, ...heading, ...image, ...copy].filter(
          Boolean,
        );

        if (initialTargets.length) {
          gsap.set(initialTargets, {
            y: 32,
            opacity: 0,
          });
        }

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section.current,
            start: "top 72%",
            once: true,
          },
        });

        if (badge.length) {
          timeline.to(badge, { y: 0, opacity: 1, duration: 0.55 });
        }
        if (heading.length) {
          timeline.to(heading, { y: 0, opacity: 1, duration: 0.85 }, "-=0.25");
        }
        if (image.length) {
          timeline.to(image, { y: 0, opacity: 1, duration: 0.95 }, "-=0.55");
        }
        if (copy.length) {
          timeline.to(copy, { y: 0, opacity: 1, duration: 0.75 }, "-=0.75");
        }
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      className="overflow-clip font-['Geist',sans-serif] text-[#0e0e0e] antialiased md:px-14 px-4"
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600;700&family=Geist+Mono&display=swap"
      />

      <div className="mx-auto max-w-[1440px] pb-[117px] pt-[115px] max-lg:py-16 max-sm:py-12">
        <span
          data-who-badge
          className="inline-flex h-[30px] items-center gap-2 rounded-full bg-overlay pl-2.5 pr-[13px] font-['Geist_Mono',monospace] text-xs tracking-[.06em]"
        >
          <span className="size-[9px] rounded-full bg-[#1c1c1c]" />
          (01) WHO WE ARE
        </span>

        {pathname === "/" ? (
          <h2
            data-who-heading
            className="mt-[17px] text-[clamp(34px,4.1vw,60px)] font-semibold leading-[72px] tracking-[-.01em] max-lg:leading-[58px] max-sm:leading-[42px]"
          >
            A software development company Where{" "}
            <br className="max-xl:hidden" />
            people make the decisions.
          </h2>
        ) : null}

        <div
          className={`mt-[51px] items-start gap-[31px] max-lg:grid-cols-1 max-sm:mt-8 ${pathname === "/" ? "grid grid-cols-[501fr_668fr]" : "flex lg:flex-row-reverse flex-col"}`}
        >
          <div className={`${pathname === "/" ? "" : "lg:w-[42.85%] max-lg:w-full"}`}>
            <img
              data-who-image
              src="/who-we-are.png"
              alt="Three people laughing together around laptops at a cafe"
              width="501"
              height="306"
              className="aspect-[501/306] w-full rounded-3xl object-cover"
            />
          </div>

          <div
            data-who-copy
            className={`pt-[13px] text-xl leading-[26px] text-[#3a3a3a] max-lg:pt-0 max-sm:text-[17px] ${pathname === "/" ? "" : "lg:w-[57.15%] max-lg:w-full"}`}
          >
            {pathname === "/" ? null : (
              <h2
                data-who-heading
                className="mt-[17px] text-[clamp(34px,4.1vw,60px)] font-semibold leading-[72px] tracking-[-.01em] max-lg:leading-[58px] max-sm:leading-[42px]"
              >
                Not just another website.
              </h2>
            )}

            {pathname === "/" ? (
              <>
                <p>
                  <strong className="font-bold text-[#1a1a1a]">Zurzzle</strong>{" "}
                  is a software development company in India. We design and
                  build websites, custom software and AI tools for founders and
                  growing businesses, at home and abroad. AI has made it quicker
                  to produce code, layouts and content.
                </p>
                <p className="mt-3">
                  Someone still has to work out what your customers need, what
                  to build first and what to leave out. At Zurzzle, that someone
                  is a person you can talk to.
                </p>
              </>
            ) : null}

            {pathname === "/" ? null : (
              <p className="mt-3">
                Your website is more than an online presence; it's a powerful
                tool to showcase your business, connect with customers and
                create opportunities. We build fast, responsive and
                user-friendly websites designed around your goals.
              </p>
            )}

            <a
              data-magnetic
              href="#"
              className="group mt-[30px] flex h-14 w-[173px] items-center justify-between rounded-full bg-[#1f1f1f] px-[22px] text-base text-white transition-transform hover:-translate-y-0.5"
            >
              Get Started
              <span className="grid size-8 place-items-center rounded-full bg-white text-black">
                <svg
                  width="11"
                  height="11"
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
        </div>
      </div>
    </section>
  );
}
