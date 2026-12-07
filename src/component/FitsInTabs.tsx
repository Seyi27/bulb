"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

// Save your five circular-crop photos here (or change the paths).
// The component crops them to a circle, so square images work best.
import apiImg from "../assets/fits-api.png";
import portalImg from "../assets/fits-portal.png";
import bulkImg from "../assets/fits-bulk.png";
import walletImg from "../assets/fits-wallet.png";
import supportImg from "../assets/fits-support.png";

type Tab = {
  id: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  cta: { label: string; href: string };
  image: StaticImageData;
  alt: string;
};

const tabs: Tab[] = [
  {
    id: "api",
    label: "API",
    badge: "For developers",
    title: "Add bills to your app this week.",
    description:
      "Our API is small and predictable. Check the meter, show the price, take the payment, return the token. The sandbox behaves exactly like live, so there are no surprises on launch day.",
    bullets: [
      "Every outcome testable in sandbox",
      "Webhooks the moment a payment lands",
      "Retries never charge twice",
    ],
    cta: { label: "Read the docs", href: "/docs" },
    image: apiImg,
    alt: "Two developers looking at a laptop together",
  },
  {
    id: "portal",
    label: "Business portal",
    badge: "No developers needed",
    title: "Pay bills from your browser.",
    description:
      "Log in, pick the bill, enter the meter or phone number, done. Every receipt and token stays in your history.",
    bullets: [
      "Buy for one customer in seconds",
      "Search any past payment",
      "Add your team with their own logins",
    ],
    cta: { label: "Apply now", href: "/apply" },
    image: portalImg,
    alt: "Smiling woman on a phone call in a cafe",
  },
  {
    id: "bulk",
    label: "Bulk payments",
    badge: "For estates and cooperatives",
    title: "Pay for the whole estate in one go.",
    description:
      "Upload a spreadsheet of meters or phone numbers. We pay every row and send back a file showing what went through.",
    bullets: [
      "Electricity for every flat",
      "Airtime for your staff or agents",
      "A result for every row",
    ],
    cta: { label: "See how it works", href: "/bulk-payments" },
    image: bulkImg,
    alt: "Woman reviewing documents at a desk with a laptop",
  },
  {
    id: "wallet",
    label: "Wallet and commission",
    badge: "Earn as you sell",
    title: "Your commission comes off the price.",
    description:
      "Fund your Bulb wallet by transfer. When you sell ₦5,000 of electricity at 2%, we debit ₦4,900. The ₦100 is yours straight away.",
    bullets: [
      "No waiting for payouts",
      "We alert you before your wallet runs low",
      "Monthly statements for your accountant",
    ],
    cta: { label: "See pricing", href: "/pricing" },
    image: walletImg,
    alt: "Man counting naira notes",
  },
  {
    id: "support",
    label: "Support",
    badge: "We pick up",
    title: "Talk to someone who knows your account.",
    description:
      "You get an account manager from day one, and our support team answers on the phone, WhatsApp and email.",
    bullets: ["Call: [number]", "WhatsApp: [number]", "Email: [support email]"],
    cta: { label: "Contact support", href: "/contact" },
    image: supportImg,
    alt: "Woman talking on the phone",
  },
];

function ArrowRight() {
  return (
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
  );
}

function CheckBadge() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D0EA7A] text-[#1B3326] sm:h-9 sm:w-9">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

export default function FitsInTabs() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <section className="bg-white px-5 py-10 sm:px-6 sm:py-14 lg:px-20 lg:py-20">
      <style>{`
        @keyframes fits-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fits-panel { animation: fits-in 0.4s ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .fits-panel { animation: none; }
        }
      `}</style>

      <div className="mx-auto">
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-medium leading-[1.05] tracking-tight text-[#1B3326] sm:text-5xl lg:text-6xl">
          However you sell, Bulb fits in
        </h2>

        {/* Tabs (scrollable on small screens) */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <div
            role="tablist"
            aria-label="Ways to sell with Bulb"
            className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-black/10 bg-white p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-2 sm:p-2"
          >
            {tabs.map((tab) => {
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium cursor-pointer transition-colors duration-200 sm:px-6 sm:py-3.5 sm:text-base lg:text-[16px] ${
                    selected
                      ? "bg-[#1B3326] text-white"
                      : "text-[#1B3326]/70 hover:text-[#1B3326]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel */}
        <div
          key={active.id}
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="fits-panel mt-8 grid items-center gap-8 rounded-[28px] border border-black/10 bg-white p-6 sm:mt-10 sm:rounded-[40px] sm:p-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12 lg:p-16"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#1B3326] sm:text-base">
              <span className="h-2 w-2 rounded-full bg-[#B7DB4F]" />
              {active.badge}
            </span>

            <h3 className="mt-5 text-3xl font-semibold leading-[1.05] tracking-tight text-[#1B3326] sm:text-5xl lg:text-6xl">
              {active.title}
            </h3>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#1B3326]/70 sm:text-lg lg:text-xl">
              {active.description}
            </p>

            <ul className="mt-7 space-y-4">
              {active.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-4 text-base text-[#1B3326] sm:text-lg lg:text-xl"
                >
                  <CheckBadge />
                  {b}
                </li>
              ))}
            </ul>

            <Link
              href={active.cta.href}
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#1B3326] px-7 py-4 text-base font-medium text-white transition hover:bg-[#12261B] sm:w-auto sm:text-lg"
            >
              {active.cta.label}
              <ArrowRight />
            </Link>
          </div>

          <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-full">
              <Image
                src={active.image}
                alt={active.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
