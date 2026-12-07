"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../assets/logo.png";
import { useRouter } from "next/navigation";

const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/pricing" },
  { label: "Support", href: "/support" },
];

const AUDIENCES = ["Business", "Developers"] as const;
type Audience = (typeof AUDIENCES)[number];

function AudienceToggle({
  value,
  onChange,
  className = "",
}: {
  value: Audience;
  onChange: (v: Audience) => void;
  className?: string;
}) {
  const router = useRouter();

  return (
    <div
      role="tablist"
      aria-label="Audience"
      className={`items-center rounded-full border border-black/5 bg-white-1 p-1.5 ${className}`}
    >
      {AUDIENCES.map((item) => {
        const active = item === value;
        return (
          <button
            key={item}
            role="tab"
            aria-selected={active}
            onClick={() => {
              router.push(`/${item.toLocaleLowerCase()}`);
              onChange(item);
            }}
            className={`rounded-full px-3 py-1 sm:px-5 sm:py-2 text-[14px] font-semibold transition-colors cursor-pointer ${
              active
                ? "bg-white text-deep-green shadow-sm"
                : "text-gray-1 hover:text-deep-green"
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [audience, setAudience] = useState<Audience>("Business");

  // Close the mobile menu with Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close the mobile menu if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white">
        <div className="mx-auto flex h-[72px] items-center justify-between px-5 sm:px-6 lg:h-[80px] lg:px-20">
          {/* Left: logo + audience toggle */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
            >
              <Image
                src={logo}
                alt="Bulb logo"
                className="h-8 w-auto sm:h-10"
              />
            </Link>

            <AudienceToggle
              value={audience}
              onChange={setAudience}
              className="hidden md:inline-flex"
            />
          </div>

          {/* Right: desktop nav */}
          <nav
            aria-label="Main"
            className="hidden items-center gap-8 lg:flex xl:gap-10"
          >
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[14px] font-medium text-deep-green transition-opacity hover:opacity-70"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="rounded-xl border border-black/10 bg-white px-5 py-2.5 text-[14px] font-medium text-deep-green transition hover:bg-gray-50"
              >
                Log in
              </Link>
              <Link
                href="/apply"
                className="rounded-xl bg-deep-green px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-deep-green"
              >
                Apply now
              </Link>
            </div>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white text-deep-green lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className="h-6 w-6"
              aria-hidden
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`grid transition-[grid-template-rows] duration-300 lg:hidden ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="mx-auto max-w-[1240px] border-t border-black/10 px-4 pb-6 pt-4 sm:px-6">
              <AudienceToggle
                value={audience}
                onChange={setAudience}
                className="mb-4 flex w-full md:hidden [&>button]:flex-1"
              />

              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-black/5 py-3.5 text-[14px] font-medium text-deep-green"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-xl border border-black/10 bg-white px-5 py-3 text-center text-[14px] font-medium text-deep-green"
                >
                  Log in
                </Link>
                <Link
                  href="/apply"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-xl bg-deep-green px-5 py-3 text-center text-[14px] font-medium text-white"
                >
                  Apply now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer so page content isn't hidden under the fixed navbar */}
      <div aria-hidden className="h-[72px] lg:h-[80px]" />
    </>
  );
};

export default Navbar;
