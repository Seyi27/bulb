import Image from "next/image";

// Laptop + phone mockup exported as ONE image (PNG/WebP with a transparent
// background works best). Adjust the path to wherever you save it.
import dashboardVisual from "../assets/dashboard-showcase.png";

export default function DashboardShowcase() {
  return (
    <section className="overflow-hidden bg-white px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-medium leading-[1.05] tracking-tight text-[#1B3326] sm:text-5xl lg:text-6xl ">
          This is what your day looks like on Bulb.
        </h2>

        <div className="mx-auto mt-8 max-w-6xl sm:mt-12 lg:mt-16">
          <Image
            src={dashboardVisual}
            alt="Bulb dashboard on a laptop with a payment receipt on a phone"
            priority
            placeholder="blur"
            sizes="(min-width: 1280px) 1152px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
