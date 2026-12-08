"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, site } from "@/data/content";
import { cx } from "@/lib/cx";

const easing = [0.22, 1, 0.36, 1] as const;

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-40% 0px -54% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusables = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>("a[href]"),
      ).filter((element) => element.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      menuButtonRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
          scrolled || open
            ? "border-charcoal/10 bg-ivory/95 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gold"
          style={{ scaleX: progress }}
        />

        <div className="shell flex h-[68px] items-center justify-between gap-4 lg:h-[84px] lg:gap-8">
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="flex h-9 w-9 items-center justify-center border border-burgundy bg-burgundy text-ivory transition-colors duration-500 group-hover:bg-wine lg:h-10 lg:w-10">
              <span className="font-serif text-[15px] leading-none">SA</span>
            </span>
            <span className="leading-none">
              <span className="block font-serif text-[12px] tracking-[0.12em] text-charcoal sm:text-[14px] lg:text-[15px]">
                SARWAR AHMED SOURAV
              </span>
              <span className="mt-1.5 hidden font-mono text-[8px] uppercase tracking-[0.28em] text-ash sm:block">
                CSE Undergraduate / Portfolio 2026
              </span>
              <span className="sr-only">— back to top</span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 lg:flex xl:gap-8"
          >
            {navItems.map((item) => {
              const isActive = active === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-active={isActive}
                  aria-current={isActive ? "location" : undefined}
                  className={cx(
                    "nav-link font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300",
                    isActive
                      ? "text-wine"
                      : "text-charcoal/65 hover:text-wine",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="#contact"
              className="group hidden items-center gap-3 border border-burgundy/35 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.2em] text-charcoal transition-colors duration-500 hover:bg-burgundy hover:text-ivory xl:inline-flex"
            >
              Let&apos;s Connect
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="h-3 w-3 transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-wine hover:text-wine lg:hidden"
            >
              {open ? (
                <X aria-hidden="true" strokeWidth={1.4} className="h-4 w-4" />
              ) : (
                <Menu
                  aria-hidden="true"
                  strokeWidth={1.4}
                  className="h-4 w-4"
                />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={menuRef}
            id="mobile-navigation"
            key="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: easing }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ivory lg:hidden"
          >
            <div className="shell flex min-h-svh flex-col pb-10 pt-24">
              <div className="flex items-center justify-between border-b border-charcoal/10 pb-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ash">
                <span>Navigation</span>
                <span>{String(navItems.length).padStart(2, "0")} sections</span>
              </div>

              <nav aria-label="Mobile" className="mt-2 flex flex-col">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    data-active={active === item.id}
                    aria-current={active === item.id ? "location" : undefined}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.05 + index * 0.055,
                      ease: easing,
                    }}
                    className="group flex items-baseline justify-between border-b border-charcoal/10 py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[9px] tracking-[0.15em] text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cx(
                          "font-serif text-[1.9rem] leading-none transition-colors",
                          active === item.id
                            ? "text-wine"
                            : "text-charcoal group-hover:text-wine",
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.3}
                      className="h-4 w-4 text-ash transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-wine"
                    />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto pt-12">
                <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-ash">
                  Start a conversation
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 inline-block break-all font-serif text-xl text-wine underline decoration-gold/50 underline-offset-4"
                >
                  {site.email}
                </a>
                <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.24em] text-ash">
                  {site.location}
                </p>
                <p className="mt-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-wine">
                  <span
                    className="availability-dot h-1.5 w-1.5 bg-gold"
                    aria-hidden="true"
                  />
                  Available for collaboration
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
