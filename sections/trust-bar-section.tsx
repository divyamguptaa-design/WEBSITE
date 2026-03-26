import { trustLogos } from "@/lib/data";

export function TrustBarSection() {
  return (
    <section id="pricing" className="relative py-8 sm:py-12">
      <div className="section-shell">
        <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2">
          {trustLogos.map((logo, index) => (
            <div
              key={logo}
              className={`panel flex min-w-[160px] items-center justify-center rounded-xl px-6 py-4 text-sm font-semibold ${
                index % 2 === 0 ? "text-[#ffb87b]" : "text-[#dcf2ff]"
              }`}
            >
              {logo}
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {["Trustpilot", "Capterra 4.3", "Capterra 4.5", "Capterra 4.3", "Capterra 4.6"].map((badge, index) => (
            <div key={`${badge}-${index}`} className="panel flex items-center justify-center rounded-lg px-4 py-3 text-xs text-[#d6e6d6]">
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
