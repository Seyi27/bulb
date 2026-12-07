import Image from "next/image";

/**
 * Add partner logos here when ready.
 * - Put the files in /public/logos and set `src` (e.g. "/logos/acme.svg").
 * - Entries without `src` render the grey placeholder pill.
 */
const partners: { name: string; src?: string }[] = [
  { name: "Partner 1" },
  { name: "Partner 2" },
  { name: "Partner 3" },
  { name: "Partner 4" },
  { name: "Partner 5" },
  { name: "Partner 6" },
  { name: "Partner 7" },
];

function LogoCard({ name, src }: { name: string; src?: string }) {
  return (
    <div className="flex h-24 w-56 shrink-0 items-center justify-center rounded-[24px] border border-black/10 bg-white sm:h-28 sm:w-64 sm:rounded-[28px] lg:h-[110px] lg:w-[250px]">
      {src ? (
        <Image
          src={src}
          alt={name}
          width={160}
          height={48}
          className="h-8 w-auto max-w-[70%] object-contain sm:h-10"
        />
      ) : (
        <span className="h-6 w-28 rounded-full bg-[#ECEEE9] sm:w-36" />
      )}
    </div>
  );
}

export default function PartnersMarquee() {
  return (
    <section className="bg-white py-10 sm:py-14 lg:py-16">
      <style>{`
        @keyframes partners-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .partners-track {
          animation: partners-scroll 35s linear infinite;
        }
        // .partners-viewport:hover .partners-track {
        //   animation-play-state: paused;
        // }
        @media (prefers-reduced-motion: reduce) {
          .partners-track { animation: none; }
        }
      `}</style>

      <h2 className="px-4 text-center text-xs font-semibold uppercase tracking-[0.15em] text-[#2C5A43] sm:text-sm lg:text-base">
        Businesses selling bills with Bulb
      </h2>

      {/* Scrolling logos with faded edges */}
      <div
        className="partners-viewport mt-6 overflow-hidden sm:mt-8"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="partners-track flex w-max">
          {/* Two identical sets so the loop is seamless */}
          {[0, 1].map((set) => (
            <ul
              key={set}
              className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
              aria-hidden={set === 1}
            >
              {partners.map((p) => (
                <li key={`${set}-${p.name}`}>
                  <LogoCard {...p} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <p className="mt-6 px-4 text-center text-sm text-[#1B3326]/70 sm:mt-8 sm:text-base lg:text-lg">
        [Only partners who have agreed in writing]
      </p>
    </section>
  );
}
