import { CONTRACT_ARTICLES, STOCK } from "./catalog";

/**
 * Buyer guides shown on /guides. DRAFT starter articles: review for accuracy and tone before launch (TODO.md).
 * Add a guide by appending to GUIDES; the index, page, sitemap and structured data pick it up automatically.
 */
export type GuideSection = { heading: string; paragraphs: string[]; points?: string[] };

export type Guide = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  /** ISO date (YYYY-MM-DD). */
  published: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  sections: GuideSection[];
  /** Contract lines this guide relates to, linked at the end. */
  related: string[];
};

const photo = (code: string) => CONTRACT_ARTICLES.find((a) => a.code === code)!.workshop;

export const GUIDES: Guide[] = [
  {
    slug: "goodyear-welt-vs-blake-stitch",
    title: "Goodyear Welt vs Blake Stitch: Choosing a Construction for Your Footwear Line",
    summary:
      "How the two classic leather-shoe constructions differ in durability, flexibility, resoling and cost, and which suits the brand you are building.",
    category: "Footwear",
    published: "2026-12-20",
    readMinutes: 5,
    image: photo("CH-101").image,
    imageAlt: photo("CH-101").imageAlt,
    related: ["CH-101"],
    sections: [
      {
        heading: "Why construction matters",
        paragraphs: [
          "The way an upper is joined to its sole decides how a shoe feels on day one, how it ages, and whether it can be repaired. It also drives your unit cost and lead time more than almost any other choice in a footwear tech pack.",
          "Goodyear welting and Blake stitching are the two constructions most premium leather brands choose between.",
        ],
      },
      {
        heading: "Goodyear welt",
        paragraphs: [
          "A strip of leather (the welt) is stitched to the upper and insole rib, and the outsole is then stitched to the welt. The sole never connects directly to the inside of the shoe, and the cavity between insole and outsole is filled with cork.",
        ],
        points: [
          "Highly water-resistant: no stitches pass through into the footbed.",
          "Resoleable many times without touching the upper.",
          "Cork filler moulds to the wearer's foot over time.",
          "Stiffer at first, and heavier, with a visible welt around the sole edge.",
          "More labour and materials: the higher-cost, longer-lead option.",
        ],
      },
      {
        heading: "Blake stitch",
        paragraphs: [
          "The upper, insole and outsole are stitched together in one seam from the inside of the shoe. With no welt, the sole can be trimmed close to the upper for a sleeker profile.",
        ],
        points: [
          "Lighter and more flexible straight out of the box.",
          "Slim, close-cut sole: suits loafers and dress shoes.",
          "Can be resoled, but needs a Blake machine, so fewer cobblers can do it.",
          "Less water-resistant, because the seam runs through to the footbed.",
          "Fewer steps than a welt, so typically a lower unit cost.",
        ],
      },
      {
        heading: "Which should you choose?",
        paragraphs: [
          "Choose Goodyear for boots, country shoes and anything sold on longevity and repairability: the welt is a selling point customers recognise. Choose Blake for slim city loafers and dress shoes where weight and flexibility matter more than weatherproofing.",
          "Many brands launch with a Goodyear-welted hero style and add Blake-stitched loafers later. Our footwear line (CH-101) is built Goodyear-welted on hand-lasted uppers; tell us in your RFQ if a style needs a different construction.",
        ],
      },
    ],
  },
  {
    slug: "leather-goods-tech-pack",
    title: "How to Prepare a Tech Pack for Leather Goods Manufacturing",
    summary:
      "What to include so your first sample comes back right: sketches, measurements, leather and hardware specs, branding and packaging.",
    category: "Getting Started",
    published: "2026-12-20",
    readMinutes: 6,
    image: STOCK.patternTracing.src,
    imageAlt: STOCK.patternTracing.alt,
    related: ["CH-308", "CH-515", "CH-101"],
    sections: [
      {
        heading: "What a tech pack does",
        paragraphs: [
          "A tech pack is the specification a factory builds from. A complete one cuts sampling rounds, keeps quotes accurate, and means the bulk order matches the sample you approved.",
          "You don't need one to start a conversation: reference photos, a sample you like or a rough sketch are enough for a first quote. You will need one before bulk production.",
        ],
      },
      {
        heading: "The essentials",
        paragraphs: ["A leather goods tech pack usually covers:"],
        points: [
          "Flat sketches: front, back, side and inside views, with key details called out.",
          "Measurements: a full spec sheet with tolerances, plus a size chart for garments, footwear and harnesses.",
          "Leather: type, tannage (vegetable or chrome), thickness in mm, finish and colour, plus where each is used.",
          "Lining and reinforcement: materials and placement.",
          "Hardware: buckles, D-rings, zips, rivets, with metal, finish and size.",
          "Stitching: thread type and colour, stitches per inch, hand or machine.",
          "Edges: painted, burnished or turned.",
          "Branding: logo artwork as vector files (.ai, .pdf, .svg), method (deboss, foil, cast hardware, label) and placement.",
          "Packaging: box, dust bag, hangtag, barcode labels.",
        ],
      },
      {
        heading: "Common mistakes",
        points: [
          "Giving colours as names only. Send a physical swatch or a reference code.",
          "Leaving out leather thickness: it changes cost, weight and how the piece holds its shape.",
          "Approving a sample without written comments. Note every change so the next round fixes it.",
          "Sending logos as low-resolution images instead of vector files.",
        ],
        paragraphs: [],
      },
      {
        heading: "Sending it to us",
        paragraphs: [
          "Add the styles closest to your design to your quote list, describe the changes in the message, and email the tech pack to the export desk after you submit. We review it and reply with costing, sample options and lead times.",
        ],
      },
    ],
  },
  {
    slug: "vegetable-vs-chrome-tanned-leather",
    title: "Vegetable-Tanned vs Chrome-Tanned Leather: What Brands Should Know",
    summary:
      "How the two main tanning methods differ in look, feel, ageing, lead time and compliance, and how to pick the right hide for each product.",
    category: "Materials",
    published: "2026-12-20",
    readMinutes: 5,
    image: STOCK.leatherRolls.src,
    imageAlt: STOCK.leatherRolls.alt,
    related: ["CH-204", "CH-308", "CH-101"],
    sections: [
      {
        heading: "Two ways to turn hide into leather",
        paragraphs: [
          "Tanning stabilises the collagen in a raw hide so it doesn't rot. The method used shapes nearly everything about the finished leather: its feel, how it ages, how it takes a stamp, and the paperwork that comes with it.",
        ],
      },
      {
        heading: "Vegetable tanning",
        paragraphs: [
          "Hides are soaked over weeks in tannins from bark and wood, such as mimosa, chestnut and quebracho. It is the traditional method and the slower one.",
        ],
        points: [
          "Firm, full-bodied leather that holds its shape: ideal for belts, straps, harnesses and structured goods.",
          "Develops a rich patina and darkens with use and sunlight.",
          "Takes debossing and burnished edges beautifully.",
          "Less resistant to water staining unless finished or waxed.",
          "Slower to produce, and typically a higher material cost.",
        ],
      },
      {
        heading: "Chrome tanning",
        paragraphs: [
          "Hides are tanned with chromium salts in a process that takes days rather than weeks. Most of the world's leather is chrome-tanned.",
        ],
        points: [
          "Soft, supple and lightweight: suits garments, linings and soft bags.",
          "Holds colour consistently, with a wide palette available.",
          "More water- and heat-resistant out of the tannery.",
          "Ages less dramatically: little patina.",
          "Needs a controlled tannery. Look for LWG-rated suppliers and chromium VI test reports for EU and UK sale (REACH).",
        ],
      },
      {
        heading: "Choosing for your product",
        paragraphs: [
          "Match the tannage to the job. Load-bearing and structured pieces such as harnesses, belts and watch straps usually want vegetable-tanned bridle or bend. Garments and soft goods usually want chrome-tanned lambskin or calf. Many products combine the two, for example a vegetable-tanned strap with a chrome-tanned lining.",
          "Whichever you choose, ask your factory for the tannery's certification and test reports so you can answer customers and customs with confidence.",
        ],
      },
    ],
  },
];

export const guideHref = (slug: string) => `/guides/${slug}`;

export const formatGuideDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
