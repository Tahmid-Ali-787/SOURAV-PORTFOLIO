import CornerTicks from "@/components/CornerTicks";
import Reveal from "@/components/Reveal";
import Stamp from "@/components/Stamp";
import { testimonial } from "@/data/content";

export default function Testimonial() {
  return (
    <section
      id="testimonial"
      aria-labelledby="testimonial-heading"
      className="relative overflow-hidden border-t border-charcoal/10 bg-ivory py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-charcoal/[0.06] sm:h-[48rem] sm:w-[48rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/20 sm:h-[38rem] sm:w-[38rem]"
      />

      <div className="shell relative">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold sm:w-12" aria-hidden="true" />
              <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-ash">
                <span className="text-wine">09</span> — Testimony
              </p>
              <span className="h-px w-8 bg-gold sm:w-12" aria-hidden="true" />
            </div>
            <h2
              id="testimonial-heading"
              className="mt-6 font-serif text-[clamp(2.5rem,5.4vw,4.6rem)] leading-none tracking-[-0.025em] text-charcoal"
            >
              A Few <em className="italic text-wine">Words.</em>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <figure className="relative mx-auto mt-12 max-w-4xl border border-charcoal/15 bg-paper/45 px-6 py-12 sm:mt-16 sm:px-12 sm:py-16">
            <CornerTicks className="text-wine/30" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 left-4 select-none font-serif text-[7rem] leading-none text-gold/35 sm:-top-14 sm:left-8 sm:text-[9rem]"
            >
              &ldquo;
            </span>

            <blockquote className="relative mx-auto max-w-3xl text-center font-serif text-[clamp(1.4rem,2.9vw,2.25rem)] italic leading-[1.5] text-wine">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            <figcaption className="mt-9 flex flex-col items-center gap-2.5">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <span className="font-serif text-lg text-charcoal">
                {testimonial.name}
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-ash">
                {testimonial.role}
              </span>
            </figcaption>

            <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
              <Stamp className="text-wine/80">Sample</Stamp>
            </div>
          </figure>

          <p className="mx-auto mt-5 max-w-xl text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.16em] text-ash">
            {testimonial.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
