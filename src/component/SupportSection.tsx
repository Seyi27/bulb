import Image from "next/image";
import Link from "next/link";
import supportAvatar from "../assets/support-avatar.png"

// TODO: replace these placeholders with your real details
const SUPPORT_PHONE = "[support number]";
const SUPPORT_EMAIL = "[support email]";
const AGENT_NAME = "[Name]";

const CONTACT_ITEMS: {
  prefix?: string;
  value: string;
  href: string;
}[] = [
  { prefix: "Call:", value: SUPPORT_PHONE, href: "#" },
  { prefix: "WhatsApp:", value: SUPPORT_PHONE, href: "#" },
  { prefix: "Email:", value: SUPPORT_EMAIL, href: "#" },
  { value: "Check the status page any time", href: "/status" },
];

function CheckIcon() {
  return (
    <span
      aria-hidden
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d2eb7b] text-[#14301f] sm:h-10 sm:w-10"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 sm:h-5 sm:w-5"
      >
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

export default function SupportSection() {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-20">
      <div className="mx-auto grid items-center gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
        {/* Text */}
        <div>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2 text-base font-medium text-[#14301f] sm:px-5 sm:text-lg">
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#b9e04a]" />
            Support
          </span>

          <h2 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-[#14301f] sm:mt-8 sm:text-6xl">
            Something wrong? Call us.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5b625d] sm:mt-6 sm:text-lg lg:leading-[1.65]">
            When a customer is waiting for their token, you don&rsquo;t want a
            ticket number. Reach us directly and we&rsquo;ll look into it with
            you.
          </p>

          <ul className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
            {CONTACT_ITEMS.map((item) => (
              <li key={item.value + (item.prefix ?? "")} className="flex items-center gap-4">
                <CheckIcon />
                <p className="text-lg text-[#14301f]">
                  {item.prefix && <span>{item.prefix} </span>}
                  <Link
                    href={item.href}
                    className="font-semibold text-[#2f6b4f] underline-offset-4 hover:underline"
                  >
                    {item.value}
                  </Link>
                </p>
              </li>
            ))}
          </ul>

          <Link
            href="/support"
            className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1f3a2d] px-7 py-3.5 text-lg font-medium text-white transition hover:bg-[#162b21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f3a2d] focus-visible:ring-offset-2 sm:mt-10 sm:w-auto"
          >
            Contact support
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

        {/* Circular photo + caption */}
        <figure className="mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-none">
          <div className="relative aspect-square w-full overflow-hidden rounded-full bg-[#e9efe9]">
            {/* Replace with your attached image, placed in /public */}
            <Image
              src={supportAvatar}
              alt="Smiling support agent at her desk with a headset"
              fill
              sizes="(min-width: 1024px) 400px, 360px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-5 text-center text-base font-semibold text-[#14301f] sm:mt-6 sm:text-lg">
            {AGENT_NAME}, from Bulb partner support.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}