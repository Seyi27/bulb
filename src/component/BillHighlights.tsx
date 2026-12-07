type SmallCard = {
  title: string;
  description: string;
  card: string; // background
  heading: string; // heading colour
  body: string; // body colour
};

const cards: SmallCard[] = [
  {
    title: "One connection",
    description: "For every bill your customers pay.",
    card: "bg-[#F1F9CF]",
    heading: "text-[#172E22]",
    body: "text-[#172E22]",
  },
  {
    title: "Every kobo",
    description: "Tracked and reconciled, every day.",
    card: "bg-[#FAEBD2]",
    heading: "text-[#B35A1F]",
    body: "text-[#3B2410]",
  },
  {
    title: "Built for business",
    description: "Fintechs, agents, banks and shops",
    card: "bg-[#DCE8F8]",
    heading: "text-[#1C2A5E]",
    body: "text-[#1C2A5E]",
  },
  {
    title: "Instant value",
    description: "Tokens come with the payment. Other bills land instantly.",
    card: "bg-[#EAE4F7]",
    heading: "text-[#25185E]",
    body: "text-[#25185E]",
  },
];

function Waves() {
  return (
    <svg
      viewBox="0 0 400 220"
      preserveAspectRatio="none"
      fill="none"
      stroke="#5C7F3F"
      strokeOpacity="0.55"
      strokeWidth="1.2"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] w-full"
      aria-hidden="true"
    >
      <path d="M0 60 C 50 20, 100 20, 150 60 S 250 100, 300 60 S 380 20, 400 40" />
      <path d="M0 110 C 50 70, 100 70, 150 110 S 250 150, 300 110 S 380 70, 400 90" />
      <path d="M0 160 C 50 120, 100 120, 150 160 S 250 200, 300 160 S 380 120, 400 140" />
      <path d="M0 210 C 50 170, 100 170, 150 210 S 250 250, 300 210 S 380 170, 400 190" />
    </svg>
  );
}

export default function BillHighlights() {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-20">
      <div className="mx-auto grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-[1.25fr_1fr_1fr] lg:grid-rows-2 lg:gap-6">
        {/* Large dark card */}
        <article className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#172E22] p-6 sm:col-span-2 sm:min-h-[480px] sm:rounded-[40px] sm:p-8 lg:col-span-1 lg:row-span-2 lg:min-h-0 lg:p-10">
          <Waves />

          <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#254A36] text-[#D0EA7A] sm:h-16 sm:w-16">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M6 3.5h12v17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3v-17Z" />
              <path d="M9 8.5h6M9 12h6" />
            </svg>
          </span>

          <div className="relative z-10 mt-16">
            <h2 className="text-7xl font-semibold leading-[0.9] tracking-tighter text-[#D0EA7A] sm:text-8xl lg:text-9xl xl:text-[10rem]">
              Every bill.
            </h2>
            <p className="mt-6 max-w-xs text-lg leading-snug text-[#D5E6D9] sm:text-xl lg:mt-10 lg:text-2xl">
              Electricity, data, airtime, TV, internet and exam PINs.
            </p>
          </div>
        </article>

        {/* Four small cards */}
        {cards.map((c) => (
          <article
            key={c.title}
            className={`flex min-h-[240px] flex-col justify-between rounded-[28px] p-6 sm:min-h-[280px] sm:rounded-[40px] sm:p-8 lg:min-h-0 lg:p-10 ${c.card}`}
          >
            <h3
              className={`max-w-[10ch] text-4xl font-semibold leading-[0.95] tracking-tighter sm:text-5xl xl:text-6xl ${c.heading}`}
            >
              {c.title}
            </h3>
            <p
              className={`mt-8 max-w-xs text-base font-medium leading-snug sm:text-lg ${c.body}`}
            >
              {c.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
