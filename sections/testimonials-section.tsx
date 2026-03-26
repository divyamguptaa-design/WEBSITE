import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="absolute inset-x-0 top-8 h-56 bg-[radial-gradient(circle_at_center,rgba(113,63,255,0.18),transparent_65%)]" />
      <div className="section-shell relative">
        <SectionHeading
          title="Don't Trust Us, Trust Their Voice"
          description="Real client feedback from launches that needed clearer positioning, stronger authority, and a cleaner path to conversion."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="panel rounded-[24px] p-6">
              <div className="font-display text-4xl leading-none text-white/55">“</div>
              <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{testimonial.quote}</p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="font-display text-base font-medium text-white">{testimonial.name}</div>
                <div className="mt-1 text-sm text-[#b5bdf4]">{testimonial.role}</div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-2">
          <span className="h-1.5 w-10 rounded-full bg-white/80" />
          <span className="h-1.5 w-7 rounded-full bg-white/20" />
          <span className="h-1.5 w-7 rounded-full bg-white/20" />
        </div>
      </div>
    </section>
  );
}
