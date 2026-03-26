import { FaqItem } from "@/components/faq-item";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/lib/data";

export function FaqSection() {
  return (
    <section id="resources" className="relative py-20 sm:py-24">
      <div className="section-shell max-w-[920px]">
        <SectionHeading
          eyebrow="FAQ"
          title="Got question?"
          description="Everything you need to know before we shape your launch, refine your message, and help your offer convert better."
        />
        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
