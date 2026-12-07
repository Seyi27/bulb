import React from "react";
import NewsLetterBanner from "./NewsLetterBanner";
import ValuesSection from "./ValuesSection";
import Image from "next/image";
import aboutImg from "../assets/about-img.png"

const AboutContent = () => {
  return (
    <>
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
        <div className="mx-auto grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12 xl:gap-20">
          {/* Text */}
          <div>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight text-[#14301f] sm:text-5xl lg:text-6xl xl:text-[68px]">
              We started Bulb because bills shouldn&rsquo;t be this hard to sell
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5b625d] sm:mt-8 sm:text-lg lg:text-xl lg:leading-[1.7]">
              Every day, people across Nigeria buy airtime, top up data and buy
              light, often through a business they trust on their street or in
              their app. Those businesses shouldn&rsquo;t need ten integrations
              and ten wallets to serve them. Bulb gives them one, with a team
              that picks up the phone. We&rsquo;re the team behind Lantern.
            </p>
          </div>

          {/* Arched image */}
          <div className="mx-auto w-full max-w-sm sm:max-w-md lg:mx-0 lg:max-w-none lg:justify-self-end">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-tl-[999px] rounded-tr-[999px] rounded-bl-[32px] rounded-br-[16px] bg-[#e9efe9] sm:rounded-bl-[40px]">
              {/* Replace with your attached image, placed in /public */}
              <Image
                src={aboutImg}
                alt="Smiling team member at a desk in a bright, plant-filled office"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <ValuesSection />
      <NewsLetterBanner />
    </>
  );
};

export default AboutContent;
