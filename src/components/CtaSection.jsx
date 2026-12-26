"use client";

import { useRef, useState } from "react";
import CtaButton from "@/components/CtaButton";

export default function CtaSection() {
  const inputRef = useRef(null);
  const [sent, setSent] = useState(false);

  const submit = () => {
    const input = inputRef.current;
    if (!input.reportValidity()) return;
    // TODO: yahan apni API ya form service call karo: input.value
    input.value = "";
    setSent(true);
  };

  return (
    <section className="bg-[#0a0a0a] bg-[radial-gradient(circle,rgba(255,255,255,.09)_1px,transparent_1.5px)] bg-[length:30px_30px] px-4 pt-[80px] text-center font-['Geist',sans-serif] antialiased max-sm:pt-20">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600&family=Geist+Mono&display=swap" />

      <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[58px] tracking-[-.01em] text-white max-md:text-4xl max-md:leading-[44px]">
        Start growing your business with us
      </h2>
      <p className="mt-[17px] text-[clamp(1rem,2vw,1.1rem)] leading-[30px] text-[#A7A7A3] max-md:text-lg font-normal">
        Tell us where to send your plan. First reply within one business day.
      </p>

      <div className="mt-10 flex justify-center gap-[18px] max-sm:flex-col max-sm:items-center">
        <input
          ref={inputRef}
          type="email"
          required
          aria-label="Work email"
          placeholder="What’s your work email?"
          onChange={() => setSent(false)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          className="h-14 w-[346px] max-w-full rounded-full border border-[#363636] bg-[#1e1e1e] px-4 text-base text-white outline-none placeholder:text-[#666] focus:border-[#dbee3a]"
        />
        <CtaButton onClick={submit} />
      </div>

      <p role="status" className="mt-[26px] font-['Geist_Mono',monospace] text-xs leading-4 tracking-[.12em] text-[#999]">
        {sent ? "THANKS! WE’LL BE IN TOUCH SOON." : "NO SPAM. NO PITCH. JUST A PLAN."}
      </p>

      <div className="mx-auto mt-[72px] h-px max-w-[824px] bg-[#1f1f1f]" />
    </section>
  );
}
