import { CUSTOMIZATIONS, TRANSIT_DAYS, formatDays } from "./catalog";

/**
 * FAQ shown on /faq (and as FAQPage structured data). Figures come from catalog.ts so they stay in step.
 * Quantities, sample timing and all costs are quoted per order, so answers point to the quote instead of figures.
 */
export type FaqItem = { q: string; a: string };
export type FaqSection = { id: string; title: string; items: FaqItem[] };

const transit = Object.values(TRANSIT_DAYS);
const airDays = formatDays([Math.min(...transit.map((t) => t[0])), Math.max(...transit.map((t) => t[1]))]);
const packaging = CUSTOMIZATIONS.filter((c) => c.group === "packaging").map((c) => c.label.toLowerCase());

export const FAQ: FaqSection[] = [
  {
    id: "ordering",
    title: "Ordering & Custom Orders",
    items: [
      {
        q: "Do you take custom orders?",
        a: "Yes. We make catalogue styles in your leathers, colours and branding, and fully custom pieces from your tech pack, sketches or a reference sample.",
      },
      {
        q: "What are your minimum order quantities?",
        a: "It depends on the product and your requirements. Tell us the quantities you have in mind and we confirm what works in your quote.",
      },
      {
        q: "Can I split an order across colours or sizes?",
        a: "Yes. An order for one style can usually be split across leather colours and a full size run. Tell the export desk the split in your quote request and we confirm it with the quote.",
      },
      {
        q: "Do you work from my design, or can I brand one of yours?",
        a: "Both. Send a tech pack, sketches or a reference sample for a fully custom article, or choose one of our contract lines and add your branding, leather and hardware choices. Branding an existing pattern is the faster, lower-cost route for a first order.",
      },
      {
        q: "How do I place an order?",
        a: "Add products or whole lines to your quote list from the product and category pages, then send it from the Request a Quote page (or message the WhatsApp desk). We reply within one business day with confirmed costing, sample options and lead times.",
      },
      {
        q: "How much can you produce?",
        a: "Our Islamabad floor runs footwear, dog harness, outerwear and bag benches side by side, so we schedule each order against its own line. For volume planning or a recurring programme, contact the export desk and we will walk you through capacity for your specific articles.",
      },
    ],
  },
  {
    id: "samples",
    title: "Samples & Development",
    items: [
      {
        q: "Can I get a sample before placing a bulk order?",
        a: "Yes. Every product can be sampled in your chosen leather and hardware; request one from any product or category page. Bulk production starts only after you approve the sample.",
      },
      {
        q: "How long do samples take?",
        a: "It depends on the product and how much development it needs. We confirm sample timing with your quote.",
      },
      {
        q: "Is there a sample fee?",
        a: "Sample costs depend on the product and your requirements, so the export desk confirms them in your quote before any work starts.",
      },
      {
        q: "Can I get leather and hardware swatches?",
        a: "Yes. Use Request a Sample on any product or category page to add a sample or swatch kit to your quote list, including certification paperwork for the leather.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing & Payment",
    items: [
      {
        q: "Why are there no prices on the site?",
        a: "Every order is priced to its requirements: product, leather, hardware, branding, packaging, quantities and shipping. Send your quote list and the export desk replies with costing within one business day.",
      },
      {
        q: "Do larger orders cost less per unit?",
        a: "Usually, yes. Your quote reflects the quantities you send, and we can price several quantity breaks if you ask.",
      },
      {
        q: "What are your payment terms?",
        a: "Payment terms, accepted methods and currency are set out on your proforma invoice with the confirmed quote.",
      },
    ],
  },
  {
    id: "branding",
    title: "Branding & Packaging",
    items: [
      {
        q: "What private-label branding do you offer?",
        a: "Blind deboss or hot-foil monograms, custom sand-cast brass hardware from our own foundry, woven labels, and bespoke lasts or moulds. Any tooling and per-unit costs are set out in your quote.",
      },
      {
        q: "Can you supply branded packaging?",
        a: `Yes: ${packaging.slice(0, -1).join(", ")} and ${packaging.at(-1)}. Choose them on any category page or list them in your quote request.`,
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
