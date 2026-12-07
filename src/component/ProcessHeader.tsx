import Image from "next/image";
import howItWorksImg from "../assets/how-it-works-img.png"

export default function ProcessHeader() {
  return (
    <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-tight text-[#14301f] sm:text-6xl lg:text-7xl xl:text-[88px]">
            From application to your first live payment
          </h2>
          <p className="mt-5 text-base text-[#5b625d] sm:mt-6 sm:text-lg lg:text-xl">
            Eight steps, one account manager the whole way.
          </p>
        </div>

        {/* Image */}
        <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-[28px] sm:mt-14 sm:aspect-[16/9] sm:rounded-[36px] lg:mt-20 lg:aspect-[2/1] lg:rounded-[44px]">
          {/* Replace with your attached image, placed in /public */}
          <Image
            src={howItWorksImg}
            alt="Two colleagues discussing work at a desk with a laptop"
            fill
            sizes="(min-width: 1280px) 1240px, 100vw"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>
    </section>
  );
}