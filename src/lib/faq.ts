import { CONTRACT_ARTICLES, CUSTOMIZATIONS, QUOTE_SPREAD, TRANSIT_DAYS, contractSpec, formatDays } from "./catalog";

/**
 * FAQ shown on /faq (and as FAQPage structured data). Figures come from catalog.ts so they stay in step.
 * DRAFT: sample fees and payment terms are still to be decided (see TODO.md); answers say so honestly.
 */
export type FaqItem = { q: string; a: string };
export type FaqSection = { id: string; title: string; items: FaqItem[] };

const moqs = CONTRACT_ARTICLES.map((a) => a.moq);
const transit = Object.values(TRANSIT_DAYS);
const airDays = formatDays([Math.min(...transit.map((t) => t[0])), Math.max(...transit.map((t) => t[1]))]);
const packaging = CUSTOMIZATIONS.filter((c) => c.group === "packaging").map((c) => c.label.toLowerCase());
const sampleNumbers = CONTRACT_ARTICLES.flatMap((a) =>
  (contractSpec(a.specs, /sample/i).match(/\d+/g) ?? []).map(Number),
);
const sampleDays = [Math.min(...sampleNumbers), Math.max(...sampleNumbers)];
const lines = CONTRACT_ARTICLES.map((a) => `${a.code} ${a.name} (MOQ ${a.moq} ${a.unit.toLowerCase()})`).join("; ");

export const FAQ: FaqSection[] = [
  {
    id: "ordering",
    title: "Ordering & Minimums",
    items: [
      {
        q: "What are your minimum order quantities?",
        a: `MOQs run from ${Math.min(...moqs)} to ${Math.max(...moqs)} units per style, depending on the line: ${lines}. Each category page lists its MOQ and volume price tiers.`,
      },
      {
        q: "Can I split the MOQ across colours or sizes?",
        a: "Yes. A minimum covers one style, and you can usually split it across leather colours and a full size run. Tell the export desk the split in your RFQ and we confirm it with the quote.",
      },
      {
        q: "Do you work from my design, or can I brand one of yours?",
        a: "Both. Send a tech pack, sketches or a reference sample for a fully custom article, or choose one of our contract lines and add your branding, leather and hardware choices. Branding an existing pattern is the faster, lower-cost route for a first order.",
      },
      {
        q: "How do I place an order?",
        a: "Add products or whole lines to your RFQ from the product and category pages, then send the quote form on the Contact page (or message the WhatsApp desk). We reply within one business day with confirmed costing, sample options and lead times.",
      },
      {
        q: "How much can you produce?",
        a: "Our Islamabad floor runs footwear, saddlery, outerwear and small-goods benches side by side, so we schedule each order against its own line. For volume planning or a recurring programme, contact the export desk and we will walk you through capacity for your specific articles.",
      },
    ],
  },
  {
    id: "samples",
    title: "Samples & Development",
    items: [
      {
        q: "Can I get a sample before placing a bulk order?",
        a: "Yes. Every contract line offers a pre-production sample in your chosen leather and hardware, and you can request one from any category page. Bulk production starts only after you approve the sample.",
      },
      {
        q: "How long do samples take?",
        a: `Sample lead times are listed on each category page and currently run from ${sampleDays[0]} to ${sampleDays[1]} business days, plus air transit to you.`,
      },
      {
        q: "Is there a sample fee?",
        a: "Sample costs depend on the article and how much custom development it needs. The export desk confirms the fee with your quote before any work starts.",
      },
      {
        q: "Can I get leather and hardware swatches?",
        a: "Yes. Use the Sample button on a catalog card to add a swatch kit for that line to your RFQ, including certification paperwork for the leather.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing & Payment",
    items: [
      {
        q: "Are the prices on the site final?",
        a: `No. Category pages and the quote estimator show indicative FOB Islamabad prices (±${Math.round(QUOTE_SPREAD * 100)}%). The export desk confirms exact costing within 24 hours of your RFQ, once leather, hardware and branding are fixed.`,
      },
      {
        q: "Do larger orders cost less per unit?",
        a: "Yes. Unit prices step down at 2×, 5× and 10× the MOQ; each category page shows the tiers.",
      },
      {
        q: "What are your payment terms?",
        a: "Payment terms, accepted methods and currency are set out on your proforma invoice with the confirmed quote. Retail shop orders are paid through a secure payment link sent with the invoice.",
      },
    ],
  },
  {
    id: "branding",
    title: "Branding & Packaging",
    items: [
      {
        q: "What private-label branding do you offer?",
        a: "Blind deboss or hot-foil monograms, custom sand-cast brass hardware from our own foundry, woven labels, and bespoke lasts or moulds. One-time tooling costs and per-unit costs are shown in the quote estimator.",
      },
      {
        q: "Can you supply branded packaging?",
        a: `Yes: ${packaging.slice(0, -1).join(", ")} and ${packaging.at(-1)}. Add them in the quote estimator or on any category page and they appear on your RFQ.`,
      },
      {
        q: "Will you sign an NDA?",
        a: "Yes. Request a mutual NDA from the export desk before sharing designs, and we return it signed before development starts.",
      },
    ],
  },
  {
    id: "shipping",
    title: "Shipping & Delivery",
    items: [
      {
        q: "Where do you ship from?",
        a: "Everything is made in, and shipped from, our Islamabad factory: by air through Islamabad International Airport (ISB), or by sea through Port Qasim, Karachi.",
      },
      {
        q: "How long does delivery take?",
        a: `Air freight to the UK, EU and US takes ${airDays} days after dispatch. Total lead time is production time (listed on each category page) plus transit.`,
      },
      {
        q: "Which Incoterms do you offer?",
        a: "FOB, CIF and DDP. With DDP we pre-clear customs and pay duties into the UK, EU and US, so goods arrive with nothing to pay on delivery.",
      },
    ],
  },
  {
    id: "quality",
    title: "Quality & Compliance",
    items: [
      {
        q: "How do you check quality?",
        a: "Every order passes inspection gates at each of our six production stages, from hide moisture and pH through stitch continuity to hardware pull tests. The Workshop & Process page lists each gate.",
      },
      {
        q: "Which certifications do you hold?",
        a: "Our facility works to SEDEX SMETA, ISO 9001:2015 and REACH requirements. Certificates and test reports are available from the export desk on request.",
      },
      {
        q: "Can I visit or audit the factory?",
        a: "Yes. Book an in-person factory audit or a live virtual tour from the Workshop & Process page, or ask the export desk.",
      },
    ],
  },
];
