import Link from "next/link";

export default function WalletSection() {
  return (
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
      <div className="mx-auto  overflow-hidden rounded-[32px] bg-[#172f22] sm:rounded-[40px] lg:rounded-[56px]">
        <div className="grid items-center gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12 lg:px-16 lg:py-24 xl:px-20">
          {/* Text */}
          <div>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
              One wallet. Your cut comes off every payment.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a9c0b0] sm:mt-8 sm:text-lg lg:text-xl lg:leading-[1.7]">
              Send money to your Bulb account number and it shows up in your
              wallet within minutes. Every payment is debited minus your
              commission, and your receipts show both.
            </p>

            <Link
              href="/apply"
              className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#d2eb7b] px-7 py-3.5 text-lg font-medium text-[#14301f] transition hover:bg-[#c3e060] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d2eb7b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#172f22] sm:mt-10 sm:w-auto"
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
          </div>

          {/* Visual cards */}
          <div className="space-y-4 sm:space-y-5">
            {/* Wallet / progress card */}
            <div
              aria-hidden
              className="rounded-[28px] bg-[#274d3d] p-5 sm:rounded-[36px] sm:p-7 lg:px-8 lg:py-9"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2f5846] text-[#d2eb7b] sm:h-14 sm:w-14">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                >
                  <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5v-8Z" />
                  <path d="M4 8.5 15.5 4v2M16 12.5h2" />
                </svg>
              </span>

              {/* Progress bar with threshold marker */}
              <div className="relative mt-8 sm:mt-10">
                <div className="h-6 w-full rounded-full bg-[#38604f] sm:h-7">
                  <div className="h-full w-[72%] rounded-full bg-[#d2eb7b]" />
                </div>
                <span className="absolute left-[32%] top-1/2 h-12 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f6ecd0] sm:h-14" />
              </div>
            </div>

            {/* Notification card */}
            <div className="flex items-start gap-4 rounded-[28px] bg-[#faebcf] p-5 sm:items-center sm:gap-6 sm:rounded-[36px] sm:p-7 lg:px-8 lg:py-8">
              <span
                aria-hidden
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#b5561b] sm:h-[60px] sm:w-[60px]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 sm:h-7 sm:w-7"
                >
                  <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 1.5h-15L6 16.5Z" />
                  <path d="M10 20.5a2 2 0 0 0 4 0" />
                </svg>
              </span>
              <p className="text-lg font-medium leading-snug text-[#3b2a14] sm:text-xl lg:text-[22px]">
                Tell us the balance you want to top up at. We&rsquo;ll email,
                text and ping your system the moment you hit it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}