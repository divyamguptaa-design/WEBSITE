import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/data";

export function ContactSection() {
  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="panel rounded-[28px] p-5 sm:p-6">
            <ContactForm />
          </div>
          <div className="px-2">
            <div className="flex justify-center lg:justify-start">
              <Image
                src="/illustrations/mascot.png"
                alt="Mascot"
                width={768}
                height={518}
                className="h-auto w-[220px] sm:w-[290px]"
              />
            </div>
            <h2 className="font-display mt-5 max-w-[12ch] text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Connect With Sales & Ignite Your Growth
            </h2>
            <p className="mt-5 max-w-[42ch] text-sm leading-7 text-[var(--text-muted)] sm:text-base">
              Let&apos;s translate your offer into a launch experience that feels premium, persuasive, and easy to trust from the first scroll.
            </p>
            <div className="mt-7">
              <Button href={WHATSAPP_URL} variant="secondary">
                View Common Questions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
