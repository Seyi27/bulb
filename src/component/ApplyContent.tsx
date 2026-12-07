"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Field } from "./Field";
import NewsLetterBanner from "./NewsLetterBanner";

type Status = "idle" | "loading" | "success" | "error";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-6 w-6 lg:h-7 lg:w-7",
  "aria-hidden": true,
};

/** Decorative floating badges. Positions are percentages so they scale with the section. */
const BADGES: {
  key: string;
  position: string;
  colors: string;
  delay: string;
  icon: ReactNode;
}[] = [
  {
    key: "bulb",
    position: "left-[6%] top-[12%] lg:left-[10%]",
    colors: "bg-[#d2eb7b] text-[#14301f]",
    delay: "0s",
    icon: (
      <svg {...iconProps}>
        <path d="M9 18h6M10 21h4" />
        <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" />
      </svg>
    ),
  },
  {
    key: "tv",
    position: "right-[6%] top-[8%] lg:right-[10%]",
    colors: "bg-[#1f3a2d] text-[#d2eb7b]",
    delay: "1.2s",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 3l4 4 4-4" />
      </svg>
    ),
  },
  {
    key: "wifi",
    position: "bottom-[10%] left-[4%] lg:left-[7%]",
    colors: "bg-[#dce8fb] text-[#2f55d4]",
    delay: "2.4s",
    icon: (
      <svg {...iconProps}>
        <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a10 10 0 0 1 13 0M8.5 16a6 6 0 0 1 7 0" />
        <circle cx="12" cy="19.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    key: "phone",
    position: "bottom-[14%] right-[4%] lg:right-[8%]",
    colors: "bg-[#f8e9c9] text-[#b5561b]",
    delay: "3.6s",
    icon: (
      <svg {...iconProps}>
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M11 18.5h2" />
      </svg>
    ),
  },
];

export default function ApplyContent() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("loading");
    try {
      // TODO: replace with your real endpoint
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <section className="relative w-full overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <style>{`
        @keyframes badge-float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-10px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .badge-float { animation: none !important; }
        }
      `}</style>

        {/* Floating decorative badges (hidden on small screens) */}
        {BADGES.map((b) => (
          <div
            key={b.key}
            aria-hidden
            className={`badge-float pointer-events-none absolute hidden h-14 w-14 items-center justify-center rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.12)] md:flex lg:h-[76px] lg:w-[76px] ${b.position} ${b.colors}`}
            style={{
              animation: `badge-float 6s ease-in-out ${b.delay} infinite`,
            }}
          >
            {b.icon}
          </div>
        ))}

        <div className="relative mx-auto max-w-[1240px]">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-[#14301f] sm:text-5xl lg:text-7xl">
              Apply for a Bulb business account
            </h1>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[#5b625d] sm:mt-6 sm:text-lg lg:max-w-lg lg:text-xl">
              Tell us about your business. We read every application and match
              you with an account manager.
            </p>
          </div>

          {/* Form card */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 max-w-[780px] rounded-[28px] border border-black/10 bg-white p-5 sm:mt-12 sm:rounded-[36px] sm:p-8 lg:mt-16 lg:rounded-[44px] lg:p-10"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Your name"
                name="name"
                required
                autoComplete="name"
              />
              <Field
                label="Work email"
                name="email"
                type="email"
                required
                autoComplete="email"
              />
              <Field
                label="Company"
                name="company"
                required
                autoComplete="organization"
              />
              <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#1f3a2d] px-7 py-3.5 text-lg font-medium text-white transition hover:bg-[#162b21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f3a2d] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === "loading" ? "Submitting…" : "Apply now"}
                {status !== "loading" && (
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                )}
              </button>

              <p className="text-base text-[#5b625d]" aria-live="polite">
                {status === "success" &&
                  "Thanks! We'll review your application and be in touch."}
                {status === "error" &&
                  "Something went wrong. Please try again."}
              </p>
            </div>
          </form>
        </div>
      </section>

      <NewsLetterBanner />
    </>
  );
}
