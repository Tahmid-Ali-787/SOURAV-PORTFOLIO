"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import ArrowLink from "@/components/ArrowLink";
import CornerTicks from "@/components/CornerTicks";
import HeroDrawing from "@/components/visuals/HeroDrawing";
import { hero } from "@/data/content";

const easing = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.12 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: easing },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const drawingY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const codeY = useTransform(scrollYProgress, [0, 1], [0, -74]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-ivory pb-14 pt-28 sm:pt-32 lg:pb-16 lg:pt-36"
    >
      {/* drafting environment */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="grid-drift blueprint-grid absolute inset-0 opacity-70"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 65% at 72% 38%, black 0%, transparent 76%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 72% 38%, black 0%, transparent 76%)",
          }}
        />
        <div
          className="blueprint-grid-fine absolute inset-0 opacity-45"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, transparent 34%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, transparent 34%)",
          }}
        />
        <div className="absolute -right-24 top-20 h-72 w-72 rotate-12 border border-gold/20 sm:h-96 sm:w-96" />
        <div className="absolute -right-6 top-40 h-40 w-40 rotate-12 border border-burgundy/10" />
      </div>

      <div className="shell relative z-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-12">
          <motion.div
            variants={container}
            initial={reduceMotion ? undefined : "hidden"}
            animate={reduceMotion ? undefined : "visible"}
            className="lg:col-span-7"
          >
            <motion.div
              variants={item}
              className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.28em] text-ash sm:text-[10px]"
            >
              <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
              {hero.eyebrow}
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={item}
              className="mt-7 font-serif text-[clamp(2.35rem,5.2vw,4.75rem)] leading-[0.96] tracking-[-0.03em] text-charcoal sm:mt-8"
            >
              <span className="block">
                {hero.headline.pre}{" "}
                <em className="italic text-wine">{hero.headline.accentOne}</em>
              </span>
              <span className="block">{hero.headline.middle}</span>
              <span className="block">
                <em className="italic text-wine">
                  {hero.headline.accentTwo.split(" ")[0]}
                </em>{" "}
                {hero.headline.accentTwo.split(" ").slice(1).join(" ")}
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-[33rem] text-[15px] leading-[1.8] text-ash sm:mt-8 sm:text-base"
            >
              <strong className="font-semibold text-charcoal">
                {hero.intro.lead}
              </strong>
              {hero.intro.rest}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <ArrowLink
                href="#projects"
                variant="solid"
                className="w-full sm:w-auto"
              >
                Explore My Work
              </ArrowLink>
              <ArrowLink
                href="#contact"
                variant="outline"
                className="w-full sm:w-auto"
              >
                Get In Touch
              </ArrowLink>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 flex max-w-md items-center gap-3 border-t border-charcoal/15 pt-5"
            >
              <span
                className="availability-dot h-1.5 w-1.5 shrink-0 bg-gold"
                aria-hidden="true"
              />
              <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.19em] text-wine">
                {hero.availability}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={item}
            initial={reduceMotion ? undefined : "hidden"}
            animate={reduceMotion ? undefined : "visible"}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-[430px] pb-10 pt-4 sm:max-w-[460px] sm:pb-14">
              <span className="absolute -right-3 top-1/3 hidden font-mono text-[8px] uppercase tracking-[0.4em] text-ash xl:block vertical-text">
                Sarwar Ahmed Sourav — Portfolio MMXXVI
              </span>

              <motion.div
                style={reduceMotion ? undefined : { y: drawingY }}
                className="relative"
              >
                <HeroDrawing className="h-auto w-full" />
              </motion.div>

              <motion.div
                style={reduceMotion ? undefined : { y: codeY }}
                className="absolute -right-1 top-0 z-20 w-[204px] border border-charcoal/25 bg-charcoal text-ivory shadow-[10px_10px_0_rgba(74,16,28,0.07)] sm:-right-4 sm:top-6 sm:w-[232px]"
              >
                <div className="flex items-center justify-between border-b border-ivory/10 px-3 py-2">
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/80" />
                    <span className="h-1.5 w-1.5 rounded-full bg-concrete/50" />
                    <span className="h-1.5 w-1.5 rounded-full bg-wine" />
                  </span>
                  <span className="font-mono text-[8px] tracking-[0.18em] text-ivory/65">
                    sourav.ts
                  </span>
                </div>
                <pre className="overflow-hidden px-3.5 py-3.5 font-mono text-[9px] leading-[1.85] sm:px-4 sm:text-[10px]">
                  <code>
                    <span className="text-gold">const</span>{" "}
                    <span className="text-ivory">sourav</span>{" "}
                    <span className="text-concrete/85">=</span>{" "}
                    <span className="text-concrete/85">{"{"}</span>
                    {"\n  "}
                    <span className="text-[#d9b8b0]">study</span>
                    <span className="text-concrete/85">:</span>{" "}
                    <span className="text-gold-soft">&quot;CSE&quot;</span>
                    <span className="text-concrete/85">,</span>
                    {"\n  "}
                    <span className="text-[#d9b8b0]">year</span>
                    <span className="text-concrete/85">:</span>{" "}
                    <span className="text-[#d9b8b0]">3</span>
                    <span className="text-concrete/85">,</span>
                    {"\n  "}
                    <span className="text-[#d9b8b0]">focus</span>
                    <span className="text-concrete/85">:</span>{" "}
                    <span className="text-gold-soft">&quot;web&quot;</span>
                    <span className="text-concrete/85">,</span>
                    {"\n  "}
                    <span className="text-[#d9b8b0]">build</span>
                    <span className="text-concrete/85">:</span>{" "}
                    <span className="text-concrete/85">() =&gt;</span>{" "}
                    <span className="text-gold-soft">&quot;ideas&quot;</span>
                    <span className="text-concrete/85">,</span>
                    {"\n"}
                    <span className="text-concrete/85">{"}"}</span>
                    <span className="text-concrete/85">;</span>
                    <span className="ml-1 inline-block h-2.5 w-1 animate-pulse bg-gold/80 align-middle" />
                  </code>
                </pre>
                <div className="flex items-center justify-between border-t border-ivory/10 px-3 py-1.5 font-mono text-[7px] uppercase tracking-[0.2em] text-ivory/65">
                  <span>TypeScript</span>
                  <span>UTF—8</span>
                </div>
              </motion.div>

              <motion.div
                style={reduceMotion ? undefined : { y: panelY }}
                className="absolute -bottom-6 left-0 z-20 w-[252px] border border-gold/30 bg-burgundy p-5 text-ivory shadow-[14px_14px_0_rgba(74,16,28,0.08)] sm:-bottom-1 sm:-left-2 sm:w-[272px]"
              >
                <CornerTicks className="text-gold/60" size="h-2 w-2" />
                <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.26em] text-gold">
                  <span>Identity / 01</span>
                  <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
                </div>
                <dl className="mt-3.5 border-t border-ivory/10">
                  {hero.identity.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 border-b border-ivory/10 py-2"
                    >
                      <dt className="font-mono text-[7px] uppercase tracking-[0.2em] text-ivory/60">
                        {row.label}
                      </dt>
                      <dd className="text-right text-[10px] leading-snug tracking-wide text-ivory/85">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.2em] text-ivory/55">
                  <span>File SAS—001</span>
                  <span>Rev. 2026</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-charcoal/10 pt-5 sm:flex-row sm:items-end sm:justify-between lg:mt-16">
          <a
            href="#about"
            className="group flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.28em] text-ash transition-colors hover:text-wine"
          >
            <span className="relative flex h-9 w-4 justify-center overflow-hidden">
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-charcoal/15" />
              <span className="scroll-line absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-wine" />
            </span>
            {hero.scrollLabel}
          </a>

          <div className="flex items-center gap-4 font-mono text-[8px] uppercase tracking-[0.24em] text-ash sm:gap-6">
            <span>{hero.sheetLabel}</span>
            <span className="h-3 w-px bg-charcoal/20" aria-hidden="true" />
            <span>{hero.editionLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
