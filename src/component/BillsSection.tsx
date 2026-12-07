import Image from "next/image";
import Link from "next/link";
import orbitVisual from "../assets/bills-orbit.png";

export default function BillsSection() {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-20">
      <div className="mx-auto grid items-center gap-10 rounded-[28px] bg-[#172E22] p-6 sm:rounded-[40px] sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:p-16 xl:p-20">
        {/* Text column */}
        <div className="order-1">
          <h2 className="text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl">
            The bills Nigerians pay every week
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B7CDBE] sm:text-lg lg:text-xl">
            Light, data, airtime, internet, TV and exam PINs. All from one
            wallet, with one set of reports.
          </p>

          <Link
            href={"/products"}
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-base font-medium text-[#172E22] transition hover:bg-white/90 sm:w-auto sm:text-lg"
          >
            See all products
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
        </div>

        {/* Visual column */}
        <div className="order-2">
          <Image
            src={orbitVisual}
            alt="Icons for electricity, data, airtime, TV, education and internet orbiting a central bulb"
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="mx-auto h-auto w-full max-w-sm sm:max-w-md lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
