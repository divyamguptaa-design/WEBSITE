import { OrbitCluster } from "@/components/orbit-cluster";
import { featureCards } from "@/lib/data";

export function OrbitShowcaseSection() {
  return (
    <section id="solutions" className="starfield relative overflow-hidden py-10 sm:py-16">
      <div className="section-shell">
        <OrbitCluster title="Elevate Your Business Game" />
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            <div className="panel inline-flex rounded-full px-4 py-2 text-xs uppercase tracking-[0.28em] text-[#d3b7ff]">
              Why teams choose us
            </div>
            {featureCards.map((card, index) => (
              <article
                key={card.title}
                className={`panel relative rounded-2xl p-5 sm:p-6 ${
                  index === 0 ? "border-[#8d74ff]/45 shadow-[0_24px_80px_rgba(88,55,206,0.38)]" : ""
                }`}
              >
                {index === 0 ? (
                  <div className="absolute left-0 top-1/2 h-20 w-[3px] -translate-y-1/2 rounded-full bg-[linear-gradient(180deg,#97d2ff_0%,#f365ff_100%)]" />
                ) : null}
                <h3 className="font-display text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 max-w-[48ch] text-sm leading-7 text-[var(--text-muted)]">{card.text}</p>
              </article>
            ))}
          </div>
          <OrbitCluster size="md" title="Elevate Your Business Game" ctaLabel="Start Scaling Now" />
        </div>
      </div>
    </section>
  );
}
