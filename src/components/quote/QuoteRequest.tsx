"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { BRAND, TRADE_DESK, quoteLines, quoteSubject, sized, whatsappLink } from "@/lib/catalog";
import { RECAPTCHA_SITE_KEY, useEmailForm } from "@/lib/emailjs";
import { actions, useStore } from "@/lib/store";
import { Icon } from "../Icon";
import { Recaptcha } from "../home/Recaptcha";
import { toast } from "../Toast";
import { WhatsAppLink } from "../WhatsAppLink";

const INCOTERMS = [
  { value: "FOB Islamabad", label: "FOB Islamabad (you arrange freight)" },
  { value: "CIF", label: "CIF (we ship to your port)" },
  { value: "DDP", label: "DDP (delivered, duties paid)" },
  { value: "Not sure", label: "Not sure yet: advise me" },
];

const NEXT_STEPS = [
  ["schedule", "Costing within one business day", "Unit prices, tooling, lead times and freight for your list."],
  ["inventory_2", "Sample before bulk", "A pre-production sample in your leather and branding for sign-off."],
  ["local_shipping", "Production and shipping", "Batch made, inspected and shipped on your chosen Incoterm."],
];

const LABEL = "block font-label-sm text-label-sm uppercase text-primary mb-1.5";
const FIELD =
  "w-full bg-surface-container-lowest border border-outline-variant px-3.5 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary";
const CARD = "border border-outline-variant bg-surface-container-low p-space-lg";

/** The quote list (quantities, remove) plus the buyer and shipping form that emails it to the export desk. */
export function QuoteRequest() {
  const { quote, quoteNotes } = useStore();
  const { status, error, send, captchaRef, setCaptcha } = useEmailForm();
  const rows = quote.flatMap((item) => {
    const subject = quoteSubject(item);
    return subject ? [{ item, subject }] : [];
  });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const company = String(data.get("company") ?? "");
    const field = (name: string) => String(data.get(name) ?? "").trim() || "—";
    const sent = await send({
      form: "Quote",
      subject: `Quote request: ${company}`,
      name: field("name"),
      replyTo: String(data.get("email")),
      details: {
        Company: company,
        Name: field("name"),
        Email: field("email"),
        Country: field("country"),
        "Phone / WhatsApp": field("phone"),
        Incoterm: field("incoterm"),
        "Target delivery": field("date"),
        Items: rows.length ? `\n${quoteLines(quote).join("\n")}` : "None listed",
        Message: quoteNotes || "—",
      },
    });
    if (!sent) return;
    toast(`Quote request sent for ${company}. We reply within one business day.`);
    form.reset();
    actions.clearQuote();
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-mobile md:gap-gutter items-start">
      <div className="xl:col-span-8 min-w-0 flex flex-col gap-space-lg">
        <section aria-labelledby="quote-list-title" className={CARD}>
          <div className="flex items-center justify-between gap-space-sm pb-space-md mb-space-md border-b border-outline-variant">
            <h2 id="quote-list-title" className="font-headline-sm text-headline-sm text-primary">
              Your Quote List
            </h2>
            <span className="whitespace-nowrap font-label-sm text-label-sm uppercase text-secondary">
              {rows.length} {rows.length === 1 ? "item" : "items"}
            </span>
          </div>
          {rows.length === 0 ? (
            <div className="py-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Your list is empty. Add styles from the catalogue, or just describe what you need below.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-1 whitespace-nowrap border border-primary text-primary px-5 py-2.5 font-label-md text-label-md uppercase hover:bg-primary hover:text-on-primary transition-colors"
              >
                Browse products
                <Icon name="arrow_forward" className="text-[16px]" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-outline-variant">
              {rows.map(({ item, subject }) => (
                <li key={item.key} className="py-space-md first:pt-0 last:pb-0 flex gap-space-md">
                  <Link
                    href={subject.href}
                    className="w-20 h-20 shrink-0 bg-surface-container-lowest border border-outline-variant overflow-hidden"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full ${subject.cutout ? "object-contain mix-blend-multiply" : "object-cover"}`}
                      alt={subject.imageAlt}
                      src={sized(subject.image, 160)}
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start justify-between gap-space-sm">
                    <div className="min-w-0">
                      <p className="font-label-sm text-label-sm uppercase text-secondary">Art # {subject.code}</p>
                      <Link href={subject.href} className="font-body-md text-body-md font-semibold text-primary hover:text-secondary">
                        {subject.name}
                      </Link>
                      {item.details.length > 0 && (
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                          {item.details.map((d) => `${d.label}: ${d.value}`).join(" · ")}
                        </p>
                      )}
                      {item.qty < subject.moq && !item.details.some((d) => d.label === "Request") && (
                        <p className="font-body-sm text-body-sm text-secondary mt-0.5">
                          Below MOQ ({subject.moq} {subject.unit}): quoted as a trial run.
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-space-sm shrink-0">
                      <label className="sr-only" htmlFor={`qty-${item.key}`}>
                        Quantity of {subject.name}
                      </label>
                      <input
                        id={`qty-${item.key}`}
                        type="number"
                        inputMode="numeric"
                        min={1}
                        value={item.qty}
                        onChange={(e) => actions.setQuoteQty(item.key, Number(e.target.value))}
                        className="w-24 border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary"
                      />
                      <span className="w-12 font-body-sm text-body-sm text-on-surface-variant">{subject.unit}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${subject.name} from quote`}
                        onClick={() => actions.removeQuote(item.key)}
                        className="p-1.5 text-on-surface-variant hover:text-error"
                      >
                        <Icon name="delete" className="text-[20px]" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <form aria-labelledby="quote-form-title" className={`${CARD} flex flex-col gap-space-md`} onSubmit={submit}>
          <h2 id="quote-form-title" className="font-headline-sm text-headline-sm text-primary">
            Your Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div>
              <label className={LABEL} htmlFor="q-company">
                Company / Brand *
              </label>
              <input className={FIELD} id="q-company" name="company" autoComplete="organization" required />
            </div>
            <div>
              <label className={LABEL} htmlFor="q-name">
                Your Name *
              </label>
              <input className={FIELD} id="q-name" name="name" autoComplete="name" required />
            </div>
            <div>
              <label className={LABEL} htmlFor="q-email">
                Email *
              </label>
              <input className={FIELD} id="q-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div>
              <label className={LABEL} htmlFor="q-country">
                Country *
              </label>
              <input className={FIELD} id="q-country" name="country" autoComplete="country-name" required />
            </div>
            <div>
              <label className={LABEL} htmlFor="q-phone">
                Phone / WhatsApp
              </label>
              <input className={FIELD} id="q-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div>
              <label className={LABEL} htmlFor="q-incoterm">
                Shipping Terms
              </label>
              <select className={FIELD} id="q-incoterm" name="incoterm" defaultValue="Not sure">
                {INCOTERMS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL} htmlFor="q-date">
                Target Delivery Date
              </label>
              <input className={FIELD} id="q-date" name="date" type="date" />
            </div>
          </div>
          <div>
            <label className={LABEL} htmlFor="q-message">
              Message
            </label>
            <textarea
              className={`${FIELD} resize-y min-h-28`}
              id="q-message"
              name="message"
              placeholder="Leathers, colours, size split, branding, packaging, or anything else we should know."
              value={quoteNotes}
              onChange={(e) => actions.setQuoteNotes(e.target.value)}
            />
          </div>
          <p className="flex items-start gap-2 p-space-sm border border-dashed border-outline-variant font-body-sm text-body-sm text-on-surface-variant">
            <Icon name="attach_file" className="text-[18px] text-secondary shrink-0" />
            <span>
              Tech packs, sketches or artwork: reply to our confirmation email or send them to{" "}
              <a className="text-secondary font-semibold hover:underline" href={`mailto:${TRADE_DESK.email}`}>
                {TRADE_DESK.email}
              </a>
              .
            </span>
          </p>
          {RECAPTCHA_SITE_KEY && <Recaptcha ref={captchaRef} siteKey={RECAPTCHA_SITE_KEY} onToken={setCaptcha} />}
          <button
            type="submit"
            disabled={status !== "idle"}
            aria-live="polite"
            className={`w-full inline-flex items-center justify-center gap-2 py-4 font-label-md text-label-md uppercase text-on-primary transition-colors disabled:cursor-default ${
              status === "idle" ? "bg-primary hover:bg-primary-container" : "bg-secondary"
            }`}
          >
            <Icon
              name={status === "idle" ? "send" : status === "sending" ? "progress_activity" : "check_circle"}
              className={`text-[18px] ${status === "sending" ? "animate-spin" : ""}`}
            />
            {status === "idle" ? "Send Quote Request" : status === "sending" ? "Sending…" : "Request Sent"}
          </button>
          {error && (
            <p role="alert" className="font-body-sm text-body-sm text-error flex items-start gap-1.5">
              <Icon name="error" className="text-[16px] shrink-0" />
              {error}
            </p>
          )}
        </form>
      </div>

      <aside className="xl:col-span-4 min-w-0 flex flex-col gap-space-lg xl:sticky xl:top-32">
        <div className="bg-primary text-on-primary p-space-lg flex flex-col gap-space-md">
          <div>
            <p className="font-label-sm text-label-sm uppercase text-secondary-container mb-1">Islamabad Export Desk</p>
            <p className="font-headline-sm text-headline-sm">Talk to us directly</p>
          </div>
          <WhatsAppLink className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-secondary-container text-primary px-5 py-3 font-label-md text-label-md uppercase hover:bg-secondary-fixed-dim transition-colors">
            <Icon name="chat" className="text-[18px]" />
            {rows.length ? "Send list on WhatsApp" : "Chat on WhatsApp"}
          </WhatsAppLink>
          <ul className="flex flex-col gap-space-sm font-body-sm text-body-sm">
            <li className="flex items-start gap-2">
              <Icon name="mail" className="text-[18px] text-secondary-container shrink-0" />
              <a className="hover:underline break-all" href={`mailto:${TRADE_DESK.email}`}>
                {TRADE_DESK.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Icon name="call" className="text-[18px] text-secondary-container shrink-0" />
              <a className="hover:underline" href={TRADE_DESK.tel}>
                {TRADE_DESK.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Icon name="location_on" className="text-[18px] text-secondary-container shrink-0" />
              <span>{TRADE_DESK.address}</span>
            </li>
          </ul>
          <a
            className="inline-flex items-center justify-center whitespace-nowrap border border-on-primary/40 px-5 py-3 font-label-md text-label-md uppercase hover:bg-on-primary hover:text-primary transition-colors"
            href={whatsappLink(`Hello ${BRAND} export desk, I'd like to book a factory visit in Islamabad.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a Factory Visit
          </a>
        </div>
        <div className={CARD}>
          <p className="font-label-md text-label-md uppercase text-primary mb-space-md">What happens next</p>
          <ol className="flex flex-col gap-space-md">
            {NEXT_STEPS.map(([icon, title, text]) => (
              <li key={title} className="flex items-start gap-space-sm">
                <Icon name={icon} className="text-secondary shrink-0" />
                <span>
                  <strong className="block font-body-md text-body-md text-primary font-semibold">{title}</strong>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}
