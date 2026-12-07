import Image from "next/image";
import Link from "next/link";
import heroVisual from "../assets/billerImage.png";

export default function BillHero() {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-20">
      <div className="mx-auto grid items-center gap-10 rounded-[28px] bg-[#D0EA7A] p-6 sm:rounded-[40px] sm:p-10 lg:grid-cols-2 lg:gap-10">
        {/* Text column (first on mobile, right on desktop) */}
        <div className="order-1 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1B3326] sm:text-sm">
            Your bill business, in one place
          </p>

          <h1 className="mt-4 text-4xl font-medium leading-[1.05] tracking-tight text-[#1B3326] sm:text-5xl md:text-6xl xl:text-7xl">
            Know what you sold today, and what you earned.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#1B3326]/90 sm:text-lg lg:text-xl">
            Payments show up as they happen. Download any receipt. Pull your
            statement at month end without emailing anyone.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={"/apply"}
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#1B3326] px-7 py-4 text-base font-medium text-white transition hover:bg-[#12261B] sm:text-lg"
            >
              Apply now
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <Link
              href={"/"}
              className="inline-flex items-center justify-center rounded-xl border border-white/60 bg-white px-7 py-4 text-base font-medium text-[#1B3326] transition hover:bg-white/80 sm:text-lg"
            >
              It&apos;s free to sign up
            </Link>
          </div>
        </div>

        {/* Visual column (second on mobile, left on desktop) */}
        <div className="order-2 lg:order-1">
          <Image
            src={heroVisual}
            alt="Hands holding a POS terminal, with a receipt showing an electricity token sent"
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="mx-auto h-auto w-full max-w-xl lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
