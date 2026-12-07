import type { ReactNode } from "react";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-6 w-6 sm:h-7 sm:w-7",
  "aria-hidden": true,
};

const CARDS: {
  title: string;
  card: string;
  iconWrap: string;
  icon: ReactNode;
}[] = [
  {
    title: "Every payment counts.",
    card: "bg-[#1f3a2d] text-white",
    iconWrap: "bg-[#2b4d3b] text-[#d2eb7b]",
    icon: (
      <svg {...iconProps}>
        <path d="M6 3h12v18l-2.5-1.5L13 21l-2-1.5L9 21l-2.5-1.5L6 21V3Z" />
        <path d="M9 8h6M9 12h6M9 16h3" />
      </svg>
    ),
  },
  {
    title: "No surprises on fees.",
    card: "bg-[#d2eb7b] text-[#14301f]",
    iconWrap: "bg-white text-[#14301f]",
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>
    ),
  },
  {
    title: "Your growth is our growth.",
    card: "bg-white text-[#14301f] border border-black/10",
    iconWrap: "bg-[#eef2ee] text-[#14301f]",
    icon: (
      <svg {...iconProps}>
        <path d="m3 17 6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
];

export default function ValuesSection() {
  return (
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
      <div className="mx-auto">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#2f5d46] sm:text-base">
          What we care about
        </p>

        <ul className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3 md:gap-5 lg:gap-6">
          {CARDS.map((c) => (
            <li
              key={c.title}
              className={`flex min-h-[240px] flex-col justify-between rounded-[28px] p-6 sm:min-h-[280px] sm:rounded-[36px] sm:p-8 md:min-h-[320px] lg:min-h-[380px] lg:rounded-[44px] lg:p-10 ${c.card}`}
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16 ${c.iconWrap}`}
              >
                {c.icon}
              </span>

              <h3 className="mt-10 max-w-[16ch] text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:max-w-none lg:text-[40px]">
                {c.title}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}