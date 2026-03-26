import Image from "next/image";
import { Button } from "@/components/ui/button";

const footerColumns = [
  {
    title: "Product",
    links: ["Features", "Solutions", "Templates", "Roadmap"],
  },
  {
    title: "Resources",
    links: ["Case Studies", "Playbooks", "FAQ", "Support"],
  },
  {
    title: "Company",
    links: ["About", "Partners", "Careers", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Cookies", "Licenses"],
  },
];

export function Footer() {
  return (
    <footer id="about" className="relative overflow-hidden pb-10 pt-24">
      <div className="absolute inset-x-0 top-0 mx-auto h-[320px] max-w-[960px] rounded-b-[200px] bg-[radial-gradient(circle_at_center_top,rgba(255,255,255,0.72),rgba(160,166,205,0.52)_28%,rgba(16,28,93,0.88)_58%,transparent_76%)] blur-xl" />
      <div className="section-shell relative">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="font-display text-lg font-medium text-white sm:text-2xl">
            Powered by 61 & Crew - Let TorkeHub Launch Your Business Into Space
          </p>
          <div className="mt-8">
            <Button href="/product">Get Started</Button>
          </div>
        </div>

        <div className="panel mt-16 rounded-[28px] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_repeat(4,1fr)]">
            <div>
              <Image src="/brand/logo.svg" alt="TorkeHub logo" width={108} height={28} />
              <p className="mt-4 max-w-[30ch] text-sm leading-7 text-[var(--text-muted)]">
                Premium launch design, CRO, and digital positioning for ambitious teams building in fast-moving markets.
              </p>
            </div>
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="/product" className="transition hover:text-white">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.18em] text-white/40 sm:flex-row">
          <span>© 2026 TorkeHub</span>
          <span className="font-display text-[clamp(42px,11vw,110px)] leading-none tracking-[0.2em] text-transparent [-webkit-text-stroke:1px_rgba(226,232,255,0.34)]">
            TORKEHUB
          </span>
          <span>Built for conversion</span>
        </div>
      </div>
    </footer>
  );
}
