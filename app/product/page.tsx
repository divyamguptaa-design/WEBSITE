import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/data";

const productHighlights = [
  {
    title: "Automation Flows",
    text: "Connect outreach, lead capture, and follow-up into one repeatable productized system.",
  },
  {
    title: "CRM Visibility",
    text: "Track conversations, lifecycle stage, and revenue opportunities without losing context.",
  },
  {
    title: "Launch Analytics",
    text: "See what converts, where friction appears, and which campaigns deserve more budget.",
  },
];

const modules = [
  "Lead capture pipelines",
  "Multi-channel campaign orchestration",
  "AI-assisted response workflows",
  "Sales dashboard and reporting",
  "Creative asset management",
  "Conversion experiment tracking",
];

export default function ProductPage() {
  return (
    <main className="overflow-x-clip">
      <section className="starfield relative overflow-hidden pb-20">
        <div className="section-shell relative z-20 pt-4 sm:pt-6">
          <div className="panel flex items-center justify-between rounded-full px-3 py-2 sm:px-4">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/brand/logo.svg" alt="TorkeHub logo" width={94} height={24} priority />
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-[#d8ddff] md:flex">
              <Link href="/product" className="text-white">
                Product
              </Link>
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <Link href="/pricing" className="transition hover:text-white">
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
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="panel inline-flex rounded-full px-4 py-2 text-xs uppercase tracking-[0.28em] text-[#d3b7ff]">
                Product Overview
              </div>
              <h1 className="font-display mt-6 max-w-[12ch] text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-[62px]">
                The product layer behind faster launches
              </h1>
              <p className="mt-5 max-w-[58ch] text-sm leading-7 text-[var(--text-muted)] sm:text-base">
                TorkeHub Product helps growth teams automate repetitive work, centralize launch operations, and move from scattered execution to a conversion-ready system.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={WHATSAPP_URL}>Book a Demo</Button>
                <Button href="/" variant="secondary">
                  Back to Landing Page
                </Button>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {productHighlights.map((item) => (
                  <article key={item.title} className="panel rounded-2xl p-4">
                    <h2 className="font-display text-lg font-semibold text-white">{item.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{item.text}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="panel rounded-[32px] p-4 sm:p-6">
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,#171d5e_0%,#080b31_100%)]">
                <Image
                  src="/illustrations/automation-card.JPG"
                  alt="TorkeHub product automation preview"
                  width={732}
                  height={708}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="panel rounded-[28px] p-6 sm:p-8">
            <p className="eyebrow">Built For Teams</p>
            <h2 className="font-display mt-4 text-3xl font-semibold text-white sm:text-4xl">
              A productized growth workspace
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--text-muted)] sm:text-base">
              From lead routing to campaign measurement, the product page gives buyers a clearer sense of what TorkeHub actually includes and why it matters after the click.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {modules.map((module) => (
              <div key={module} className="panel rounded-2xl px-5 py-4 text-sm font-medium text-white/90">
                {module}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="section-shell">
          <div className="panel rounded-[34px] px-6 py-10 text-center sm:px-10">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Want the full system live on your brand?
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-sm leading-7 text-[var(--text-muted)] sm:text-base">
              Start with the landing page, then move into the product stack that powers automation, follow-up, and measurable growth.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={WHATSAPP_URL}>Talk to Sales</Button>
              <Button href="/" variant="secondary">
                Return Home
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
