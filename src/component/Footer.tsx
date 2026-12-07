import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import logo_light from "../assets/logo-light.png";
import {
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsTiktok,
  BsTwitterX,
} from "react-icons/bs";

const LINK_GROUPS = [
  {
    title: "Businesses",
    links: [
      { label: "Apply now", href: "/apply" },
      { label: "Products", href: "/products" },
      { label: "Pricing", href: "/pricing" },
      { label: "Bulk payments", href: "/bulk-payments" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "API docs", href: "/docs" },
      { label: "Sandbox", href: "/sandbox" },
      { label: "Webhooks", href: "/webhooks" },
      { label: "System status", href: "/status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact us", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Data processing", href: "/data-processing" },
    ],
  },
];

const SOCIALS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: <BsFacebook />,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com",
    icon: <BsTwitterX />,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: <BsInstagram />,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: <BsLinkedin />,
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    icon: <BsTiktok />,
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      <div className="relative overflow-hidden rounded-t-[32px] bg-green-2 text-green-1 sm:rounded-t-[40px] lg:rounded-t-[56px]">
        <div className="mx-auto px-5 pb-8 pt-14 sm:px-6 sm:pt-16 lg:px-20 lg:pt-24">
          {/* Top grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-[1.7fr_repeat(4,1fr)_1.1fr] lg:gap-x-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <Link href="/" aria-label="Bulb by Lantern, home">
                <Image
                  src={logo_light}
                  alt="Bulb logo"
                  className="h-8 w-auto sm:h-15"
                />
              </Link>

              <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-green-1 lg:max-w-[22rem]">
                Bills for every business. Bulb is a business line of Lantern.
              </p>
            </div>

            {/* Link columns */}
            {LINK_GROUPS.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h3 className="text-[14px] font-semibold text-white">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-4">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[14px] text-green-1 transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Socials */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <h3 className="text-[14px] font-semibold text-white">
                Follow us
              </h3>
              <ul className="mt-5 flex flex-wrap gap-3">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-light-green hover:text-light-green sm:h-[52px] sm:w-[52px]"
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider + copyright */}
          <div className="mt-14 border-t border-white/10 pt-8 text-center sm:mt-16 lg:mt-20">
            <p className="text-base text-green-1">
              &copy; {new Date().getFullYear()} Bulb.
            </p>
          </div>
        </div>

        {/* Giant faded wordmark */}
        <div
          aria-hidden
          className="pointer-events-none relative mt-8 flex h-[16vw] select-none justify-center overflow-hidden sm:mt-10 lg:h-[14vw] lg:max-h-[240px]"
        >
          <span className="translate-y-[6%] text-[30vw] font-extrabold leading-[0.8] tracking-tighter text-green-3 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)] lg:text-[22vw] xl:text-[300px]">
            Bulb
          </span>
        </div>
      </div>
    </footer>
  );
}
