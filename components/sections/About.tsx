import CornerTicks from "@/components/CornerTicks";
import Monogram from "@/components/Monogram";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Stamp from "@/components/Stamp";
import { about } from "@/data/content";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-ivory py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-fine opacity-30"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 30%, transparent 90%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 30%, transparent 90%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-20 hidden select-none font-serif text-[16rem] leading-none text-outline-ink opacity-60 lg:block"
      >
        02
      </span>

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            id="about-heading"
            index="02"
            label="About"
            title={
              <>
                Behind the Code,
                <br />
                <em className="italic text-wine">Beyond the Blueprint.</em>
              </>
            }
            intro="A third-year Computer Science and Engineering student with an interest in how systems are designed, built, and refined."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5" delay={0.08}>
            <div>
              <div className="relative border border-charcoal/15 bg-paper/70 p-6 sm:p-8">
                <CornerTicks className="text-wine/35" />

                <div className="flex items-start justify-between gap-4">
                  <div className="relative shrink-0">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-ivory/70 blur-xl"
                    />
                    <Monogram className="relative h-24 w-24 text-wine sm:h-28 sm:w-28" />
                  </div>

                  <div className="text-right">
                    <p className="font-mono text-[8px] uppercase tracking-[0.26em] text-ash">
                      File no.
                    </p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-charcoal">
                      SAS—002
                    </p>
                    <Stamp className="mt-4 text-wine/70">Dossier</Stamp>
                  </div>
                </div>

                <dl className="mt-8 border-t border-charcoal/15">
                  {about.details.map((detail) => (
                    <div
                      key={detail.label}
                      className="grid grid-cols-[80px_1fr] gap-3 border-b border-charcoal/10 py-3"
                    >
                      <dt className="pt-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-ash">
                        {detail.label}
                      </dt>
                      <dd className="text-[11px] leading-relaxed text-charcoal">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.2em] text-ash">
                  <span>Fig. 02 — Profile</span>
                  <span>Scale 1:1</span>
                </div>
              </div>

              <div className="mt-7">
                <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.26em] text-ash">
                  <span>Interests</span>
                  <span>{String(about.interests.length).padStart(2, "0")} Entries</span>
                </div>
                <ul className="mt-3 grid grid-cols-2 gap-x-5">
                  {about.interests.map((interest, index) => (
                    <li
                      key={interest}
                      className="flex items-baseline gap-2.5 border-b border-charcoal/10 py-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-[8px] text-gold"
                      >
                        +{String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[12px] leading-snug text-charcoal/85">
                        {interest}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.16}>
            <div>
              <p className="font-serif text-[clamp(1.35rem,2.1vw,1.8rem)] leading-[1.48] text-charcoal first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.6rem] first-letter:leading-[0.7] first-letter:text-wine">
                {about.lead}
              </p>

              <p className="mt-6 max-w-2xl text-[15px] leading-[1.85] text-ash">
                {about.body}
              </p>

              <blockquote className="relative mt-9 max-w-2xl border-l border-gold pl-6">
                <span
                  aria-hidden="true"
                  className="absolute -left-[3px] top-0 h-6 w-[5px] bg-gold"
                />
                <p className="font-serif text-[1.15rem] italic leading-[1.65] text-wine sm:text-[1.3rem]">
                  “{about.pullQuote}”
                </p>
              </blockquote>

              <div className="mt-11 grid gap-8 border-t border-charcoal/15 pt-8 sm:grid-cols-2 sm:gap-10">
                {about.goals.map((goal) => (
                  <div key={goal.index}>
                    <div className="flex items-baseline gap-3 font-mono text-[8px] uppercase tracking-[0.24em] text-ash">
                      <span className="text-ochre">{goal.index}</span>
                      <span>{goal.horizon}</span>
                    </div>
                    <p className="mt-3 text-[13px] leading-[1.8] text-charcoal/80">
                      {goal.text}
                    </p>
                  </div>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="mt-10 flex items-center gap-4 font-mono text-[8px] uppercase tracking-[0.26em] text-ash/75"
              >
                <span>Curiosity</span>
                <span className="relative h-px flex-1 bg-charcoal/20">
                  <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-gold bg-ivory" />
                </span>
                <span>Craft</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
