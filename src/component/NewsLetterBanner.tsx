"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

 const NewsLetterBanner = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    // try {
    //   // TODO: replace with your real endpoint
    //   const res = await fetch("/api/subscribe", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ email }),
    //   });
    //   if (!res.ok) throw new Error("Request failed");
    //   setStatus("success");
    //   setEmail("");
    // } catch {
    //   setStatus("error");
    // }
  }

  return (
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
      <div className="mx-auto flex flex-col gap-8 rounded-[32px] bg-light-green px-6 py-10 sm:rounded-[40px] sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:rounded-[48px] lg:px-12 lg:py-14">
        {/* Heading */}
        <h2 className="text-[30px] font-semibold leading-[1.1] tracking-tight text-deep-green sm:text-[30px] lg:text-[40px]">
          News for partners, about once a month.
        </h2>

        {/* Form */}
        <div className="w-full lg:max-w-[520px]">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 rounded-[10px] bg-white px-3 py-2 sm:flex-row sm:items-center"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Work email
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work email"
              autoComplete="email"
              className="min-w-0 flex-1 bg-transparent outline-0 border-0 text-[14px] text-deep-green placeholder:text-gray-400"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-xl bg-deep-green px-4 py-2 text-[14px] font-medium text-white transition hover:bg-deep-green focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-green focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? "Signing up…" : "Sign up"}
            </button>
          </form>

          <p
            className="mt-2 px-1 text-base text-black text-[13px]"
            aria-live="polite"
          >
            {status === "success"
              ? "Thanks! You're on the list."
              : status === "error"
              ? "Something went wrong. Please try again."
              : "We'll only email you about Bulb. Unsubscribe any time."}
          </p>
        </div>
      </div>
    </section>
  );
}

export default NewsLetterBanner;