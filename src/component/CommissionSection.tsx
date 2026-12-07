import Link from "next/link";

export default function CommissionSection() {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-20 lg:py-20">
      <div className="mx-auto max-w-[880px]">
        {/* Example card */}
        <div className="rounded-[28px] border border-[#e1efaa] bg-[#f1f9cd] p-6 sm:rounded-[36px] sm:p-10 lg:rounded-[44px] lg:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#2f5d46] sm:text-base">
            How commission works
          </p>

          <p className="mt-6 text-xl font-medium leading-snug tracking-tight text-[#14301f] sm:mt-8 sm:text-2xl lg:text-[34px] lg:leading-[1.3]">
            Sell ₦5,000 of electricity at 2% and we debit ₦4,900. You keep
            ₦100. Some products have a cap per payment, which you&rsquo;ll see
            on your rate card.
          </p>

          {/* Split bar */}
          <div
            className="mt-8 flex h-14 w-full overflow-hidden rounded-2xl sm:mt-10 sm:h-16 sm:rounded-[28px] lg:h-[68px]"
            role="img"
            aria-label="Of ₦5,000, ₦4,900 is debited and ₦100 is your commission"
          >
            <div className="flex flex-1 items-center bg-[#1f3a2d] px-5 text-lg font-semibold text-white sm:px-8 sm:text-xl">
              ₦4,900
            </div>
            <div className="flex w-[26%] min-w-[84px] items-center justify-center bg-[#d2eb7b] px-3 text-lg font-semibold text-[#14301f] sm:w-[16%] sm:text-xl lg:w-[13%]">
              ₦100
            </div>
          </div>
        </div>

        {/* Footer text + CTA */}
        <div className="mt-8 text-center sm:mt-10">
          <p className="text-base text-[#5b625d] sm:text-lg lg:text-xl">
            Your account manager shares your exact rates during onboarding.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1f3a2d] px-7 py-3.5 text-lg font-medium text-white transition hover:bg-[#162b21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f3a2d] focus-visible:ring-offset-2 sm:mt-10 sm:w-auto"
          >
            Talk to us about rates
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
      </div>
    </section>
  );
}