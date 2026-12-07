"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Outfit } from "next/font/google";
import { ArrowRight, Smartphone, Tv, Wifi, Zap } from "lucide-react";
import heroImg1 from "../assets/hero-img-1.png";
import heroImg2 from "../assets/hero-img-2.png";
import heroImg3 from "../assets/hero-img-3.png";

const outfit = Outfit({ subsets: ["latin"], display: "swap" });

// Replace with your own images in /public/images
const slides = [
  { src: heroImg1, alt: "Trader at a market stall selling bills from her phone" },
  { src: heroImg2, alt: "Shop owner selling airtime and data to a customer" },
  { src: heroImg3, alt: "Agent paying an electricity bill on behalf of a customer" },
];

const AUTOPLAY_MS = 5000;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className={`${outfit.className} overflow-hidden bg-white`}>
      <div className="mx-auto grid items-center gap-12 px-5 py-12 sm:px-6 md:py-16 lg:min-h-[720px] lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:px-20">
        {/* Copy */}
        <div className="max-w-2xl">
          <h1 className="text-[2.75rem] font-semibold leading-[1.05] tracking-tighter text-[#1a3a2c] sm:text-6xl lg:text-7xl">
            Sell{" "}
            <span className="text-[#3f7d58] underline decoration-2 underline-offset-[6px] sm:decoration-[3px]">
              every bill
            </span>{" "}
            your customers pay.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#555a56] sm:text-lg md:mt-8 md:text-xl md:leading-[1.7]">
            Airtime, data, electricity, internet, DStv, WAEC and JAMB PINs. Connect to Bulb once,
            sell all of them, and keep a commission on every payment.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
            <Link
              href="/apply"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#1a3a2c] px-6 py-3.5 text-base font-medium text-white transition hover:bg-[#12291f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a3a2c] sm:px-8 sm:py-4"
            >
              Apply now
              <ArrowRight className="size-5" aria-hidden />
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center rounded-xl border border-[#e5e8e3] bg-white px-6 py-3.5 text-base font-medium text-[#1a3a2c] transition hover:bg-[#f0f2ee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a3a2c] sm:px-8 sm:py-4"
            >
              Talk to us
            </Link>
          </div>

          <p className="mt-8 flex items-center gap-3 text-sm text-[#555a56] sm:text-base">
            <span className="size-2.5 shrink-0 rounded-full bg-[#b6e04a]" aria-hidden />
            Free sandbox with ₦1,000,000 test money. No set-up fee.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative mx-auto w-full max-w-[420px] px-6 sm:max-w-[460px] lg:max-w-[480px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Bulb in action"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-[#e5e8e3]">
            {slides.map((slide, i) => (
              <Image
                // key={slide.src}
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 480px, 90vw"
                aria-hidden={i !== active}
                className={`object-cover transition-opacity duration-700 ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 px-3 py-2.5 backdrop-blur sm:bottom-5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === active}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-[#1a3a2c]" : "w-2 bg-[#cfd3cc] hover:bg-[#b3b8b0]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Floating icons */}
          <FloatingIcon className="left-0 top-[12%] bg-[#d3ec7e] text-[#1a3a2c] sm:-left-4 lg:-left-8">
            <Zap />
          </FloatingIcon>
          <FloatingIcon className="right-[14%] top-[-3%] bg-white text-[#1a3a2c] sm:right-[16%]">
            <Wifi />
          </FloatingIcon>
          <FloatingIcon className="right-0 top-[40%] bg-[#1a3a2c] text-[#d3ec7e] sm:-right-3 lg:-right-5">
            <Tv />
          </FloatingIcon>
          <FloatingIcon className="bottom-[14%] left-0 bg-[#fbebc9] text-[#b4531a] sm:-left-4 lg:-left-8">
            <Smartphone />
          </FloatingIcon>
        </div>
      </div>
    </section>
  );
}

function FloatingIcon({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 grid size-14 place-items-center rounded-full shadow-[0_10px_30px_-8px_rgba(26,58,44,0.25)] sm:size-16 lg:size-[72px] [&>svg]:size-6 sm:[&>svg]:size-7 [&>svg]:stroke-[1.5] ${className}`}
    >
      {children}
    </span>
  );
}
