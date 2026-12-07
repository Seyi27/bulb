import Image from "next/image";
import Link from "next/link";
import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";

// Put these in /public/avatars
const AVATARS = [
  { src: avatar1, alt: "Smiling customer on a phone call" },
  { src: avatar2, alt: "Shop owner in colourful fabric" },
  { src: avatar3, alt: "Man counting cash" },
];

export default function CtaBanner() {
  return (
    <section className="w-full bg-white px-5 py-10 sm:px-6 lg:px-20">
      <div className="relative mx-auto overflow-hidden rounded-[32px] bg-[#1f3a2d] sm:rounded-[40px] lg:rounded-[56px]">
        {/* Decorative outline circles */}
        <span
          aria-hidden
          className="pointer-events-none absolute left-[-14.5%] top-[-35%] aspect-square w-[42%] rounded-full border border-[#8bb566]/30"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute left-[71%] top-[41%] aspect-square w-[50%] rounded-full border border-[#8bb566]/30"
        />

        <div className="relative flex flex-col items-center px-6 py-14 text-center sm:px-10 lg:px-16 lg:py-15">
          <h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Let&rsquo;s get your first bill paid.
          </h2>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[#a9c0b0] sm:mt-8 sm:max-w-xl sm:text-lg lg:max-w-2xl lg:text-xl lg:leading-[1.6]">
            Apply in about 5 minutes. We&rsquo;ll get back to you within one
            business day.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:gap-4">
            <Link
              href="/apply"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#d2eb7b] px-7 py-3.5 text-lg font-medium text-[#14301f] transition hover:bg-[#c3e060] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d2eb7b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f3a2d]"
            >
              Apply now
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
            </Link>

            <Link
              href="/support"
              className="inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-lg font-medium text-[#14301f] transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f3a2d]"
            >
              Talk to us
            </Link>
          </div>

          {/* Overlapping avatars */}
          <div className="mt-10 flex -space-x-2 sm:mt-14 sm:-space-x-3">
            {AVATARS.map((a) => (
              <span
                key={a.alt}
                className="relative block h-14 w-14 overflow-hidden rounded-full ring-2 ring-[#1f3a2d] sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px]"
              >
                <Image
                  src={a.src}
                  alt={a.alt}
                  fill
                  sizes="72px"
                  className="object-cover"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}