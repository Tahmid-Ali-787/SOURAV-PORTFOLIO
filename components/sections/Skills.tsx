import CompassMark from "@/components/CompassMark";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/content";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-y border-gold/15 bg-maroon py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-light opacity-70"
        style={{
          maskImage: "radial-gradient(ellipse at 70% 10%, black, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 70% 10%, black, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-wine/20 blur-[100px]"
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            tone="dark"
            index="03"
            label="Capabilities"
            title={
              <>
                Tools of the <em className="italic text-gold-soft">Trade.</em>
              </>
            }
            intro="The current toolkit — scoped to what I use, what I am learning, and the habits that support the work."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4" delay={0.08}>
            <div className="lg:sticky lg:top-28">
              <CompassMark className="w-40 text-ivory/70 sm:w-48" />

              <div className="mt-8 border-t border-ivory/15 pt-6">
                <p className="font-mono text-[8px] uppercase tracking-[0.26em] text-gold">
                  Fig. Tool — Drafting set
                </p>
                <p className="mt-4 max-w-xs font-serif text-xl leading-relaxed text-ivory/80">
                  Precision is a practice, not a label.
                </p>
              </div>

              <div className="mt-8 border border-gold/25 p-5">
                <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.24em] text-gold">
                  <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
                  Verification note
                </div>
                <p className="mt-3 text-[12px] leading-[1.8] text-ivory/55">
                  No proficiency percentages are shown. Levels will be documented
                  only when they can be verified through coursework and shipped
                  projects.
                </p>
              </div>

              <div className="mt-7 grid gap-2 font-mono text-[8px] uppercase tracking-[0.2em] text-ivory/60">
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
                  Active practice
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="h-1.5 w-1.5 border border-gold"
                    aria-hidden="true"
                  />
                  Currently learning
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 bg-wine ring-1 ring-inset ring-gold/50" aria-hidden="true" />
                  Practised
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.16}>
            <div>
              <div className="hidden gap-6 border-b border-ivory/20 pb-3 font-mono text-[8px] uppercase tracking-[0.26em] text-ivory/60 md:grid md:grid-cols-[52px_1.05fr_1.3fr_auto]">
                <span>Ref.</span>
                <span>Discipline</span>
                <span>Components</span>
                <span className="text-right">Status</span>
              </div>

              <ul>
                {skillGroups.map((group) => (
                  <li
                    key={group.id}
                    className="group border-b border-ivory/10 transition-colors duration-500 hover:bg-ivory/[0.035]"
                  >
                    <div className="grid gap-4 py-6 md:grid-cols-[52px_1.05fr_1.3fr_auto] md:gap-6">
                      <span className="font-mono text-[9px] tracking-[0.18em] text-gold">
                        {group.index}
                      </span>

                      <h3 className="font-serif text-[1.35rem] leading-tight text-ivory sm:text-[1.55rem]">
                        {group.label}
                      </h3>

                      <div className="flex flex-wrap gap-x-2 gap-y-2 self-start md:pt-1">
                        {group.items.length > 0 ? (
                          group.items.map((skill) => (
                            <span
                              key={skill}
                              className="border border-ivory/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ivory/75 transition-colors duration-300 group-hover:border-ivory/25"
                            >
                              {skill}
                            </span>
                          ))
                        ) : (
                          <span className="border border-dashed border-gold/40 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-gold/85">
                            Currently learning
                          </span>
                        )}
                      </div>

                      <span className="self-start font-mono text-[8px] uppercase leading-relaxed tracking-[0.2em] text-gold/80 md:max-w-[110px] md:pt-1.5 md:text-right">
                        {group.state}
                      </span>
                    </div>

                    {group.note ? (
                      <p className="max-w-md pb-5 font-mono text-[9px] leading-relaxed text-ivory/60 md:pl-[76px]">
                        {group.note}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-2 font-mono text-[8px] uppercase tracking-[0.22em] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
                <span>No proficiency percentages displayed</span>
                <span>Sheet S—03 / Rev. 2026</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
