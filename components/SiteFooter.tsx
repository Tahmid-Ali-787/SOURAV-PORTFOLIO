import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react";
import FooterDrawing from "@/components/visuals/FooterDrawing";
import {
  footer,
  footerNav,
  site,
  socialLinks,
} from "@/data/content";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-maroon text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-light opacity-25"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 80%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 80%)",
        }}
      />

      <div className="shell relative pt-16 sm:pt-20">
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.28em] text-gold">
              <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
              End of document / 12
            </div>

            <a
              href="#home"
              className="mt-7 block font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.94] tracking-[-0.03em] text-ivory transition-colors duration-500 hover:text-gold-soft"
            >
              SARWAR AHMED
              <span className="block">
                SOURAV<span className="text-gold">.</span>
              </span>
            </a>

            <p className="mt-5 max-w-md font-mono text-[8px] uppercase leading-relaxed tracking-[0.22em] text-ivory/60">
              {footer.tagline}
            </p>

            <a
              href={`mailto:${site.email}`}
              className="group mt-8 inline-flex max-w-full items-center gap-3 font-serif text-lg text-ivory/85 transition-colors hover:text-gold-soft sm:text-xl"
            >
              <Mail
                aria-hidden="true"
                strokeWidth={1.2}
                className="h-4 w-4 shrink-0 text-gold"
              />
              <span className="break-all border-b border-ivory/20 pb-1 transition-colors group-hover:border-gold">
                {site.email}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-5">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.26em] text-gold">
                Index
              </p>
              <ul className="mt-4 space-y-2.5">
                {footerNav.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="group inline-flex items-center gap-2 font-sans text-[12px] text-ivory/60 transition-colors hover:text-ivory"
                    >
                      {item.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.3}
                        className="h-2.5 w-2.5 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              {socialLinks.length > 0 ? (
                <div className="mt-6">
                  <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-gold">
                    Elsewhere
                  </p>
                  <ul className="mt-3 space-y-2">
                    {socialLinks.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="font-sans text-[12px] text-ivory/60 transition-colors hover:text-ivory"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.26em] text-gold">
                Studio
              </p>
              <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-ivory/60">
                <MapPin
                  aria-hidden="true"
                  strokeWidth={1.3}
                  className="mt-0.5 h-3 w-3 shrink-0 text-gold/80"
                />
                Habiganj, Bangladesh
              </p>
              <p className="mt-3 text-[12px] leading-relaxed text-ivory/60">
                Available for learning collaborations and student projects.
              </p>

              <a
                href="#home"
                className="group mt-6 inline-flex items-center gap-2 border border-ivory/20 px-3 py-2 font-mono text-[8px] uppercase tracking-[0.18em] text-ivory/60 transition-colors hover:border-gold hover:text-gold"
              >
                <ArrowUp
                  aria-hidden="true"
                  strokeWidth={1.4}
                  className="h-3 w-3 transition-transform duration-500 group-hover:-translate-y-0.5"
                />
                Back to top
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className="relative mt-2 h-[150px] overflow-hidden sm:h-[200px]"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 38%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 38%)",
        }}
      >
        <FooterDrawing className="h-full w-full" />
      </div>

      <div className="relative border-t border-ivory/10">
        <div className="shell flex flex-col gap-2 py-5 font-mono text-[8px] uppercase tracking-[0.16em] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{footer.credit}</span>
            <span className="hidden h-3 w-px bg-ivory/15 sm:block" aria-hidden="true" />
            <span>SAS / MMXXVI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
