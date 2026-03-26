import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { infoCards } from "@/lib/data";

function Visual({ type }: { type: string }) {
  if (type === "dashboard") {
    return (
      <div className="relative mt-6 h-44 rounded-[26px] bg-[linear-gradient(180deg,#1a256d_0%,#0a0f32_100%)] p-4">
        <div className="absolute left-6 top-8 h-16 w-16 rounded-2xl bg-white/10" />
        <div className="absolute right-8 top-8 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(150,195,255,0.85),rgba(91,121,255,0.12))]" />
        <div className="absolute bottom-6 left-1/2 h-20 w-28 -translate-x-1/2 rounded-[22px] border border-white/10 bg-white/5" />
        <Image
          src="/illustrations/team.svg"
          alt="Team working illustration"
          width={150}
          height={120}
          className="absolute bottom-3 left-5"
        />
      </div>
    );
  }

  if (type === "ui") {
    return (
      <div className="relative mt-6 overflow-hidden rounded-[26px] border border-white/8 bg-[linear-gradient(180deg,#12164e_0%,#090d2f_100%)]">
        <Image
          src="/illustrations/automation-card.JPG"
          alt="TorkeHub automation card preview"
          width={732}
          height={708}
          className="h-auto w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative mt-6 h-56 overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_center,#3d4f9f_0%,#1b2259_28%,#090d2f_68%)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_36%,rgba(255,255,255,0.08)_37%,transparent_38%)]" />
      <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#6677d6_0%,rgba(102,119,214,0.12)_70%)]" />
      <Image src="/illustrations/globe.svg" alt="Global network illustration" width={250} height={160} className="absolute bottom-0 left-1/2 -translate-x-1/2" />
    </div>
  );
}

export function InfoGridSection() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Why Us"
          title="One line about what TorkeHub is about"
          description="A simple, highly structured service stack that turns scattered ideas into a clear launch machine with stronger trust and more visible next steps."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {infoCards.slice(0, 2).map((card) => (
            <article key={card.title} className="panel rounded-[28px] p-5 sm:p-6">
              <h3 className="font-display text-xl font-semibold text-white">{card.title}</h3>
              <p className="mt-3 max-w-[34ch] text-sm leading-7 text-[var(--text-muted)]">{card.text}</p>
              <Visual type={card.visual} />
            </article>
          ))}
          <article className="panel rounded-[28px] p-5 sm:col-span-2 sm:p-6">
            <h3 className="font-display text-xl font-semibold text-white">{infoCards[2].title}</h3>
            <p className="mt-3 max-w-[58ch] text-sm leading-7 text-[var(--text-muted)]">{infoCards[2].text}</p>
            <Visual type={infoCards[2].visual} />
          </article>
        </div>
      </div>
    </section>
  );
}
