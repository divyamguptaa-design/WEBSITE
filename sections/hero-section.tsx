import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/data";

export function HeroSection() {
  return (
    <section id="product" className="starfield relative overflow-hidden pb-14 sm:pb-20">
      <Navbar />
      <div className="section-shell relative pt-10 sm:pt-14">
        <div className="absolute left-1/2 top-8 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.07)_32%,transparent_70%)] blur-2xl sm:h-[620px] sm:w-[880px]" />
        <div className="relative mx-auto max-w-[760px] text-center">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-[#dbcbff]">
            <span className="h-2 w-2 rounded-full bg-[#ff9df0]" />
            Trusted by founders building tomorrow
          </div>
          <div className="relative z-10 mt-5 flex justify-center">
            <Image
              src="/illustrations/mascot.png"
              alt="Mascot"
              width={768}
              height={518}
              priority
              className="h-auto w-[165px] sm:w-[220px]"
            />
          </div>
          <h1 className="font-display mx-auto mt-3 max-w-[540px] text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-[58px]">
            Transform your vision into reality with TorkeHub
          </h1>
          <p className="mx-auto mt-4 max-w-[540px] text-sm leading-7 text-[var(--text-muted)] sm:text-base">
            A premium launch space for ambitious Web3 brands that need strategy, design, and conversion clarity in one focused ecosystem.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={WHATSAPP_URL}>Get Started</Button>
            <Button href={WHATSAPP_URL} variant="secondary">
              Explore More
            </Button>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-12 max-w-[700px] rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.15),rgba(255,255,255,0.03))] p-4 shadow-[0_35px_120px_rgba(1,3,18,0.75)]">
          <div className="rounded-[24px] bg-[linear-gradient(180deg,#4530a7_0%,#201353_100%)] p-5">
            <div className="panel relative overflow-hidden rounded-[22px] px-4 py-5 sm:px-7 sm:py-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-display text-sm text-white/70">Launch Dashboard</div>
                  <div className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">Investor-ready brand system</div>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#c9d0ff]">Live funnel</div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="h-3 w-3/4 rounded-full bg-white/15" />
                <div className="h-3 w-1/2 rounded-full bg-white/10" />
                <div className="rounded-2xl border border-white/10 bg-[#110d40] p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-2.5 w-24 rounded-full bg-[#8f83ff]" />
                    <div className="h-8 w-8 rounded-full bg-[linear-gradient(135deg,#f9b562,#ff7d6b)]" />
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="h-2.5 w-full rounded-full bg-white/10" />
                    <div className="h-2.5 w-5/6 rounded-full bg-white/10" />
                    <div className="h-2.5 w-4/6 rounded-full bg-white/10" />
                  </div>
                </div>
              </div>
              <div className="absolute right-3 top-3 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.18),transparent_70%)] blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
