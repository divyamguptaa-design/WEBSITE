import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/lib/data";
import { WHATSAPP_URL } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="section-shell relative z-20 pt-4 sm:pt-6">
      <div className="panel flex items-center justify-between rounded-full px-3 py-2 sm:px-4">
        <div className="flex items-center gap-3">
          <Image src="/brand/logo.svg" alt="TorkeHub logo" width={94} height={24} priority />
        </div>
        <nav className="hidden items-center gap-6 text-sm text-[#d8ddff] md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 md:hidden"
          >
            <span className="block h-0.5 w-4 bg-white shadow-[0_5px_0_0_white,0_-5px_0_0_white]" />
          </button>
          <div className="hidden sm:block">
            <Button href={WHATSAPP_URL}>Get Started</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
