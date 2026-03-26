import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/data";

const pricingPoints = [
  "Responsive custom website design",
  "Fast turnaround for launch-ready pages",
  "Conversion-focused structure and CTA placement",
  "Clean modern UI with your brand styling",
];

const includedItems = [
  "Landing page design and build",
  "Mobile optimization",
  "Basic SEO setup",
  "WhatsApp or lead form integration",
  "Deployment-ready Next.js code",
  "Post-launch support guidance",
];

export default function PricingPage() {
  return (
    <main className="overflow-x-clip">
      <section className="starfield relative overflow-hidden pb-20">
        <div className="section-shell relative z-20 pt-4 sm:pt-6">
          <div className="panel flex items-center justify-between rounded-full px-3 py-2 sm:px-4">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/brand/logo.svg" alt="TorkeHub logo" width={94} height={24} priority />
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-[#d8ddff] md:flex">
              <Link href="/product" className="transition hover:text-white">
                Product
              </Link>
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <Link href="/pricing" className="text-white">
                Pricing
              </Link>
              <Link href="/pricing" className="transition hover:text-white">
                About
              </Link>
            </nav>
            <Button href={WHATSAPP_URL}>Get Started</Button>
          </div>
        </div>

        <div className="section-shell relative pt-14 sm:pt-18">
          <div className="absolute left-1/2 top-4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,116,255,0.44)_0%,rgba(255,255,255,0.08)_34%,transparent_72%)] blur-3xl sm:h-[660px] sm:w-[900px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <div className="panel inline-flex rounded-full px-4 py-2 text-xs uppercase tracking-[0.28em] text-[#d3b7ff]">
                Pricing
              </div>
              <h1 className="font-display mt-6 max-w-[12ch] text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-[62px]">
                Create your own website starting just at Rs. 999
              </h1>
              <p className="mt-5 max-w-[58ch] text-sm leading-7 text-[var(--text-muted)] sm:text-base">
                A low-friction starter plan for founders, freelancers, and small businesses who want a polished online presence without waiting on a large budget.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={WHATSAPP_URL}>Start on WhatsApp</Button>
                <Button href="/" variant="secondary">
                  Back to Landing Page
                </Button>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {pricingPoints.map((point) => (
                  <div key={point} className="panel rounded-2xl px-5 py-4 text-sm font-medium text-white/90">
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="panel rounded-[34px] p-5 sm:p-7">
              <div className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,#1a205f_0%,#0a0e31_100%)] p-6 sm:p-8">
                <p className="eyebrow">Starter Offer</p>
                <div className="mt-5 flex items-end gap-3">
                  <span className="font-display text-5xl font-semibold text-white sm:text-6xl">Rs. 999</span>
                  <span className="pb-2 text-sm uppercase tracking-[0.25em] text-[#c9b8ff]">Starting Price</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--text-muted)] sm:text-base">
                  Ideal for a first website, promo page, portfolio, or simple business landing page with essential conversion elements built in.
                </p>
                <div className="mt-8 space-y-3">
                  {includedItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#8d66ff]" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button href={WHATSAPP_URL}>Book This Pricing</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="section-shell">
          <div className="panel rounded-[34px] px-6 py-10 text-center sm:px-10">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Need something bigger than the starter package?
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-sm leading-7 text-[var(--text-muted)] sm:text-base">
              We can scale this into a custom landing page, product site, or brand-led growth system based on your goals and timeline.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={WHATSAPP_URL}>Talk to Sales</Button>
              <Button href="/product" variant="secondary">
                View Product Page
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
