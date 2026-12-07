"use client";

import { useState } from "react";
import bulbLightGreen from "../assets/bulb-light-green.png";
import Image from "next/image";
import NewsLetterBanner from "./NewsLetterBanner";

// TODO: replace the placeholder answers (all except the first) with your real copy
const FAQS = [
  {
    q: "Who can use Bulb?",
    a: "Registered businesses in Nigeria. That includes fintechs, agent networks, banks, online platforms, shops and resellers. We verify every business before it goes live.",
  },
  {
    q: "Do I need a developer?",
    a: "No. You can pay bills from the business portal, one at a time or in bulk from a spreadsheet. If you do have developers, they can use the API.",
  },
  {
    q: "How do I earn?",
    a: "Your commission comes off the price of each payment, so you keep it straight away.",
  },
  {
    q: "How do I add money?",
    a: "Transfer to your Bulb account number. It actually shows in your wallet within minutes.",
  },
  {
    q: "What if a payment fails?",
    a: "You get the full amount back in your wallet, and we let you know.",
  },
  {
    q: "How long until I'm live?",
    a: "It depends mostly on documents and testing. Many businesses are live within [x] days.",
  },
  {
    q: "Can I test first?",
    a: "Yes. You get a sandbox with ₦1,000,000 test money as soon as you sign the document.",
  },
  {
    q: "How do i know when to top up?",
    a: "Set the balance you want to be warned at, and we'll tell you the moment you reach it.",
  },
  {
    q: "Is my account safe?",
    a: "Everyone signs in with a code from an authenticator app, sessions end after 5 minutesof inactivity, and you can cancel API keys any time.",
  },
];

const FaqsSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <section className="w-full bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-20 lg:py-20">
        <div className="mx-auto grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-12 xl:gap-20">
          {/* Left: heading + icon */}
          <div className="flex items-center justify-between lg:sticky lg:top-28 lg:block lg:self-start">
            <h2 className="text-6xl font-semibold leading-none tracking-tight text-deep-green sm:text-7xl lg:text-8xl">
              FAQ
            </h2>
            <Image
              src={bulbLightGreen}
              alt="Bulb logo"
              className="h-8 w-auto sm:h-25 mt-3"
            />
          </div>

          {/* Right: accordion */}
          <ul className="border-t border-black/10">
            {FAQS.map((item, i) => {
              const open = openIndex === i;
              const panelId = `faq-panel-${i}`;
              const buttonId = `faq-button-${i}`;

              return (
                <li key={item.q} className="border-b border-black/10">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-green/30 sm:py-8 lg:py-10"
                    >
                      <span className="text-xl font-semibold text-deep-green sm:text-2xl lg:leading-tight">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-deep-green transition-colors sm:h-12 sm:w-12 ${
                          open ? "bg-light-green" : "bg-white-1"
                        }`}
                      >
                        <svg
                          aria-hidden
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          className="h-5 w-5"
                        >
                          <path d="M5 12h14" />
                          <path
                            d="M12 5v14"
                            className={`origin-center transition-transform duration-300 ${
                              open ? "scale-y-0" : "scale-y-100"
                            }`}
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pb-6 pr-12 text-base leading-relaxed text-gray-1 sm:pb-8 sm:text-lg lg:pb-10 lg:text-xl lg:leading-[1.7]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <NewsLetterBanner />
    </div>
  );
};

export default FaqsSection;
