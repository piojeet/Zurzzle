"use client";

import { useEffect } from "react";

function initMagnetic(selector = "[data-magnetic]"): () => void {
  // Touch screen ya reduced motion par effect band
  if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    return () => {};
  }

  const style = document.createElement("style");
  style.textContent = `
    ${selector} {
      transition: translate .25s ease-out, transform .25s, color .25s,
        background-color .25s, border-color .25s, box-shadow .25s, opacity .25s;
    }`;
  document.head.append(style);

  const move = (e: PointerEvent) => {
    const el = (e.target as Element).closest?.<HTMLElement>(selector);
    if (!el) return;

    // Button ki asli jagah nikalne ke liye abhi ka khisakna ghatao
    const [x = 0, y = 0] = getComputedStyle(el).translate.split(" ").map((v) => parseFloat(v) || 0);
    const box = el.getBoundingClientRect();
    const dx = e.clientX - (box.left - x + box.width / 2);
    const dy = e.clientY - (box.top - y + box.height / 2);
    const strength = parseFloat(el.dataset.magnetic ?? "") || 0.3;

    el.style.translate = `${dx * strength}px ${dy * strength}px`;
  };

  const leave = (e: PointerEvent) => {
    const el = (e.target as Element).closest?.<HTMLElement>(selector);
    if (el && !el.contains(e.relatedTarget as Node | null)) el.style.translate = "";
  };

  document.addEventListener("pointermove", move);
  document.addEventListener("pointerout", leave);

  return () => {
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerout", leave);
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => (el.style.translate = ""));
    style.remove();
  };
}

export default function Magnetic() {
  useEffect(() => initMagnetic(), []);
  return null;
}
