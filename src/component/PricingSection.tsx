// import Image from "next/image";
// import type { ReactNode } from "react";
// import pricingImg from "../assets/pricing-img.png"

// const iconProps = {
//   viewBox: "0 0 24 24",
//   fill: "none",
//   stroke: "currentColor",
//   strokeWidth: 1.7,
//   strokeLinecap: "round" as const,
//   strokeLinejoin: "round" as const,
//   className: "h-6 w-6 sm:h-7 sm:w-7",
//   "aria-hidden": true,
// };

// const TIERS: {
//   title: string;
//   body: string;
//   featured?: boolean;
//   icon: ReactNode;
// }[] = [
//   {
//     title: "Starter",
//     body: "For shops and resellers starting out. Use the portal, standard rates, help by email and WhatsApp.",
//     icon: (
//       <svg {...iconProps}>
//         <path d="M6 20V4.5A1.5 1.5 0 0 1 7.5 3h7A1.5 1.5 0 0 1 16 4.5V20" />
//         <path d="M16 9h2.5A1.5 1.5 0 0 1 20 10.5V20M4 20h17M9 7.5h4M9 11h4M9 14.5h4" />
//       </svg>
//     ),
//   },
//   {
//     title: "Growth",
//     body: "For fintechs and agent networks. API access, better rates and your own account manager.",
//     featured: true,
//     icon: (
//       <svg {...iconProps}>
//         <path d="m3 17 6-6 4 4 8-8" />
//         <path d="M15 7h6v6" />
//       </svg>
//     ),
//   },
//   {
//     title: "Enterprise",
//     body: "For banks and big platforms. Rates and caps agreed with you, volume tiers and priority support.",
//     icon: (
//       <svg {...iconProps}>
//         <path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 10H5L3 8Z" />
//         <path d="M5 21h14" />
//       </svg>
//     ),
//   },
// ];

// export default function PricingSection() {
//   return (
//     <section className="w-full bg-[#f5f6f3] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
//       <div className="mx-auto max-w-[1240px]">
//         {/* Heading */}
//         <div className="mx-auto max-w-3xl text-center">
//           <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight text-[#14301f] sm:text-6xl lg:text-7xl xl:text-[88px]">
//             You earn on every bill
//           </h2>
//           <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#5b625d] sm:mt-6 sm:text-lg lg:text-xl lg:leading-[1.6]">
//             No set-up fee and no monthly fee. Your commission comes off each
//             payment, and your rates improve as you grow.
//           </p>
//         </div>

//         {/* Tiers */}
//         <ul className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3 lg:mt-24 lg:gap-6">
//           {TIERS.map((t) => (
//             <li
//               key={t.title}
//               className={`rounded-[28px] p-6 sm:rounded-[36px] sm:p-8 lg:rounded-[44px] lg:p-9 ${
//                 t.featured
//                   ? "bg-[#1f3a2d] text-white md:-mt-8 lg:-mt-[72px]"
//                   : "border border-black/10 bg-white text-[#14301f]"
//               }`}
//             >
//               <span
//                 className={`flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16 ${
//                   t.featured
//                     ? "bg-[#d2eb7b] text-[#14301f]"
//                     : "bg-[#e9efe9] text-[#14301f]"
//                 }`}
//               >
//                 {t.icon}
//               </span>

//               <h3
//                 className={`mt-6 text-3xl font-semibold tracking-tight sm:mt-8 sm:text-4xl ${
//                   t.featured ? "text-[#d2eb7b]" : "text-[#14301f]"
//                 }`}
//               >
//                 {t.title}
//               </h3>

//               <p
//                 className={`mt-4 text-base leading-relaxed sm:mt-5 sm:text-lg lg:text-xl lg:leading-[1.65] ${
//                   t.featured ? "text-[#cfe0d3]" : "text-[#5b625d]"
//                 }`}
//               >
//                 {t.body}
//               </p>
//             </li>
//           ))}
//         </ul>

//         {/* Image */}
//         <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-[28px] sm:mt-14 sm:aspect-[16/9] sm:rounded-[36px] lg:mt-16 lg:aspect-[2.6/1] lg:rounded-[44px]">
//           {/* Replace with your attached image, placed in /public */}
//           <Image
//             src={pricingImg}
//             alt="Two business partners in suits talking outdoors"
//             fill
//             sizes="(min-width: 1280px) 1240px, 100vw"
//             className="object-cover object-center"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }




import Image from "next/image";
import type { ReactNode } from "react";
import pricingImg from "../assets/pricing-img.png"

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-6 w-6 sm:h-7 sm:w-7",
  "aria-hidden": true,
};

const TIERS: {
  title: string;
  body: string;
  featured?: boolean;
  icon: ReactNode;
}[] = [
  {
    title: "Starter",
    body: "For shops and resellers starting out. Use the portal, standard rates, help by email and WhatsApp.",
    icon: (
      <svg {...iconProps}>
        <path d="M6 20V4.5A1.5 1.5 0 0 1 7.5 3h7A1.5 1.5 0 0 1 16 4.5V20" />
        <path d="M16 9h2.5A1.5 1.5 0 0 1 20 10.5V20M4 20h17M9 7.5h4M9 11h4M9 14.5h4" />
      </svg>
    ),
  },
  {
    title: "Growth",
    body: "For fintechs and agent networks. API access, better rates and your own account manager.",
    featured: true,
    icon: (
      <svg {...iconProps}>
        <path d="m3 17 6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
  {
    title: "Enterprise",
    body: "For banks and big platforms. Rates and caps agreed with you, volume tiers and priority support.",
    icon: (
      <svg {...iconProps}>
        <path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 10H5L3 8Z" />
        <path d="M5 21h14" />
      </svg>
    ),
  },
];

export default function PricingSection() {
  return (
    <section className="w-full bg-white px-5 py-6 sm:px-6 lg:px-20">
      <div className="mx-auto">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight text-[#14301f] sm:text-6xl lg:text-7xl xl:text-[88px]">
            You earn on every bill
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#5b625d] sm:mt-6 sm:text-lg lg:text-xl lg:leading-[1.6]">
            No set-up fee and no monthly fee. Your commission comes off each
            payment, and your rates improve as you grow.
          </p>
        </div>

        {/* Tiers */}
        <ul className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3 lg:mt-24 lg:gap-6">
          {TIERS.map((t) => (
            <li
              key={t.title}
              className={`group rounded-[28px] p-6 transition-all duration-300 ease-out sm:rounded-[36px] sm:p-8 lg:rounded-[44px] lg:p-9 ${
                t.featured
                  ? "bg-[#1f3a2d] text-white md:-mt-8 lg:-mt-[72px]"
                  : "border border-black/10 bg-white text-[#14301f] hover:-translate-y-0.5 hover:border-[#b7d3c3] hover:shadow-[0_18px_40px_rgba(20,48,31,0.10)]"
              }`}
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors duration-300 sm:h-16 sm:w-16 ${
                  t.featured
                    ? "bg-[#d2eb7b] text-[#14301f]"
                    : "bg-[#e9efe9] text-[#14301f] group-hover:bg-[#d2eb7b]"
                }`}
              >
                {t.icon}
              </span>

              <h3
                className={`mt-6 text-3xl font-semibold tracking-tight sm:mt-8 sm:text-4xl ${
                  t.featured ? "text-[#d2eb7b]" : "text-[#14301f]"
                }`}
              >
                {t.title}
              </h3>

              <p
                className={`mt-4 text-base leading-relaxed sm:mt-5 sm:text-lg lg:text-xl lg:leading-[1.65] ${
                  t.featured ? "text-[#cfe0d3]" : "text-[#5b625d]"
                }`}
              >
                {t.body}
              </p>
            </li>
          ))}
        </ul>

        {/* Image */}
        <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-[28px] sm:mt-14 sm:aspect-[2.2/1] sm:rounded-[36px] lg:mt-16 lg:aspect-[3.4/1] lg:rounded-[44px]">
          {/* Replace with your attached image, placed in /public */}
          <Image
            src={pricingImg}
            alt="Two business partners in suits talking outdoors"
            fill
            sizes="(min-width: 1280px) 1240px, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}