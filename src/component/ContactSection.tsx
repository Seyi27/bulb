"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import contactImg from "../assets/contact-img.png";
import { Field } from "./Field";

const TOPICS = [
  "Partnership",
  "Integration",
  "Support",
  "Something else",
] as const;
type Topic = (typeof TOPICS)[number];
type Status = "idle" | "loading" | "success" | "error";

const ContactSection = () => {
  const [topic, setTopic] = useState<Topic>("Partnership");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("loading");
    try {
      // TODO: replace with your real endpoint
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, topic }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
      setTopic("Partnership");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="w-full bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-20 lg:py-20">
      <div className="mx-auto grid items-start gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        {/* Left: heading, copy, image */}
        <div>
          <h1 className="text-5xl font-semibold leading-none tracking-tight text-deep-green sm:text-6xl lg:text-7xl xl:text-8xl">
            Talk to us
          </h1>
          <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-gray-1 sm:mt-8 lg:leading-[1.55]">
            Questions about rates, products or getting set up? Send a message
            and we&rsquo;ll get back to you within one business day.
          </p>

          <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-[28px] sm:mt-10 sm:rounded-[36px] lg:aspect-[4/3.1]">
            {/* Replace with your attached image, placed in /public */}
            <Image
              src={contactImg}
              alt="Bright modern office reception"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Right: form card */}
        <form
          onSubmit={handleSubmit}
          className="rounded-[28px] border border-black/5 bg-white p-5 shadow-[0_1px_0_rgba(0,0,0,0.02)] sm:rounded-[36px] sm:p-8 lg:rounded-[44px] "
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name" name="name" required autoComplete="name" />
            <Field
              label="Work email"
              name="email"
              type="email"
              required
              autoComplete="email"
            />
            <Field label="Company" name="company" autoComplete="organization" />
            <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
          </div>

          {/* Topic chips */}
          <fieldset className="mt-8">
            <legend className="text-lg font-semibold text-deep-green">
              What&rsquo;s it about?
            </legend>
            <div className="mt-4 flex flex-wrap gap-3" role="radiogroup">
              {TOPICS.map((t) => {
                const active = t === topic;
                return (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setTopic(t)}
                    className={`rounded-full border px-4 py-2 text-base font-medium transition sm:px-6 sm:text-[16px] cursor-pointer ${
                      active
                        ? "border-deep-green bg-deep-green text-white"
                        : "border-black/10 bg-white text-deep-green hover:border-deep-green/50"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Message */}
          <div className="mt-8">
            <label
              htmlFor="message"
              className="text-lg font-semibold text-deep-green"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className="mt-4 block w-full resize-y rounded-2xl border border-black/10 bg-white px-4 py-3 text-lg text-deep-green transition focus:border-deep-green focus:outline-none focus:ring-2 focus:ring-deep-green/15 sm:px-5 sm:py-4"
            />
          </div>

          {/* Submit */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex w-full items-center justify-center gap-3 rounded-[10px] cursor-pointer bg-deep-green px-6 py-2 text-[16px] font-medium text-white transition hover:bg-deep-green focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-green focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === "loading" ? "Sending…" : "Send"}
              {status !== "loading" && (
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
              )}
            </button>

            <p className="text-base text-gray-1" aria-live="polite">
              {status === "success" &&
                "Thanks! We'll be in touch within one business day."}
              {status === "error" && "Something went wrong. Please try again."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
