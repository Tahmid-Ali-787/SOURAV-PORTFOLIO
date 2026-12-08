import { ArrowUpRight, BookOpen } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import JournalArt from "@/components/visuals/JournalArt";
import { post } from "@/data/content";

export default function Journal() {
  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="paper-surface relative overflow-hidden border-t border-charcoal/10 py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-fine opacity-35"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent 55%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 55%)",
        }}
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            id="journal-heading"
            index="10"
            label="Journal"
            title={
              <>
                Notes From the{" "}
                <em className="italic text-wine">Learning Process.</em>
              </>
            }
            intro="Occasional writing about the work behind the work — study, experiments, and the slow craft of building for the web."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <article className="mt-12 grid overflow-hidden border border-charcoal/15 bg-ivory lg:mt-16 lg:grid-cols-12">
            <div className="relative min-h-[260px] overflow-hidden bg-maroon sm:min-h-[320px] lg:col-span-5 lg:min-h-full">
              <JournalArt className="absolute inset-0 h-full w-full" />
              <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[7px] uppercase tracking-[0.24em] text-ivory/60">
                <BookOpen
                  aria-hidden="true"
                  strokeWidth={1.3}
                  className="h-3 w-3 text-gold"
                />
                Cover / 01
              </div>
            </div>

            <div className="flex flex-col p-6 sm:p-9 lg:col-span-7 lg:p-12">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/15 pb-3 font-mono text-[8px] uppercase tracking-[0.22em]">
                <span className="text-wine">{post.category}</span>
                <span className="text-ash">Date — {post.date}</span>
              </div>

              <div className="pt-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 border border-dashed border-charcoal/25 px-2.5 py-1 font-mono text-[7px] uppercase tracking-[0.18em] text-ash">
                    <span className="h-1 w-1 border border-gold" aria-hidden="true" />
                    {post.status}
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ash">
                    Essay / 001
                  </span>
                </div>

                <h3 className="mt-5 max-w-xl font-serif text-[clamp(1.9rem,3.5vw,2.9rem)] leading-[1.1] tracking-[-0.02em] text-charcoal">
                  {post.title}
                </h3>

                <p className="mt-5 max-w-xl text-[13.5px] leading-[1.9] text-ash">
                  {post.excerpt}
                </p>

                <div className="mt-7">
                  <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-ash">
                    Filed under
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-charcoal/15 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-charcoal/65"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/15 pt-6 lg:pt-8">
                <span className="flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.2em] text-ash">
                  <span className="h-1 w-1 bg-gold" aria-hidden="true" />
                  Draft — publishing soon
                </span>
                <span
                  role="link"
                  aria-disabled="true"
                  title="This note is still being written."
                  className="inline-flex cursor-not-allowed items-center gap-2.5 border border-dashed border-charcoal/25 px-4 py-2.5 font-mono text-[8px] uppercase tracking-[0.18em] text-ash"
                >
                  Read the note
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.4}
                    className="h-3 w-3 text-gold"
                  />
                </span>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-7 flex flex-col gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-ash sm:flex-row sm:items-center sm:justify-between">
            <p>More notes are being drafted. No dates are promised until they are real.</p>
            <span>Journal / 001</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
