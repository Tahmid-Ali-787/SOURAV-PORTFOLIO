"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  PenLine,
} from "lucide-react";
import CornerTicks from "@/components/CornerTicks";
import { contact, site } from "@/data/content";
import { cx } from "@/lib/cx";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.subject.trim().length < 2) {
    errors.subject = "Please add a short subject.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters.";
  }

  return errors;
}

const inputClass =
  "w-full border-b border-charcoal/25 bg-transparent py-2.5 text-[14px] text-charcoal placeholder:text-ash transition-colors duration-300 focus:border-wine focus-visible:outline-wine";

const labelClass =
  "flex items-baseline justify-between font-mono text-[8px] uppercase tracking-[0.22em] text-ash";

export default function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "error" | "ready">("idle");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const mailtoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (status === "ready") {
      mailtoRef.current?.focus();
    }
  }, [status]);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    if (status === "ready") {
      setStatus("idle");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");

      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.subject) subjectRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();

      return;
    }

    setStatus("ready");
  };

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    values.subject.trim() || "Portfolio enquiry",
  )}&body=${encodeURIComponent(
    `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`,
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-maroon py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-light opacity-50"
        style={{
          maskImage: "radial-gradient(ellipse at 20% 30%, black, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 20% 30%, black, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rotate-12 border border-gold/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-16 hidden select-none font-serif text-[13rem] leading-none text-outline-ivory opacity-40 lg:block"
      >
        11
      </span>

      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
              <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold">
                <span className="text-ivory/80">11</span> — Contact
              </p>
            </div>

            <h2
              id="contact-heading"
              className="mt-7 font-serif text-[clamp(2.1rem,4.3vw,3.6rem)] leading-[1.06] tracking-[-0.025em] text-ivory"
            >
              Have an Idea?
              <br />
              Let&apos;s Connect and
              <br />
              Build Something
              <br />
              <em className="italic text-gold-soft">Meaningful!</em>
            </h2>

            <p className="mt-7 max-w-lg text-[14px] leading-[1.85] text-ivory/60">
              {contact.description}
            </p>

            <div className="mt-10">
              <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-gold">
                Email
              </p>
              <a
                href={`mailto:${site.email}`}
                className="group mt-2 inline-flex max-w-full items-center gap-3 break-all font-serif text-[clamp(1.25rem,2.2vw,1.7rem)] text-ivory transition-colors duration-300 hover:text-gold-soft"
              >
                <Mail
                  aria-hidden="true"
                  strokeWidth={1.2}
                  className="h-4 w-4 shrink-0 text-gold"
                />
                <span className="underline decoration-gold/40 decoration-1 underline-offset-[6px] transition-colors group-hover:decoration-gold">
                  {site.email}
                </span>
              </a>
            </div>

            <dl className="mt-9 border-t border-ivory/15">
              <div className="grid grid-cols-[110px_1fr] gap-4 border-b border-ivory/10 py-3.5">
                <dt className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-ivory/60">
                  <Clock3 aria-hidden="true" strokeWidth={1.3} className="h-3 w-3 text-gold/70" />
                  Reply time
                </dt>
                <dd className="text-[12px] text-ivory/75">{site.replyTime}</dd>
              </div>
              <div className="grid grid-cols-[110px_1fr] gap-4 border-b border-ivory/10 py-3.5">
                <dt className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-ivory/60">
                  <CheckCircle2 aria-hidden="true" strokeWidth={1.3} className="h-3 w-3 text-gold/70" />
                  Available for
                </dt>
                <dd className="text-[12px] leading-relaxed text-ivory/75">
                  {site.availability}
                </dd>
              </div>
              <div className="grid grid-cols-[110px_1fr] gap-4 border-b border-ivory/10 py-3.5">
                <dt className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-ivory/60">
                  <MapPin aria-hidden="true" strokeWidth={1.3} className="h-3 w-3 text-gold/70" />
                  Based in
                </dt>
                <dd className="text-[12px] text-ivory/75">{site.location}</dd>
              </div>
            </dl>

            <p className="mt-6 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.2em] text-ivory/60">
              <span className="availability-dot h-1.5 w-1.5 bg-gold" aria-hidden="true" />
              Open to learning opportunities &amp; collaborations
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative border border-gold/30 bg-ivory p-6 text-charcoal sm:p-8 lg:p-10">
              <CornerTicks className="text-wine/35" />

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/15 pb-4">
                <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-wine">
                  Project enquiry / Form 01
                </p>
                <span className="border border-charcoal/15 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.16em] text-ash">
                  Local validation only
                </span>
              </div>

              <form noValidate onSubmit={handleSubmit} className="mt-7">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      <span>Name</span>
                      <span className="text-gold" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      aria-required="true"
                      placeholder="Your name"
                      className={cx(inputClass, errors.name && "border-wine")}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-wine"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      <span>Email</span>
                      <span className="text-gold" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      aria-required="true"
                      placeholder="you@example.com"
                      className={cx(inputClass, errors.email && "border-wine")}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-wine"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="contact-subject" className={labelClass}>
                    <span>Subject</span>
                    <span className="text-gold" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={subjectRef}
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(event) => updateField("subject", event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                    aria-required="true"
                    placeholder="A short subject"
                    className={cx(inputClass, errors.subject && "border-wine")}
                  />
                  {errors.subject ? (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-wine"
                    >
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div className="mt-6">
                  <label htmlFor="contact-message" className={labelClass}>
                    <span>Message</span>
                    <span className="text-gold" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    aria-required="true"
                    placeholder="Tell me what you have in mind…"
                    className={cx(inputClass, "resize-none", errors.message && "border-wine")}
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-wine"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div aria-live="polite" className="mt-6">
                  {status === "error" ? (
                    <p
                      role="alert"
                      className="border border-wine/30 bg-wine/[0.04] px-3 py-2.5 font-mono text-[8px] uppercase tracking-[0.14em] text-wine"
                    >
                      Please check the highlighted fields and try again.
                    </p>
                  ) : null}

                  {status === "ready" ? (
                    <div className="border border-gold/70 bg-paper/70 p-4">
                      <div className="flex items-center gap-2 text-wine">
                        <CheckCircle2
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="h-3.5 w-3.5"
                        />
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em]">
                          Draft validated
                        </p>
                      </div>
                      <p className="mt-2 text-[11.5px] leading-[1.7] text-ash">
                        No server is connected, so nothing has been sent. Open your
                        email app to send the prepared draft and complete the
                        conversation there.
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <a
                          ref={mailtoRef}
                          href={mailtoHref}
                          className="group inline-flex items-center gap-2 border border-burgundy bg-burgundy px-4 py-2.5 font-mono text-[8px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-charcoal"
                        >
                          Open email draft
                          <ArrowUpRight
                            aria-hidden="true"
                            strokeWidth={1.4}
                            className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </a>
                        <button
                          type="button"
                          onClick={() => setStatus("idle")}
                          className="inline-flex items-center gap-2 px-2 py-2.5 font-mono text-[8px] uppercase tracking-[0.16em] text-ash transition-colors hover:text-wine"
                        >
                          <PenLine aria-hidden="true" strokeWidth={1.4} className="h-3 w-3" />
                          Edit message
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="group mt-6 flex w-full items-center justify-between gap-4 border border-burgundy bg-burgundy px-5 py-4 font-mono text-[9px] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:border-charcoal hover:bg-charcoal"
                >
                  <span>Prepare message</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.4}
                    className="h-4 w-4 transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>

                <p className="mt-3 font-mono text-[8px] leading-relaxed tracking-[0.08em] text-ash">
                  {contact.formNote}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
