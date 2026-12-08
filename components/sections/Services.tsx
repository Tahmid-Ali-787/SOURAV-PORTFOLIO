import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/content";

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-burgundy py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-light opacity-60"
        style={{
          maskImage: "radial-gradient(ellipse at 85% 0%, black, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 85% 0%, black, transparent 70%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-20 hidden select-none font-serif text-[15rem] leading-none text-outline-ivory opacity-40 lg:block"
      >
        08
      </span>

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            id="services-heading"
            tone="dark"
            index="08"
            label="Service Directory"
            title={
              <>
                Areas Where I Can{" "}
                <em className="italic text-gold-soft">Contribute.</em>
              </>
            }
            intro="Six focused ways to help bring a web idea into a clear, responsive, and usable form."
          />
        </Reveal>

        <div className="mt-12 border-t border-ivory/20 lg:mt-16">
          {services.map((service, index) => (
            <Reveal key={service} delay={index * 0.04}>
              <a
                href="#contact"
                className="group grid grid-cols-[30px_1fr_auto] items-center gap-4 border-b border-ivory/15 py-5 transition-colors duration-500 hover:bg-ivory/[0.045] sm:grid-cols-[56px_1fr_auto] sm:gap-6 sm:py-6"
              >
                <span className="font-mono text-[9px] tracking-[0.16em] text-gold">
                  0{index + 1}
                </span>
                <span className="min-w-0 font-serif text-[clamp(1.25rem,2.7vw,2.05rem)] leading-tight text-ivory/85 transition-all duration-500 ease-editorial group-hover:translate-x-1 group-hover:text-ivory">
                  {service}
                </span>
                <span className="flex items-center gap-2.5 font-mono text-[8px] uppercase tracking-[0.18em] text-gold transition-colors duration-300 group-hover:text-gold-soft">
                  <span className="hidden lg:inline">Enquire</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.4}
                    className="h-4 w-4 transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05}>
          <div className="mt-7 flex flex-col gap-3 font-mono text-[8px] uppercase leading-relaxed tracking-[0.18em] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Every engagement is scoped individually — student projects welcome.
            </span>
            <span className="flex items-center gap-2 text-ivory/55">
              <span
                className="availability-dot h-1.5 w-1.5 bg-gold"
                aria-hidden="true"
              />
              Open for collaboration
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
