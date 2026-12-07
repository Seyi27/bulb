import type { ReactNode } from "react";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5",
  "aria-hidden": true,
};

const features: { title: string; description: string; icon: ReactNode }[] = [
  {
    title: "Find billers",
    description: "List every biller and product switched on for your business.",
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    ),
  },
  {
    title: "Check the customer",
    description:
      "Confirm the meter, smartcard, phone or betting ID and see the customer’s name before anyone pays.",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6" />
      </svg>
    ),
  },
  {
    title: "Get plans and prices",
    description: "Pull current data and DStv plans with today’s prices.",
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
      </svg>
    ),
  },
  {
    title: "Take the payment",
    description:
      "Pay the bill with a key that stops the same payment going through twice.",
    icon: (
      <svg {...iconProps}>
        <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
        <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      </svg>
    ),
  },
  {
    title: "Hear back straight away",
    description:
      "We call your webhook when a payment succeeds, fails or is reversed, and keep trying for 24 hours if you’re down.",
    icon: (
      <svg {...iconProps}>
        <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15L6 16.5Z" />
        <path d="M10.5 21h3" />
      </svg>
    ),
  },
  {
    title: "Look anything up",
    description:
      "Find a payment by your reference or ours when a customer calls or your accountant asks.",
    icon: (
      <svg {...iconProps}>
        <path d="M6 3.5h12v17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3v-17Z" />
        <path d="M9 8.5h6M9 12h6" />
      </svg>
    ),
  },
];

export default function BulbApiFeatures() {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-20">
      <div className="mx-auto rounded-[28px] bg-[#ECEEE9] px-4 py-10 sm:rounded-[40px] sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <h2 className="mx-auto max-w-3xl text-center text-3xl font-medium leading-[1.05] tracking-tight text-[#1B3326] sm:text-5xl lg:text-6xl">
          What you can do with the Bulb API
        </h2>

        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="group rounded-[28px] border-2 border-transparent bg-white p-6 shadow-none outline outline-1 -outline-offset-1 outline-black/5 transition-all duration-300 ease-out hover:border-[#B5D3BF] hover:shadow-[0_16px_32px_-8px_rgba(27,51,38,0.18)] hover:outline-transparent sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EDF3EE] text-[#1B3326] transition-colors duration-300 ease-out group-hover:bg-[#D0EA7A] sm:h-14 sm:w-14">
                {feature.icon}
              </span>
              <h3 className="mt-6 text-lg font-semibold text-[#1B3326] sm:mt-8 sm:text-xl">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#1B3326]/70 sm:text-base">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
