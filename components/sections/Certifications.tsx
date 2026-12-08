import CornerTicks from "@/components/CornerTicks";
import Reveal from "@/components/Reveal";
import Seal from "@/components/Seal";
import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/data/content";

export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative overflow-hidden bg-ivory py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-8 hidden w-px bg-charcoal/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-1/3 hidden h-40 w-6 lg:block"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0, transparent 19px, rgba(36,35,35,0.18) 19px, rgba(36,35,35,0.18) 20px)",
          backgroundSize: "8px 100%",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            id="certifications-heading"
            index="07"
            label="Learning Record"
            title={
              <>
                Learning Never <em className="italic text-wine">Stops.</em>
              </>
            }
            intro="No awards are invented here — only a continuing record of study, practice, and progress."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20 lg:gap-8">
          {certifications.map((record, index) => (
            <Reveal key={record.title} delay={0.08 + index * 0.08}>
              <article className="relative h-full border border-charcoal/15 bg-paper/55 p-6 sm:p-8">
                <CornerTicks className="text-wine/30" />

                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-ash">
                      {record.type} / 0{index + 1}
                    </p>
                    <h3 className="mt-4 max-w-[15rem] font-serif text-[1.6rem] leading-[1.18] text-charcoal sm:text-[1.9rem]">
                      {record.title}
                    </h3>
                  </div>
                  <Seal
                    id={`seal-${index + 1}`}
                    className="-mr-1 -mt-2 h-20 w-20 shrink-0 -rotate-6 text-wine sm:h-24 sm:w-24"
                  />
                </div>

                <dl className="mt-8 border-t border-charcoal/15">
                  <div className="flex items-baseline justify-between gap-4 border-b border-charcoal/10 py-3">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.2em] text-ash">
                      Issuer
                    </dt>
                    <dd className="text-right text-[11px] text-charcoal/80">
                      {record.issuer}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-charcoal/10 py-3">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.2em] text-ash">
                      Year
                    </dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.14em] text-wine">
                      {record.year}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 text-[11.5px] leading-[1.8] text-ash">
                  {record.note}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-charcoal/10 pt-3 font-mono text-[7px] uppercase tracking-[0.2em] text-ash">
                  <span>Self-directed record</span>
                  <span>Not a verified credential</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.06}>
          <p className="mt-8 max-w-3xl font-mono text-[8px] uppercase leading-relaxed tracking-[0.18em] text-ash">
            No third-party certificates, awards, or honours are claimed beyond this
            record. New learning will be added only when it can be documented.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
