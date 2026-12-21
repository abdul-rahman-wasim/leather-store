"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BRAND,
  CONTRACT_ARTICLES,
  TRADE_DESK,
  TRANSIT_DAYS,
  articleHref,
  contractSpec,
  formatDays,
  whatsappLink,
} from "@/lib/catalog";
import { FAQ } from "@/lib/faq";
import { Icon } from "./Icon";
import { WhatsAppLink } from "./WhatsAppLink";

type ReplyLink = { href: string; label: string };
type Reply = { text: string; link?: ReplyLink };
type Message = { id: number; from: "buyer" | "desk"; text: string; query?: string; link?: ReplyLink };

const QUICK_PROMPTS = [
  { label: "Get a Quote", text: "How do I request a quote?" },
  { label: "MOQs", text: "What are your minimum order quantities?" },
  { label: "Samples", text: "Can I get a sample before a bulk order?" },
  { label: "Packaging", text: "Can you supply branded packaging?" },
  { label: "Shipping", text: "How long does DDP air freight take to the UK and US?" },
  { label: "Factory Visit", text: "Can we audit or tour the factory?" },
];

/** Words a buyer might use for each contract line. */
const ARTICLE_WORDS: Record<string, RegExp> = {
  "CH-101": /boot|shoe|derby|oxford|footwear|welt|loafer/,
  "CH-204": /harness|dog|canine|k-?9|leash|lead set|collar|\btack\b/,
  "CH-308": /jacket|aviator|outerwear|coat|bomber|shearling|garment/,
  "CH-412": /belt|watch|strap|small goods/,
  "CH-515": /bag|duffle|duffel|luggage|holdall|weekender/,
  "CH-620": /brass|buckle|hardware|d-?ring|foundry|casting/,
};

const faqAnswer = (question: RegExp) => FAQ.flatMap((s) => s.items).find((i) => question.test(i.q))!.a;

/** Automated first answer from site data; every reply also offers a personal follow-up on WhatsApp. */
function replyTo(query: string): Reply {
  const q = query.toLowerCase();
  const article = CONTRACT_ARTICLES.find((a) => q.includes(a.code.toLowerCase()) || ARTICLE_WORDS[a.code]?.test(q));

  if (/^(hi|hello|hey|salaam|assalam)/.test(q))
    return { text: "Hello! Ask me about MOQs, samples, pricing, packaging, shipping or a specific product line." };
  if (/(request|get|send|make)\b.{0,12}\bquote|quote list|how (do|can) i order|place an order/.test(q))
    return { text: faqAnswer(/place an order/), link: { href: "/contact", label: "Request a quote" } };
  if (article && !/retail|single|one (pair|piece)|ship|freight|transit|deliver|pay|nda|visit|audit|certif|packag|dust|box|tag/.test(q))
    return {
      text: `${article.code} ${article.name}: MOQ ${article.moq} ${article.unit.toLowerCase()}, samples in ${contractSpec(article.specs, /sample/i)}, production ${contractSpec(article.specs, /production/i)}. Indicative volume pricing and finish options are on its category page.`,
      link: { href: articleHref(article.code), label: `View ${article.line}` },
    };
  if (/moq|minimum|how many|quantity/.test(q))
    return { text: faqAnswer(/minimum order/), link: { href: "/products", label: "Compare product lines" } };
  if (/swatch/.test(q)) return { text: faqAnswer(/swatches/), link: { href: "/products", label: "Browse product lines" } };
  if (/sample|prototype/.test(q)) {
    const fee = /fee|cost|price|charge/.test(q);
    return {
      text: fee ? faqAnswer(/sample fee/) : `${faqAnswer(/sample before/)} ${faqAnswer(/samples take/)}`,
      link: { href: "/faq#samples", label: "Sample FAQ" },
    };
  }
  if (/packag|box|dust ?bag|hang ?tag|poly ?bag|gift/.test(q))
    return { text: faqAnswer(/branded packaging/), link: { href: "/manufacturing#quote-estimator", label: "Price packaging in the estimator" } };
  if (/logo|brand|label|deboss|emboss|foil|private/.test(q))
    return { text: faqAnswer(/private-label branding/), link: { href: "/manufacturing#quote-estimator", label: "Open the quote estimator" } };
  if (/pay|deposit|invoice|\bterms\b|l\/c|bank|transfer/.test(q))
    return { text: faqAnswer(/payment terms/), link: { href: "/faq#pricing", label: "Pricing & payment FAQ" } };
  if (/price|cost|quote|pricing|cheap|discount/.test(q))
    return { text: faqAnswer(/prices on the site/), link: { href: "/manufacturing#quote-estimator", label: "Open the quote estimator" } };
  if (/freight|ship|deliver|transit|\bair\b|\bsea\b|lead time|how long/.test(q) && !/incoterm|\bfob\b|\bcif\b/.test(q))
    return {
      text: `Air freight from Islamabad takes ${formatDays(TRANSIT_DAYS.uk)} days to the UK, ${formatDays(TRANSIT_DAYS.eu)} to the EU and ${formatDays(TRANSIT_DAYS.us)} to the US after production, duties pre-paid on DDP. Production times are listed on each category page; ocean freight is quoted per order.`,
      link: { href: "/faq#shipping", label: "Shipping FAQ" },
    };
  if (/incoterm|\bfob\b|\bcif\b|ddp|dut(y|ies)|customs/.test(q))
    return { text: faqAnswer(/Incoterms/), link: { href: "/faq#shipping", label: "Shipping FAQ" } };
  if (/nda|confidential/.test(q)) return { text: faqAnswer(/NDA/) };
  if (/visit|audit|tour|factory|facility|workshop|process|quality|qc|inspect/.test(q))
    return { text: faqAnswer(/visit or audit/), link: { href: "/manufacturing", label: "How we manufacture" } };
  if (/certif|sedex|iso|reach|lwg|complian/.test(q))
    return { text: faqAnswer(/certifications/), link: { href: "/faq#quality", label: "Quality & compliance FAQ" } };
  if (/tech ?pack|design|sketch|custom|own/.test(q))
    return { text: faqAnswer(/work from my design/), link: { href: "/guides/leather-goods-tech-pack", label: "Tech pack guide" } };
  if (/capacity|volume|how much can/.test(q)) return { text: faqAnswer(/How much can you produce/) };
  if (/retail|shop|single|one (pair|piece)|just one|personal/.test(q))
    return {
      text: "We're a trade-only manufacturer, so we don't sell single pieces. Brands and retailers can order from the MOQ, and samples can be ordered singly before a bulk run.",
      link: { href: "/products", label: "See MOQs by product" },
    };
  if (/order|rfq|buy|start/.test(q))
    return { text: faqAnswer(/place an order/), link: { href: "/contact", label: "Get a quote" } };
  return {
    text: "That one needs a person. Send it to the export desk on WhatsApp for a personal reply, or browse the FAQ.",
    link: { href: "/faq", label: "Read the FAQ" },
  };
}

function DeskAvatar({ size = "w-8 h-8 text-[10px]" }: { size?: string }) {
  return (
    <div
      className={`${size} rounded-full bg-primary-container text-secondary-container shrink-0 flex items-center justify-center font-headline font-semibold border border-gold/50 mt-1 shadow-sm`}
    >
      CH
    </div>
  );
}

export function Concierge() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const streamRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);
  const replyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(replyTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const el = streamRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function send(text: string) {
    const query = text.trim();
    if (!query) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "buyer", text: query }]);
    clearTimeout(replyTimer.current);
    replyTimer.current = setTimeout(() => {
      const reply = replyTo(query);
      setMessages((m) => [...m, { id: nextId.current++, from: "desk", text: reply.text, link: reply.link, query }]);
    }, 600);
  }

  return (
    <>
      <div
        id="export-desk-chat"
        role="dialog"
        aria-label="Islamabad Export Desk"
        aria-hidden={!open}
        inert={!open}
        className={`fixed bottom-24 right-4 sm:right-8 z-50 w-105 max-w-[calc(100vw-1.5rem)] h-155 max-h-[calc(100dvh-7.5rem)] bg-surface/95 backdrop-blur-2xl rounded-2xl shadow-[0_25px_60px_-15px_color-mix(in_srgb,var(--color-primary)_38%,transparent)] border border-gold/40 overflow-hidden flex flex-col origin-bottom-right transition-all duration-300 ${
          open ? "scale-100 opacity-100 animate-envelope-open" : "invisible scale-95 opacity-0 pointer-events-none"
        }`}
      >
        <div className="h-1.5 w-full shrink-0 bg-linear-to-r from-primary via-accent-saddle to-primary border-b border-gold/30" />

        <div className="bg-primary text-surface px-5 py-4 border-b border-gold/30 select-none">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <DeskAvatar size="w-10 h-10 text-sm" />
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="font-headline text-[16px] text-surface leading-tight">Islamabad Export Desk</h2>
                  <span className="bg-secondary-container/20 text-secondary-container border border-secondary-container/40 text-[8px] uppercase tracking-wider px-1.5 rounded font-semibold">
                    Auto-reply
                  </span>
                </div>
                <p className="text-[10px] text-secondary-container font-semibold mt-0.5">
                  B2B Specifications, Pricing &amp; Sample Inquiries
                </p>
              </div>
            </div>
            <button
              aria-label="Close chat"
              className="p-1 text-surface-dim/80 hover:text-surface transition-colors rounded hover:bg-surface/10"
              type="button"
              onClick={() => setOpen(false)}
            >
              <Icon name="close" className="text-[19px]" />
            </button>
          </div>
        </div>

        <div
          ref={streamRef}
          className="flex-1 overflow-y-auto p-4 space-y-4 text-xs concierge-scrollbar bg-surface/90"
          aria-live="polite"
        >
          <div className="flex items-center justify-center my-1">
            <span className="text-[9px] uppercase tracking-[0.2em] text-on-surface-variant/75 bg-surface-container-high/90 px-3 py-1 rounded-full border border-outline-variant/60 font-semibold text-center">
              {BRAND} Manufacture • Sector I-9 Floor
            </span>
          </div>

          <div className="flex items-start gap-2.5 max-w-[92%]">
            <DeskAvatar />
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-on-surface font-semibold">Export Desk Assistant</span>
                <span className="text-[9px] text-secondary uppercase tracking-wider font-medium">Automated</span>
              </div>
              <div className="bg-surface-container-lowest saddle-stitch text-on-surface p-4 rounded-2xl rounded-tl-sm shadow-sm leading-relaxed">
                <p className="mb-2">
                  Welcome to {BRAND} Atelier &amp; Manufacture. I answer common questions straight away: MOQs,
                  samples, pricing, packaging, shipping, factory visits, or any product line (try &ldquo;boots&rdquo; or
                  &ldquo;CH-204&rdquo;).
                </p>
                <p className="text-on-surface-variant font-light">
                  For anything else, the export desk replies personally on WhatsApp or at {TRADE_DESK.email}.
                </p>
              </div>
            </div>
          </div>

          {messages.map((m) =>
            m.from === "buyer" ? (
              <div key={m.id} className="flex justify-end max-w-[90%] ml-auto">
                <div className="text-right">
                  <span className="text-[9px] text-on-surface-variant font-medium mb-1 block">Procurement Buyer</span>
                  <div className="bg-primary text-surface p-3 rounded-2xl rounded-tr-sm shadow-md text-left border border-secondary/40 wrap-break-word">
                    {m.text}
                  </div>
                </div>
              </div>
            ) : (
              <div key={m.id} className="flex items-start gap-2.5 max-w-[92%]">
                <DeskAvatar />
                <div className="space-y-1">
                  <span className="text-[10px] text-on-surface font-semibold">Export Desk Assistant</span>
                  <div className="bg-surface-container-lowest saddle-stitch text-on-surface p-3.5 rounded-2xl rounded-tl-sm shadow-sm leading-relaxed">
                    {m.text}
                    {m.link && (
                      <Link
                        className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-primary hover:underline"
                        href={m.link.href}
                        onClick={() => setOpen(false)}
                      >
                        <Icon name="arrow_forward" className="text-[14px]" /> {m.link.label}
                      </Link>
                    )}
                    {m.query && (
                      <a
                        className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-accent-saddle hover:underline"
                        href={whatsappLink(m.query)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon name="chat" className="text-[14px]" /> Continue on WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ),
          )}
        </div>

        <div className="p-2.5 bg-surface-container-low border-t border-outline-variant/30 flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((p) => (
            <button
              key={p.label}
              className="bg-surface border border-outline-variant/40 hover:border-primary px-2.5 py-1 rounded text-[10px] font-semibold text-primary transition-all"
              type="button"
              onClick={() => send(p.text)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="p-3 bg-surface-container-high/90 backdrop-blur-md border-t border-outline-variant/70">
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
              setDraft("");
            }}
          >
            <input
              ref={inputRef}
              aria-label="Message the export desk"
              autoComplete="off"
              className="flex-1 min-w-0 bg-surface-container-lowest border border-outline-variant rounded-full px-4 py-2 text-xs text-on-surface focus:outline-none focus:border-primary"
              placeholder="Ask about tooling, lead times, or MOQs..."
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button
              aria-label="Send inquiry"
              className="w-9 h-9 rounded-full bg-primary text-secondary-container flex items-center justify-center shadow active:scale-95 shrink-0 disabled:opacity-50"
              type="submit"
              disabled={!draft.trim()}
            >
              <Icon name="arrow_upward" className="text-[17px]" />
            </button>
          </form>
        </div>
      </div>

      <div className="fixed bottom-6 right-4 sm:right-8 z-50 flex items-center gap-3">
        <WhatsAppLink
          className="flex items-center gap-2 bg-primary text-surface px-4 py-3 rounded-full border-2 border-secondary-container/70 hover:border-secondary-container transition-[border-color,transform] active:scale-95 candle-glow"
          title="Contact us on WhatsApp"
        >
          <span className="w-8 h-8 rounded-full bg-secondary-container text-primary flex items-center justify-center shadow">
            <Icon name="chat" className="text-[18px]" />
          </span>
          <span className="hidden sm:flex flex-col text-left leading-tight pr-1">
            <span className="flex items-center gap-1.5">
              <span className="font-headline text-[13px] text-surface tracking-wide">Contact Us</span>
              <span className="bg-emerald-900 text-emerald-200 text-[8px] uppercase tracking-wider px-1 rounded font-bold">
                WhatsApp
              </span>
            </span>
            <span className="text-[9px] text-surface-dim/90 mt-0.5">{TRADE_DESK.phone}</span>
          </span>
        </WhatsAppLink>
        <button
          aria-label={open ? "Close export desk chat" : "Open export desk chat"}
          aria-expanded={open}
          aria-controls="export-desk-chat"
          className="w-12 h-12 rounded-full bg-secondary-container text-primary flex items-center justify-center shadow-2xl border-2 border-primary hover:scale-105 active:scale-95 transition-all"
          title="Ask the export desk assistant"
          type="button"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "close" : "support_agent"} className="text-[24px]" />
        </button>
      </div>
    </>
  );
}
