const STEPS = [
  {
    title: "Apply",
    body: "Tell us who you are, what you want to sell and roughly how much. It takes about 5 minutes.",
  },
  {
    title: "Verify your business",
    body: "Upload your CAC documents and add your directors. We’ll tell you if anything is missing.",
  },
  {
    title: "Sign the agreement",
    body: "Read it, ask questions, then sign online. Your rates are in the agreement.",
  },
  {
    title: "Build in the sandbox",
    body: "Your test keys and ₦1,000,000 test money arrive as soon as you sign.",
  },
  {
    title: "Pass the tests",
    body: "16 short checks to make sure your app handles success, failures and retries properly.",
  },
  {
    title: "Set up live",
    body: "Add your servers, webhook and team. Fund your live wallet by transfer.",
  },
  {
    title: "Go live",
    body: "We switch you on and watch your first payments with you.",
  },
  {
    title: "Grow",
    body: "Your limits go up after 30 clean days. Need more sooner? Ask your account manager.",
  },
];

export default function StepsTimeline() {
  const lastIndex = STEPS.length - 1;

  return (
    <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <ol className="relative mx-auto flex max-w-[860px] flex-col gap-4 sm:gap-5 lg:gap-6">
        {/* Connecting line (sits behind the number circles) */}
        <span
          aria-hidden
          className="absolute bottom-0 left-6 top-6 w-[3px] -translate-x-1/2 rounded-full bg-[#cfe86a] sm:left-8 sm:top-8 sm:w-1 lg:left-9 lg:top-9"
        />

        {STEPS.map((step, i) => {
          const isLast = i === lastIndex;
          return (
            <li key={step.title} className="group relative flex items-start gap-4 sm:gap-6 lg:gap-8">
              {/* Number circle */}
              <span
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] text-xl font-semibold transition-colors duration-300 sm:h-16 sm:w-16 sm:border-4 sm:text-2xl lg:h-[72px] lg:w-[72px] lg:text-[28px] ${
                  isLast
                    ? "border-[#1f3a2d] bg-[#1f3a2d] text-[#d2eb7b]"
                    : "border-[#e3e6e1] bg-white text-[#14301f] group-hover:border-[#d2eb7b] group-hover:bg-[#d2eb7b]"
                }`}
              >
                {i + 1}
              </span>

              {/* Card */}
              <div className="min-w-0 flex-1 rounded-[24px] border border-black/10 bg-white px-5 py-5 transition-all duration-300 ease-out group-hover:border-[#b7d3c3] group-hover:shadow-[0_18px_40px_rgba(20,48,31,0.10)] sm:rounded-[32px] sm:px-8 sm:py-7 lg:rounded-[40px] lg:px-10 lg:py-9">
                <div className="transition-transform duration-300 ease-out group-hover:translate-x-2 sm:group-hover:translate-x-3">
                  <h3 className="text-xl font-semibold tracking-tight text-[#14301f] sm:text-2xl lg:text-[28px]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#5b625d] sm:mt-3 sm:text-lg lg:text-xl">
                    {step.body}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}