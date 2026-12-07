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

const FEATURES: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Sandbox and live",
    body: "Same API in both. Going live means swapping your keys and base URL.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 8h15M15 4l4 4-4 4" />
        <path d="M20 16H5M9 12l-4 4 4 4" />
      </svg>
    ),
  },
  {
    title: "Test every outcome",
    body: "Special test numbers give you success, failure, pending, timeout, a bad meter or a price change whenever you want.",
    icon: (
      <svg {...iconProps}>
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
      </svg>
    ),
  },
  {
    title: "Retries are safe",
    body: "Send an idempotency key with every payment and we'll never charge twice, however many times you retry.",
    icon: (
      <svg {...iconProps}>
        <path d="M20 12a8 8 0 0 0-14-5.3L4 9M4 4v5h5" />
        <path d="M4 12a8 8 0 0 0 14 5.3L20 15M20 20v-5h-5" />
      </svg>
    ),
  },
  {
    title: "Webhooks",
    body: "Signed events for every payment and wallet change. If your server is down, we keep trying for 24 hours.",
    icon: (
      <svg {...iconProps}>
        <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />
      </svg>
    ),
  },
  {
    title: "Errors that make sense",
    body: "Every error comes with a code, a plain message and a request ID you can send us.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 4 2.8 19.5h18.4L12 4Z" />
        <path d="M12 10v4.5M12 17.2v.1" />
      </svg>
    ),
  },
];

export default function DeveloperFeatures() {
  return (
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
      <style>{`
        @keyframes terminal-blink {
          0%, 49%   { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .terminal-blink { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto">
        <ul className="grid items-start gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {FEATURES.map((f) => (
            <li
              key={f.title}
              className="group rounded-[28px] border border-black/10 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#b7d3c3] hover:shadow-[0_18px_40px_rgba(20,48,31,0.10)] sm:rounded-[36px] sm:p-8 lg:rounded-[44px] lg:p-10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e9efe9] text-[#14301f] transition-colors duration-300 group-hover:bg-[#d2eb7b] sm:h-14 sm:w-14">
                {f.icon}
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#14301f] sm:mt-8 sm:text-[24px]">
                {f.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#5b625d] sm:mt-4 sm:text-[16px] lg:text-[18px] lg:leading-[1.65]">
                {f.body}
              </p>
            </li>
          ))}

          {/* Terminal card */}
          <li
            aria-hidden
            className="min-h-[150px] rounded-[28px] bg-[#0d1a12] p-6 sm:min-h-[180px] sm:rounded-[36px] sm:p-8 lg:min-h-[214px] lg:rounded-[44px] lg:px-10 lg:py-9"
          >
            <div className="flex gap-2.5">
              <span className="h-3 w-3 rounded-full bg-[#2b4033] sm:h-3.5 sm:w-3.5" />
              <span className="h-3 w-3 rounded-full bg-[#2b4033] sm:h-3.5 sm:w-3.5" />
              <span className="h-3 w-3 rounded-full bg-[#2b4033] sm:h-3.5 sm:w-3.5" />
            </div>
            <div className="mt-3 flex items-center gap-2 sm:gap-3">
              <span className="font-mono text-4xl leading-none text-[#d2eb7b] sm:text-5xl">
                $
              </span>
              <span
                className="terminal-blink block h-8 w-3.5 bg-[#d2eb7b] sm:h-10 sm:w-4"
                style={{ animation: "terminal-blink 1.1s step-end infinite" }}
              />
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}