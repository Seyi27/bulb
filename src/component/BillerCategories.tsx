import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import productImg1 from "../assets/product-img-1.png"
import productImg2 from "../assets/product-img-2.png"
import productImg3 from "../assets/product-img-3.png"
import productImg4 from "../assets/product-img-4.png"
import productImg5 from "../assets/product-img-5.png"
import productImg6 from "../assets/product-img-6.png"

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-6 w-6",
  "aria-hidden": true,
};

type Biller = {
  title: string;
  body: string;
  note?: string;
  /** Put images in /public/billers. Leave out for the dark "visual" card. */
  image?: StaticImageData;
  alt?: string;
  icon: ReactNode;
};

const BILLERS: Biller[] = [
  {
    title: "Airtime and data",
    body: "MTN, Airtel, Glo and 9mobile airtime and data. Bundle prices update on their own.",
    note: "We tell you by webhook when a plan price changes.",
    image: productImg1,
    alt: "Girl using a phone beside a fence",
    icon: (
      <svg {...iconProps}>
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18.5h2" />
      </svg>
    ),
  },
  {
    title: "Electricity",
    body: "Prepaid tokens and postpaid bills for distribution companies across Nigeria. We check the meter and show the customer’s name first.",
    note: "Minimum ₦1,100. The token comes back with the payment.",
    image: productImg2,
    alt: "Prepaid electricity meter on a wall",
    icon: (
      <svg {...iconProps}>
        <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />
      </svg>
    ),
  },
  {
    title: "Internet",
    body: "Renew Spectranet, Smile, Swift and more.",
    image: productImg3,
    alt: "Wi-Fi router next to a television",
    icon: (
      <svg {...iconProps}>
        <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a10 10 0 0 1 13 0M8.5 16a6 6 0 0 1 7 0" />
        <circle cx="12" cy="19.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "TV",
    body: "Renew DStv, GOtv, Startimes and Showmax. We confirm the smartcard and current package.",
    image: productImg4,
    alt: "Family relaxing together on a couch",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 3l4 4 4-4" />
      </svg>
    ),
  },
  {
    title: "Exam PINs",
    body: "WAEC and JAMB PINs sent back straight away.",
    note: "PINs stay in your payment history.",
    image: productImg5,
    alt: "Student in a school uniform",
    icon: (
      <svg {...iconProps}>
        <path d="m2 9 10-5 10 5-10 5L2 9Z" />
        <path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" />
      </svg>
    ),
  },
  {
    title: "Betting",
    body: "Fund customer accounts on licensed platforms.",
    note: "Only after approval, for businesses serving adults.",
    icon: (
      <svg {...iconProps} className="h-8 w-8 sm:h-9 sm:w-9">
        <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
        <path d="M8 6H5v1.5A3 3 0 0 0 8 10.5M16 6h3v1.5a3 3 0 0 1-3 3M12 13v4M8.5 20h7M10 17h4" />
      </svg>
    ),
  },
  {
    title: "Bulk payments",
    body: "Upload a file and pay hundreds of bills at once.",
    note: "Every row gets its own result.",
    image: productImg6,
    alt: "Woman reviewing documents beside a laptop",
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
      </svg>
    ),
  },
];

export default function BillerCategories() {
  return (
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
      <ul className="mx-auto grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {BILLERS.map((b) => (
          <li
            key={b.title}
            className="group flex flex-col overflow-hidden rounded-[28px] border border-black/10 bg-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#b7d3c3] hover:shadow-[0_18px_40px_rgba(20,48,31,0.10)] sm:rounded-[36px]"
          >
            {/* Media */}
            <div className="relative aspect-[1.65/1] w-full overflow-hidden">
              {b.image ? (
                <>
                  <Image
                    src={b.image}
                    alt={b.alt ?? ""}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden
                    className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#14301f] transition-colors duration-300 group-hover:bg-[#d2eb7b] sm:left-5 sm:top-5 sm:h-14 sm:w-14"
                  >
                    {b.icon}
                  </span>
                </>
              ) : (
                <div
                  aria-hidden
                  className="flex h-full w-full items-center justify-center bg-[#172f22]"
                >
                  <div className="relative flex aspect-square h-[88%] items-center justify-center">
                    <span className="absolute inset-0 rounded-full border border-dashed border-[#2f5a45]" />
                    <span className="absolute inset-[16%] rounded-full border border-dashed border-[#2f5a45]" />
                    <span className="relative flex h-[34%] w-[34%] items-center justify-center rounded-full bg-[#d2eb7b] text-[#14301f] transition-transform duration-300 group-hover:scale-105">
                      {b.icon}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Body */}
            <div className="flex-1 p-5 sm:p-7">
              <h3 className="text-xl font-semibold tracking-tight text-[#14301f] sm:text-2xl">
                {b.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#5b625d] sm:text-lg">
                {b.body}
              </p>

              {b.note && (
                <p className="mt-5 flex items-start gap-3 border-t border-dashed border-black/15 pt-4 text-sm leading-snug text-[#5b625d] sm:text-base">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2f6b4f"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                  <span>{b.note}</span>
                </p>
              )}
            </div>
          </li>
        ))}

        {/* Request a biller CTA */}
        <li className="flex min-h-[260px] flex-col justify-between gap-10 rounded-[28px] bg-[#d2eb7b] p-6 sm:rounded-[36px] sm:p-10 md:col-span-2 lg:col-span-2 lg:p-12">
          <h3 className="max-w-xl text-3xl font-semibold leading-[1.1] tracking-tight text-[#14301f] sm:text-4xl lg:text-[44px]">
            Can&rsquo;t find a biller you need? Tell us and we&rsquo;ll look
            into adding it.
          </h3>

          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2.5 self-start rounded-xl bg-[#1f3a2d] px-6 py-3.5 text-lg font-medium text-white transition hover:bg-[#162b21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f3a2d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#d2eb7b] sm:w-auto"
          >
            Request a biller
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
        </li>
      </ul>
    </section>
  );
}