"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PATH = "M326 291C340 280 355 272 372 272C384 272 394 275 402 280C440 303 475 354 530 354C538 354 546 352 554 350C572 345 590 337 607 326C655 296 690 234 752 234C776 234 797 243 819 255L827 261C890 300 905 300 975 320C1015 332 1032 345 1032 379C1029 398 1021 415 1013 431C985 492 950 502 900 505C885 506 870 507 856 509C835 513 822 522 814 538C800 563 782 575 758 588C725 606 691 620 691 658C691 678 697 694 705 706";

// dot = step ka point, ring = hollow circle, x/y = text ki jagah
const steps = [
  { title: "Discover", text: ["We get to the root of what you need."], dot: [326, 291], ring: [402, 280], x: 336, y: 295 },
  { title: "Shape", text: ["We turn the idea into a clear plan."], dot: [554, 350], ring: [607, 326], x: 564, y: 355 },
  { title: "Design", text: ["We create an experience people want to", "use."], dot: [827, 261], ring: [819, 255], x: 837, y: 266 },
  { title: "Develop", text: ["We build for speed, scale and performance."], dot: [1011, 427], ring: [1032, 379], x: 1006, y: 432, end: true },
  { title: "Launch & Grow", text: ["Going live is only the beginning."], dot: [814, 538], ring: [856, 509], x: 824, y: 542 },
];

export default function ProcessPath() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const line = q(".line")[0];
      const head = q(".head")[0];
      const length = line.getTotalLength();

      // har point path par kitni door (0 se 1) hai
      const samples = Array.from({ length: 801 }, (_, i) => line.getPointAtLength((i / 800) * length));
      const at = ([x, y]) => {
        const d = samples.map((p) => Math.hypot(p.x - x, p.y - y));
        return d.indexOf(Math.min(...d)) / 800;
      };
      const marks = q("[data-point]").map((el) => ({ el, t: at(el.dataset.point.split(",").map(Number)) }));

      const draw = (p) => {
        line.style.strokeDashoffset = 1 - p;
        const { x, y } = line.getPointAtLength(p * length);
        gsap.set(head, { attr: { cx: x, cy: y }, opacity: p > 0 ? 1 : 0 });
        marks.forEach((m) => {
          // shuru me sab band; Discover bhi thoda scroll karne par hi active hoga
          const on = p >= Math.max(m.t, 0.03) - 0.005;
          if (on === m.on) return;
          const duration = m.on === undefined ? 0 : 0.6;
          m.on = on;
          gsap.to(m.el, { opacity: on ? 1 : 0.28, duration, overwrite: true });
          const label = m.el.querySelector(".label");
          if (label) gsap.to(label, { y: on ? 0 : 14, duration, ease: "power3.out", overwrite: true });
        });
      };

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const intro = q("[data-process-intro]");
        const labels = q("[data-process-label]");
        const mobileContent = q("[data-process-mobile]");

        gsap.set([intro, labels, mobileContent], { y: 24, opacity: 0 });

        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: root.current,
              start: "top 72%",
              once: true,
            },
          })
          .to(intro, { y: 0, opacity: 1, duration: 0.75 })
          .to(labels, { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 }, "-=0.45")
          .to(mobileContent, { y: 0, opacity: 1, duration: 0.75 }, "-=0.45");
      });

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const state = { p: 0 };
        draw(0);
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => draw(state.p),
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=250%", pin: true, scrub: 0.6 },
        });
        return () => draw(1);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="font-['Segoe_UI',system-ui,sans-serif] antialiased md:py-14 pb-14 bg-black text-white">
      <svg viewBox="0 -30 1440 870" className="h-[90dvh] w-full max-md:hidden" role="img" aria-label={`From first idea to a finished product: ${steps.map((s) => s.title).join(", ")}`}>
        <g data-process-intro fill="#ffffff" fontSize="52" fontWeight="600" letterSpacing="-2">
          <text x="264" y="40">From first idea</text>
          <text x="264" y="89">to a finished</text>
          <text x="264" y="138">product.</text>
        </g>

        <path d={PATH} fill="none" stroke="#ffffff" strokeOpacity=".12" />
        <path className="line" d={PATH} pathLength="1" fill="none" stroke="#d7f000" strokeWidth="1.4" strokeDasharray="1 1" />

        {steps.map((s, i) => (
          <g key={s.title}>
            <circle data-point={s.ring.join(",")} cx={s.ring[0]} cy={s.ring[1]} r="4.5" fill="#000" stroke="#d7f000" strokeWidth="1.8" />
            <g data-process-label data-point={s.dot.join(",")} textAnchor={s.end ? "end" : "start"}>
              <circle cx={s.dot[0]} cy={s.dot[1]} r="3.5" fill="#d7f000" />
              <g className="label">
              <text x={s.x} y={s.y} fontSize="6" letterSpacing="1" fill="#999">0{i + 1}</text>
              <text x={s.x} y={s.y + 20} fontSize="17" fontWeight="700" fill="#ffffff">{s.title}</text>
              {s.text.map((t, j) => (
                <text key={t} x={s.x} y={s.y + 35 + j * 11} fontSize="8" fill="#aaa">{t}</text>
              ))}
              </g>
            </g>
          </g>
        ))}

        <circle className="head" r="6.5" fill="#d7f000" stroke="#ffffff" strokeWidth="1.5" opacity="0" style={{ filter: "drop-shadow(0 0 7px #d7f000)" }} />

        <g textAnchor="middle" fill="#ffffff">
          <text x="704" y="683" fontSize="8" letterSpacing="2" fill="#ffffff">GOT AN IDEA?</text>
          <g fontSize="42" fontWeight="600" letterSpacing="-1.5">
            <text x="704" y="728">Let’s turn it into</text>
            <text x="704" y="769">something real.</text>
          </g>
          <a data-magnetic href="#contact">
            <rect x="654" y="796" width="100" height="25" rx="12.5" fill="#d7f000" />
            <text x="704" y="812" fontSize="10" fill="#000">Start a project</text>
          </a>
        </g>
      </svg>

      <div data-process-mobile className="px-6 md:py-[clamp(20px,7vh,120px)] pb-8 md:hidden">
        <h2 className="text-4xl font-semibold leading-tight">From first idea to a finished product.</h2>
        <ol className="mt-10 space-y-8 border-l border-[#d7f000] pl-6">
          {steps.map((s) => (
            <li key={s.title}>+
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-1 text-sm text-[#aaa]">{s.text.join(" ")}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-14 text-3xl font-semibold text-black">Let’s turn it into something real.</h3>
        <a href="#contact" className="mt-6 inline-block rounded-full border border-[#333] px-5 py-2 text-sm">Start a project ↗</a>
      </div>
    </section>
  );
}