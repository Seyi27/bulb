import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

/**
 * "Lights out" 404 / empty-state section.
 * The bulb + glow pulse slowly between 100% and 35% opacity,
 * so it dims but never fully disappears before brightening again.
 */
export default function LightsOut() {
  return (
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
      {/* Keyframes live here so no tailwind.config changes are needed */}
      <style>{`
        @keyframes bulb-pulse {
          0%, 100% { opacity: 1; }
          50%      { opacity: 0.35; }
        }
        @media (prefers-reduced-motion: reduce) {
          .bulb-pulse { animation: none !important; }
        }
      `}</style>

      <div className="relative mx-auto flex min-h-[480px] flex-col items-center justify-center overflow-hidden rounded-[32px] bg-[#0d1a12] px-6 py-20 text-center sm:min-h-[560px] sm:rounded-[40px] lg:min-h-[640px] lg:rounded-[56px]">
        {/* Hanging cord */}
        <div className="absolute left-1/2 top-0 h-16 w-px -translate-x-1/2 bg-white/10 sm:h-20" />

        {/* Bulb + glow */}
        <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
          {/* Glow */}
          <div
            aria-hidden
            className="bulb-pulse pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(210,235,123,0.35)_0%,rgba(210,235,123,0.12)_40%,transparent_70%)] sm:h-[460px] sm:w-[460px] lg:h-[560px] lg:w-[560px]"
            style={{ animation: "bulb-pulse 4s ease-in-out infinite" }}
          />

          {/* Bulb icon */}
          <svg
            aria-hidden
            viewBox="0 0 64 76"
            fill="none"
            stroke="#d2eb7b"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="bulb-pulse relative h-24 w-auto sm:h-28 lg:h-32"
            style={{ animation: "bulb-pulse 4s ease-in-out infinite" }}
          >
            <path d="M20 46C12 40 8 34 8 27a24 24 0 0 1 48 0c0 7-4 13-12 19-2 1.5-3 4-3 7H23c0-3-1-5.5-3-7Z" />
            <path d="M25 66h14" />
          </svg>
        </div>

        {/* Heading */}
        <h1 className="relative mt-6 max-w-4xl text-3xl font-semibold leading-[1.05] tracking-tight text-white sm:mt-8 sm:text-4xl lg:text-5xl">
          Lights out on this page.
        </h1>

        {/* Actions */}
        <div className="relative mt-8 flex w-full flex-col items-center gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-light-green px-5 py-3 text-[14px] font-medium text-deep-green transition hover:bg-[#c3e060] sm:w-auto"
          >
            Go home
            <BsArrowRight className="h-5 w-5" />
          </Link>

          <Link
            href="/docs"
            className="inline-flex w-full items-center justify-center rounded-xl bg-white px-5 py-3 text-[14px] font-medium text-deep-green transition hover:bg-gray-100 sm:w-auto"
          >
            Read the docs
          </Link>
        </div>
      </div>
    </section>
  );
}