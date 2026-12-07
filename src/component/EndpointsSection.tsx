type Method = "GET" | "POST";

// Edit this list to match your API
const ENDPOINTS: { method: Method; path: string }[] = [
  { method: "GET", path: "/billers" },
  { method: "POST", path: "/validations" },
  { method: "POST", path: "/quotes" },
  { method: "POST", path: "/payments" },
  { method: "GET", path: "/payments/{reference}" },
  { method: "GET", path: "/wallet/balance" },
  { method: "GET", path: "/rates" },
];

const METHOD_STYLES: Record<Method, string> = {
  GET: "bg-[#27341f] text-[#d2eb7b]",
  POST: "bg-[#1a2740] text-[#a9c7ff]",
};

export default function EndpointsSection() {
  return (
    <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[820px]">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-[#2f5d46] sm:text-base">
          Endpoints
        </p>

        <div className="mt-8 overflow-hidden rounded-[24px] border border-white/5 bg-[#0d1a12] shadow-[0_20px_50px_rgba(13,26,18,0.15)] sm:mt-10 sm:rounded-[32px]">
          {/* Window chrome */}
          <div
            aria-hidden
            className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-4 sm:gap-2.5 sm:px-8 sm:py-5"
          >
            <span className="h-3 w-3 rounded-full bg-[#e0524f] sm:h-3.5 sm:w-3.5" />
            <span className="h-3 w-3 rounded-full bg-[#eba843] sm:h-3.5 sm:w-3.5" />
            <span className="h-3 w-3 rounded-full bg-[#5fbf7a] sm:h-3.5 sm:w-3.5" />
          </div>

          {/* Endpoint rows */}
          <ul>
            {ENDPOINTS.map((e) => (
              <li
                key={`${e.method}-${e.path}`}
                className="flex items-center gap-4 border-b border-white/[0.06] px-5 py-4 last:border-b-0 sm:gap-6 sm:px-8 sm:py-5"
              >
                <span
                  className={`w-[64px] shrink-0 rounded-xl py-2 text-center font-mono text-sm font-medium tracking-wide sm:w-[84px] sm:text-base ${METHOD_STYLES[e.method]}`}
                >
                  {e.method}
                </span>
                <code className="min-w-0 break-all font-mono text-base text-[#cfd9cb] sm:text-[16px]">
                  {e.path}
                </code>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}