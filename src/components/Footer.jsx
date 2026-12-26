"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const columns = [
  { title: "SERVICES", links: ["Software Development", "Web Development", "Mobile App Development", "AI Solutions", "UI/UX Design"] },
  { title: "COMPANY", links: ["Technologies We Use", "Case studies", "FAQ", "Contact"] },
];

const icon = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

const socials = [
  {
    label: "LinkedIn",
    svg: (
      <svg {...icon}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-3 4-3 4 0v3" />
      </svg>
    ),
  },
  { label: "X", svg: <svg {...icon}><path d="M5 5l14 14M19 5L5 19" /></svg> },
  {
    label: "YouTube",
    svg: (
      <svg {...icon}>
        <rect x="3" y="5" width="18" height="14" rx="4" />
        <path d="M10.5 9.5l4 2.5-4 2.5z" />
      </svg>
    ),
  },
];

const mono = "font-['Geist_Mono',monospace] leading-4 tracking-[.08em]";

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#0a0a0a] bg-[radial-gradient(circle,rgba(255,255,255,.09)_1px,transparent_1.5px)] bg-[length:30px_30px] font-['Geist',sans-serif] text-white antialiased md:px-14 px-4">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600;700&family=Geist+Mono&display=swap" />

      <div className="mx-auto max-w-[1440px] pb-[54px] pt-[57px]">
        <div className="grid grid-cols-[1fr_229px_179px] max-lg:grid-cols-2 max-lg:gap-y-10 gap-6">
          <div className="max-lg:col-span-2">
            <a href="#" className="flex items-center gap-2 text-[26px] font-bold leading-[27px]">
              <Image src="/logo.svg" alt="Zurzzle Logo" width={30} height={30} />
              Zurzzle
            </a>
            <p className="mt-3 text-lg leading-[23px] text-white/60">
              Tell us what you make and when <br />you need it. We reply within a day.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className="grid size-9 place-items-center rounded bg-[#1f1f1f] transition-colors hover:bg-[#dbee3a] hover:text-black">
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h4 className={`${mono} text-xs text-[#8a8a8a]`}>{col.title}</h4>
              <ul className="mt-4 text-[15px] font-medium leading-[30px]">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition-colors hover:text-[#dbee3a]">{link}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className={`${mono} mt-[54px] text-[11px] text-[#6b6b6b]`}>
          © {year} ZURZZLE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
