import Image from "next/image";
import Link from "next/link";
import codeImg from "../assets/codeImg.png"

export default function DevelopersHero() {
  return (
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
      <div className="relative mx-auto overflow-hidden rounded-[32px] bg-[#0d1a12] sm:rounded-[40px] lg:rounded-[56px]">
        {/* Faint grid background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:56px_56px] lg:[background-size:80px_80px]"
        />

        <div className="relative grid items-center gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10 lg:px-16 lg:py-20 xl:px-20 xl:py-24">
          {/* Text */}
          <div>
            <h1 className="text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[88px]">
              Bills in your app without the headache
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#a9c0b0] sm:mt-8 sm:text-xl lg:text-2xl lg:leading-[1.6]">
              One API, clear docs, and a sandbox where you can break things
              safely.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
              <Link
                href="/docs"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#d2eb7b] px-6 py-3.5 text-lg font-medium text-[#14301f] transition hover:bg-[#c3e060] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d2eb7b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1a12]"
              >
                Read the docs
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
                href="/sandbox"
                className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-lg font-medium text-[#14301f] transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1a12]"
              >
                Get sandbox keys
              </Link>

              <Link
                href="/status"
                className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-lg font-medium text-[#14301f] transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1a12]"
              >
                System status
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/5 sm:rounded-[36px] lg:aspect-square lg:rounded-[40px]">
            {/* Replace with your attached image, placed in /public */}
            <Image
              src={codeImg}
              alt="Code on a monitor screen"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}