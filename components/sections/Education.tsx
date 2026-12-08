import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Stamp from "@/components/Stamp";
import { education } from "@/data/content";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="paper-surface relative overflow-hidden py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-fine opacity-40"
        style={{
          maskImage: "radial-gradient(ellipse at 80% 20%, black, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 80% 20%, black, transparent 72%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 top-28 hidden select-none font-serif text-[15rem] leading-none text-outline-ink opacity-60 lg:block"
      >
        05
      </span>

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            id="education-heading"
            index="05"
            label="Academic Record"
            title={
              <>
                Academic <em className="italic text-wine">Foundation.</em>
              </>
            }
            intro="A formal record of the institutions and coursework shaping the technical foundation."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-y border-charcoal/15 py-3 font-mono text-[8px] uppercase tracking-[0.2em] text-ash">
            <span>Scholastic record — 02 entries</span>
            <span>Institution / Credential / Status</span>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-12">
          <Reveal className="hidden lg:col-span-3 lg:block" delay={0.08}>
            <div className="sticky top-28">
              <p className="font-mono text-[8px] uppercase tracking-[0.26em] text-ash">
                Archive note
              </p>
              <p className="mt-4 max-w-[15rem] font-serif text-xl leading-relaxed text-charcoal/80">
                Learning in progress, on the record.
              </p>
              <div className="mt-8 flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.2em] text-ash">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span>SAS / A—05</span>
              </div>
              <div className="mt-10 hidden flex-col gap-3 lg:flex">
                <span className="h-16 w-px bg-charcoal/15" />
                <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-9" delay={0.12}>
            <ol className="relative ml-2 border-l border-charcoal/20 pl-7 sm:pl-12">
              {education.map((entry) => (
                <li key={entry.number} className="relative pb-16 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] top-[9px] h-2.5 w-2.5 rotate-45 border border-gold bg-paper sm:-left-[53px]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-7 top-[13px] h-px w-7 bg-charcoal/20 sm:-left-12 sm:w-12"
                  />

                  <article className="grid gap-5 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-3">
                      <span className="font-serif text-[3rem] leading-none text-wine/35">
                        {entry.number}
                      </span>
                      <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.22em] text-ash">
                        {entry.archive}
                      </p>
                    </div>

                    <div className="relative border-t border-charcoal/20 pt-6 lg:col-span-9">
                      <Stamp className="mb-5 text-wine/65 sm:absolute sm:right-0 sm:top-5 sm:mb-0">
                        {entry.number === "01" ? "In progress" : "Conferred 2020"}
                      </Stamp>

                      <h3 className="max-w-xl font-serif text-[clamp(1.65rem,2.6vw,2.3rem)] leading-[1.15] text-charcoal">
                        {entry.institution}
                      </h3>
                      <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-ash">
                        {entry.credential}
                      </p>

                      <div className="mt-4 flex items-center gap-2.5 font-mono text-[8px] uppercase tracking-[0.18em] text-wine">
                        <span
                          className="h-1.5 w-1.5 bg-gold"
                          aria-hidden="true"
                        />
                        {entry.status}
                      </div>

                      {entry.courses.length > 0 ? (
                        <div className="mt-7">
                          <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-ash">
                            Relevant coursework
                          </p>
                          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                            {entry.courses.map((course, index) => (
                              <li
                                key={course}
                                className="flex items-baseline gap-3 border-b border-charcoal/10 py-2.5 text-[12px] text-charcoal/80"
                              >
                                <span className="font-mono text-[8px] text-ochre">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                {course}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-charcoal/10 pt-3 font-mono text-[8px] uppercase tracking-[0.2em] text-ash">
                          <span>Qualification — HSC</span>
                          <span>Year — 2020</span>
                          <span>Status — Completed</span>
                        </div>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
