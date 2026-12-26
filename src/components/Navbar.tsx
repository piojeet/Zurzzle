"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const { overflow, paddingRight } = document.body.style;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    window.dispatchEvent(new CustomEvent("lenis-toggle", { detail: { stopped: true } }));

    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      document.documentElement.style.overflow = "";
      window.dispatchEvent(new CustomEvent("lenis-toggle", { detail: { stopped: false } }));
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (media.matches) setIsMenuOpen(false);
    };

    closeOnDesktop();
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <nav className="w-full border-b border-zinc-800 bg-black px-4 py-3 md:px-6 md:py-4 fixed top-0 left-0 z-50">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-3xl font-bold text-canvas"
        >
          <Image src="/logo.svg" alt="Zurzzle Logo" width={30} height={30} />
          Zurzzle
        </Link>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-canvas transition-all duration-300 hover:bg-white/10 md:hidden"
        >
          <span className="sr-only">Toggle menu</span>
          <span className="relative h-5 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
                isMenuOpen ? "top-2.5 rotate-45" : "top-1"
              }`}
            />
            <span
              className={`absolute left-0 top-2.5 h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
                isMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
                isMenuOpen ? "top-2.5 -rotate-45" : "top-4"
              }`}
            />
          </span>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/pages/services"
            className="text-sm font-medium text-canvas hover:text-lime relative group transition-all duration-300"
          >
            <span className="absolute -bottom-1 w-0 h-0.5 group-hover:w-full bg-lime transition-all duration-300" />
            Services
          </Link>
          <Link
            href="/pages/projects"
            className="text-sm font-medium text-canvas hover:text-lime relative group transition-all duration-300"
          >
            <span className="absolute -bottom-1 w-0 h-0.5 group-hover:w-full bg-lime transition-all duration-300" />
            Projects
          </Link>
          <Link
            href="/pages/why-choose-us"
            className="text-sm font-medium text-canvas hover:text-lime relative group transition-all duration-300"
          >
            <span className="absolute -bottom-1 w-0 h-0.5 group-hover:w-full bg-lime transition-all duration-300" />
            Why Choose Us
          </Link>
          <Link
            href="/pages/contacts"
            className="text-sm font-medium text-zinc-700 hover:text-zinc-950 py-2.5 px-5 bg-surface rounded-full hover:bg-lime transition-all duration-300"
          >
            Contacts
          </Link>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full z-50 flex max-h-0 w-full flex-col gap-1 overflow-hidden border-zinc-800 bg-black px-4 opacity-0 -translate-y-2 pointer-events-none transition-all duration-300 ease-out md:hidden ${
          isMenuOpen
            ? "max-h-96 border-b py-4 opacity-100 translate-y-0 pointer-events-auto"
            : ""
        }`}
      >
        <Link
          href="/pages/services"
          onClick={() => setIsMenuOpen(false)}
          className="rounded-lg px-3 py-3 text-sm font-medium text-canvas transition-colors hover:bg-white/10 hover:text-lime"
        >
          Services
        </Link>
        <Link
          href="/pages/projects"
          onClick={() => setIsMenuOpen(false)}
          className="rounded-lg px-3 py-3 text-sm font-medium text-canvas transition-colors hover:bg-white/10 hover:text-lime"
        >
          Projects
        </Link>
        <Link
          href="/pages/why-choose-us"
          onClick={() => setIsMenuOpen(false)}
          className="rounded-lg px-3 py-3 text-sm font-medium text-canvas transition-colors hover:bg-white/10 hover:text-lime"
        >
          Why Choose Us
        </Link>
        <Link
          href="/pages/contacts"
          onClick={() => setIsMenuOpen(false)}
          className="mt-2 rounded-full bg-surface px-5 py-3 text-center text-sm font-medium text-zinc-700 transition-colors hover:bg-lime hover:text-zinc-950"
        >
          Contacts
        </Link>
      </div>
    </nav>
  );
}
