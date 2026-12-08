import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/content";

const exposureTypes: Record<string, string> = {
  HTML: "Frontend",
  CSS: "Frontend",
  JavaScript: "Language",
  "C++": "Language",
};

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-light opacity-40"
        style={{
          maskImage: "radial-gradient(ellipse at 15% 40%, black, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 15% 40%, black, transparent 70%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-24 hidden select-none font-serif text-[16rem] leading-none text-outline-ivory opacity-40 lg:block"
      >
        06
      </span>
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-10 hidden w-10 border-l border-ivory/10 lg:block"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0, transparent 39px, rgba(243,239,231,0.15) 39px, rgba(243,239,231,0.15) 40px)",
          backgroundSize: "12px 100%",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            tone="dark"
            index="06"
            label="Experience / Development"
            title={
              <>
                Experience &amp; Professional{" "}
                <em className="italic text-gold-soft">Development.</em>
              </>
            }
            intro="An honest record: no professional employment is claimed, only the work and study that are actually in progress."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7" delay={0.08}>
            <div>
              <div className="flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.26em] text-gold">
                <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
                Current position
              </div>

              <p className="mt-6 font-serif text-[clamp(1.65rem,3.2vw,2.55rem)] leading-[1.42] text-ivory/90">
                <span aria-hidden="true" className="text-gold">
                  “
                </span>
                {experience.statement}
              </p>

              <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-ivory/15 pt-7">
                {experience.focus.map((focus, index) => (
                  <div key={focus} className="group">
                    <span className="font-mono text-[8px] tracking-[0.2em] text-gold">
                      0{index + 1}
                    </span>
                    <p className="mt-2 font-serif text-lg leading-snug text-ivory/80 transition-colors duration-300 group-hover:text-ivory sm:text-xl">
                      {focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.16}>
            <div className="border border-ivory/15 p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-ivory/15 pb-4">
                <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-gold">
                  Technical exposure
                </p>
                <span className="font-mono text-[8px] tracking-[0.2em] text-ivory/60">
                  04 entries
                </span>
              </div>

              <ul>
                {experience.exposure.map((item, index) => (
                  <li
                    key={item}
                    className="group flex items-center justify-between gap-4 border-b border-ivory/10 py-3.5"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[8px] text-ivory/60">
                        0{index + 1}
                      </span>
                      <span className="text-[13px] text-ivory/80 transition-colors duration-300 group-hover:text-ivory">
                        {item}
                      </span>
                    </span>
                    <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-ivory/60">
                      {exposureTypes[item] ?? "Exposure"}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border border-gold/25 p-4">
                <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.22em] text-gold">
                  <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
                  Employment record
                </div>
                <p className="mt-3 text-[11px] leading-[1.75] text-ivory/60">
                  {experience.note}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.2em] text-ivory/60">
                <span>No professional roles listed</span>
                <span>Sheet E—06</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
