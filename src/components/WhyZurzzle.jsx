// why-*.png files ko public/ folder mein rakho
const cards = [
  {
    img: "dashboard",
    alt: "Leads dashboard ka screen",
    title: "Design and development sit together",
    text: "The people who draw your screens work alongside the people who build them. Questions get settled in a conversation, and the finished product stays close to the design you approved",
  },
  {
    img: "call",
    alt: "Do logon ki video call",
    title: "You know what you're getting",
    text: "Before work starts, you'll know what we're building, what's included and what isn't. If you need something we don't do, you'll hear that at the start",
  },
  {
    img: "deploy",
    alt: "Code editor aur Deploy button",
    title: "People decide where AI belongs",
    text: "AI suits some jobs and makes a mess of others. We look at how your team works first, then recommend it where it will save real time. If ordinary software would do the job better, we'll say so",
  },
  {
    img: "revenue",
    alt: "Monthly revenue +429% dikhata graph",
    title: "We stay after launch",
    text: "Going live is when real users start finding things. We can keep fixing, updating and improving your product, so you're not left looking for someone new to understand your code.",
  },
];

export default function WhyZurzzle() {
  return (
    <section className="pb-[120px] text-[#0e0f11] max-[900px]:py-[60px] md:px-14 px-4">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600&family=Geist+Mono&display=swap" />

      <div className="mx-auto max-w-[1440px]">
        <span className="font-['Geist_Mono',monospace] text-xs uppercase tracking-wider inline-flex items-center gap-2 rounded-full bg-overlay py-[7px] pl-2.5 pr-3.5">
          <span className="size-[9px] rounded-full bg-[#1c1c1c]" />
          (03) WHY ZURZZLE
        </span>

        <h2 className="text-[clamp(34px,4.1vw,60px)] font-semibold leading-[1.2] tracking-tight mt-4">
          AI made building faster. Deciding what to <br className="max-xl:hidden" />
          build still takes experience.
        </h2>

        <div className="mt-11 grid grid-cols-2 gap-7 rounded-[36px] bg-[#ececec] p-6 max-md:grid-cols-1 max-sm:gap-4 max-sm:rounded-3xl max-sm:p-3">
          {cards.map((c) => (
            <article key={c.img} className="rounded-3xl bg-white p-5 max-sm:p-3">
              <img
                src={`/why-${c.img}.png`}
                alt={c.alt}
                width="522"
                height="305"
                loading="lazy"
                className="aspect-[522/305] w-full rounded-xl object-cover"
              />
              <h3 className="mt-[26px] text-[22px] font-semibold leading-7 text-[#1a1a1a] max-sm:mt-4 max-sm:text-lg">{c.title}</h3>
              <p className="mt-[7px] text-base leading-[21px] text-[#4a4a4a] max-sm:text-sm">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
