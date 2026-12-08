import { ArrowUpRight, Link2Off } from "lucide-react";
import ProjectArt from "@/components/visuals/ProjectArt";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects, type Project } from "@/data/content";
import { cx } from "@/lib/cx";

function ProjectLink({
  label,
  href,
}: {
  label: string;
  href: string | null;
}) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="group inline-flex items-center gap-3 border border-burgundy bg-burgundy px-4 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-ivory transition-colors duration-500 hover:bg-transparent hover:text-burgundy"
      >
        {label}
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="h-3 w-3 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    );
  }

  return (
    <span
      title="This link will be activated when a public URL is provided."
      className="inline-flex cursor-not-allowed items-center gap-3 border border-dashed border-charcoal/25 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-ash"
    >
      {label}
      <span className="flex items-center gap-1.5 text-[7px] text-ochre">
        <Link2Off aria-hidden="true" strokeWidth={1.5} className="h-3 w-3" />
        Pending
        <span className="sr-only">
          — link will be available when a public URL is provided.
        </span>
      </span>
    </span>
  );
}

function StatusBadge({ project }: { project: Project }) {
  const planned = project.statusTone === "planned";

  return (
    <span
      className={cx(
        "inline-flex shrink-0 items-center gap-2 border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em]",
        planned
          ? "border-dashed border-charcoal/25 text-ash"
          : "border-wine/35 text-wine",
      )}
    >
      <span
        className={cx(
          "h-1 w-1",
          planned ? "border border-gold" : "bg-wine",
        )}
        aria-hidden="true"
      />
      {project.status}
    </span>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-ivory py-24 sm:py-28 lg:py-36"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-24 hidden select-none font-serif text-[15rem] leading-none text-outline-ink opacity-50 lg:block"
      >
        04
      </span>

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            index="04"
            label="Case Files"
            title={
              <>
                Selected Works &amp;{" "}
                <em className="italic text-wine">Experiments.</em>
              </>
            }
            intro="Three case files — one completed student build and two planned systems. Presented honestly, with schematics instead of mock screenshots."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 flex flex-col gap-3 border-y border-charcoal/15 py-3 font-mono text-[8px] uppercase tracking-[0.2em] text-ash sm:flex-row sm:items-center sm:justify-between">
            <span>Case files — 03 entries</span>
            <span className="flex flex-wrap items-center gap-4 sm:gap-6">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-wine" aria-hidden="true" />
                Completed build
              </span>
              <span className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 border border-gold"
                  aria-hidden="true"
                />
                Planned project
              </span>
            </span>
          </div>
        </Reveal>

        <div className="mt-14 space-y-20 lg:mt-16 lg:space-y-28">
          {projects.map((project, index) => (
            <article
              key={project.id}
              aria-labelledby={`project-${project.id}`}
              className="relative"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-14">
                <Reveal
                  className={cx(
                    "lg:col-span-7",
                    index % 2 === 1 ? "lg:order-2" : "lg:order-1",
                  )}
                  delay={0.04}
                >
                  <ProjectArt project={project} />
                </Reveal>

                <Reveal
                  className={cx(
                    "lg:col-span-5",
                    index % 2 === 1 ? "lg:order-1" : "lg:order-2",
                  )}
                  delay={0.1}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-[2.6rem] leading-none text-wine/60">
                          {project.number}
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-ash">
                          {project.category}
                        </span>
                      </div>
                      <StatusBadge project={project} />
                    </div>

                    <h3
                      id={`project-${project.id}`}
                      className="mt-4 font-serif text-[clamp(2.3rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.02em] text-charcoal"
                    >
                      {project.name}
                    </h3>
                    <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-wine">
                      {project.kicker}
                    </p>

                    <p className="mt-5 text-[14px] leading-[1.8] text-ash">
                      {project.description}
                    </p>

                    <dl className="mt-6 border-t border-charcoal/15">
                      <div className="grid grid-cols-[78px_1fr] gap-4 border-b border-charcoal/10 py-3">
                        <dt className="pt-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-ash">
                          Problem
                        </dt>
                        <dd className="text-[12px] leading-relaxed text-charcoal/80">
                          {project.problem}
                        </dd>
                      </div>
                      <div className="grid grid-cols-[78px_1fr] gap-4 border-b border-charcoal/10 py-3">
                        <dt className="pt-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-ash">
                          Role
                        </dt>
                        <dd className="text-[12px] leading-relaxed text-charcoal/80">
                          {project.role}
                        </dd>
                      </div>
                      <div className="grid grid-cols-[78px_1fr] gap-4 border-b border-charcoal/10 py-3">
                        <dt className="pt-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-ash">
                          Stack
                        </dt>
                        <dd className="flex flex-wrap gap-x-2 gap-y-1.5">
                          {project.technologies.map((technology) => (
                            <span
                              key={technology}
                              className="border border-charcoal/15 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-charcoal/70"
                            >
                              {technology}
                            </span>
                          ))}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6">
                      <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-ash">
                        Key features
                      </p>
                      <ul className="mt-3 space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <li
                            key={feature}
                            className="flex items-baseline gap-3 text-[12px] leading-relaxed text-charcoal/80"
                          >
                            <span className="font-mono text-[8px] text-ochre">
                              {String(featureIndex + 1).padStart(2, "0")}
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.outcome ? (
                      <div className="mt-6 border-l-2 border-gold pl-4">
                        <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-ash">
                          Outcome
                        </p>
                        <p className="mt-2 font-serif text-[14px] italic leading-relaxed text-wine">
                          {project.outcome}
                        </p>
                      </div>
                    ) : null}

                    <div className="mt-7 flex flex-wrap gap-2.5">
                      <ProjectLink label="Source code" href={project.links.source} />
                      <ProjectLink label="Live demo" href={project.links.demo} />
                    </div>
                  </div>
                </Reveal>
              </div>
            </article>
          ))}
        </div>

        <Reveal delay={0.05}>
          <div className="mt-16 flex flex-col gap-3 border-t border-charcoal/15 pt-4 font-mono text-[8px] uppercase leading-relaxed tracking-[0.18em] text-ash sm:flex-row sm:items-start sm:justify-between">
            <p className="max-w-2xl">
              Schematic visuals are concept illustrations, not screenshots. Project
              links stay pending until verified public URLs are provided.
            </p>
            <span className="shrink-0">Source / Demo — configurable</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
