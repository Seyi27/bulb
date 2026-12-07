import Image from "next/image";
import productHeroImg from "../assets/product-hero-img.png"

export default function ProductsHero() {
  return (
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
      <div className="mx-auto grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12 xl:gap-20">
        {/* Text */}
        <div>
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-tight text-[#14301f] sm:text-6xl lg:text-7xl xl:text-[84px]">
            Everything your customers pay for
          </h2>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#5b625d] sm:mt-8 sm:text-lg lg:text-xl lg:leading-[1.7]">
            Turn on the categories you want. Your rates show next to each one
            in your portal.
          </p>
        </div>

        {/* Arched image */}
        <div className="mx-auto w-full max-w-sm sm:max-w-md lg:mx-0 lg:max-w-none lg:justify-self-end">
          <div className="relative aspect-square w-full overflow-hidden rounded-tl-[999px] rounded-tr-[999px] rounded-bl-[32px] rounded-br-[32px] bg-[#e9efe9] sm:rounded-bl-[40px] sm:rounded-br-[40px]">
            {/* Replace with your attached image, placed in /public */}
            <Image
              src={productHeroImg}
              alt="Street vendor under a yellow mobile money umbrella"
              fill
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}