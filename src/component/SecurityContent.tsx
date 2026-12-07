import type { ReactNode } from "react";
import NewsLetterBanner from "./NewsLetterBanner";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const SHIELD_PATH =
  "M12 3 5 6v5.5c0 4.2 2.9 7.9 7 9.5 4.1-1.6 7-5.3 7-9.5V6l-7-3Z";

const ITEMS: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Sign-in",
    body: "Everyone on your team signs in with a password and a code from Google Authenticator. Leave the portal for 5 minutes and it logs you out.",
    icon: (
      <svg {...iconProps} className="h-6 w-6">
        <path d={SHIELD_PATH} />
        <path d="m9.2 12 2 2 3.6-3.8" />
      </svg>
    ),
  },
  {
    title: "API",
    body: "Requests and webhooks are signed. Live requests only come from your approved IPs. You can change or cancel keys any time.",
    icon: (
      <svg {...iconProps} className="h-6 w-6">
        <circle cx="7.5" cy="15.5" r="3.5" />
        <path d="m10 13 8-8M15 8l2.5 2.5M17.5 5.5 20 8" />
      </svg>
    ),
  },
  {
    title: "Payments",
    body: "We check every payment before touching your wallet. If something fails, the full amount comes back. Every naira is reconciled daily.",
    icon: (
      <svg {...iconProps} className="h-6 w-6">
        <path d="M6 3h12v18l-2.5-1.5L13 21l-2-1.5L9 21l-2.5-1.5L6 21V3Z" />
        <path d="M9 8h6M9 12h6M9 16h3" />
      </svg>
    ),
  },
  {
    title: "Who we work with",
    body: "We verify every business, director and owner before they go live, and keep checking.",
    icon: (
      <svg {...iconProps} className="h-6 w-6">
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.3c1.8.8 3 2.6 3 4.7" />
      </svg>
    ),
  },
  {
    title: "Customer data",
    body: "We only use your customers' details to deliver their payments, under a data processing agreement in line with the Nigeria Data Protection Act 2023.",
    icon: (
      <svg {...iconProps} className="h-6 w-6">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    ),
  },
];

// TODO: replace with your approved licence / partner bank statement, or delete it
const FOOTNOTE =
  "[Licence and partner bank statement approved by Legal and Compliance]";

export default function SecurityContent() {
  return (
    <>
      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-20">
          {/* Left: heading + shield graphic */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-tight text-[#14301f] sm:text-5xl lg:text-6xl">
              Your money and your customers&rsquo; details, looked after
            </h2>

            {/* Concentric rings + shield */}
            <div
              aria-hidden
              className="relative mx-auto mt-10 aspect-square w-[260px] sm:w-[340px] lg:mt-16 lg:w-full lg:max-w-[400px]"
            >
              <span className="absolute inset-0 rounded-full border border-black/[0.06]" />
              <span className="absolute inset-[12%] rounded-full border border-black/[0.07]" />
              <span className="absolute inset-[24%] rounded-full border border-black/10" />
              <div className="absolute inset-[33%] flex items-center justify-center rounded-[28%] bg-[#1f3a2d] shadow-[0_20px_40px_rgba(20,48,31,0.25)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#d2eb7b"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[48%] w-[48%]"
                >
                  <path d={SHIELD_PATH} />
                  <path d="m9 12 2.2 2.2L15.2 10" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right: cards */}
          <div>
            <ul className="space-y-4 sm:space-y-5">
              {ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="group flex gap-4 rounded-[28px] border border-black/10 bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#b7d3c3] hover:shadow-[0_18px_40px_rgba(20,48,31,0.10)] sm:gap-6 sm:rounded-[36px] sm:p-8 lg:p-9"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e9efe9] text-[#14301f] transition-colors duration-300 group-hover:bg-[#d2eb7b] sm:h-14 sm:w-14">
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-[#14301f] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#5b625d] sm:mt-3 sm:text-lg">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* <p className="mt-6 text-sm text-[#7f857f]">{FOOTNOTE}</p> */}
          </div>
        </div>
      </section>

      <NewsLetterBanner />
    </>
  );
}
