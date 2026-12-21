import { imgUrl } from "./images";
import type { QuoteItem } from "./store";

export type Category = "shoes" | "canine" | "jackets";

export const IMG = "https://lh3.googleusercontent.com/aida-public/";

/** A `width`-px WebP rendition of a remote image; use for fixed-size thumbnails (see lib/images.ts for srcsets). */
export const sized = imgUrl;

export const LOGO_SRC = "/logo.svg";

/**
 * Real workshop photography and footage from free stock libraries (Pexels / Unsplash licenses: free for
 * commercial use, no attribution required; credits kept here). STAND-INS: these show other workshops, not our
 * Islamabad floor. Replace with our own photos and factory video before launch (TODO.md §1).
 */
/** Base URLs only: lib/images.ts adds the size and WebP format per request. */
const pexels = (id: number, ext = "jpeg") => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}`;

export const STOCK = {
  /** Pexels 14690250 — tkirkgoz. */
  tannery: {
    src: pexels(14690250),
    alt: "Two tannery workers holding up freshly tanned leather hides in front of a wooden tanning drum",
  },
  /** Unsplash an44PeEll_w — Cohen Berg. */
  patternTracing: {
    src: "https://images.unsplash.com/photo-1787070534639-8fc823677aff",
    alt: "Artisan's hands tracing a paper shoe pattern onto a leather hide with a pen",
  },
  /** Pexels 5894255 — Anna Shvets. */
  sewingMachine: {
    src: pexels(5894255),
    alt: "Craftsman in an apron working at an industrial sewing machine in a bright workshop",
  },
  /** Pexels 33436210 — Edgar Martinez. */
  leatherRolls: {
    src: pexels(33436210, "png"),
    alt: "Rolls of finished leather in black, olive and brown laid side by side",
  },
  /** Pexels video 4452762 — Vlada Karpovich (10 s, 1920×1080, 5.6 MB). */
  benchVideo: {
    src: "https://videos.pexels.com/video-files/4452762/4452762-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/videos/4452762/cut-handcrafted-handmade-leather-4452762.jpeg?auto=compress&fm=webp&w=1280",
    label: "Close-up of an artisan's hands shaping a cut leather strip at the workbench",
  },
};

export const BRAND = "Chamra House";

/** Islamabad export office contact points */
export const TRADE_DESK = {
  phone: "+92 (51) 844-7900",
  tel: "tel:+92518447900",
  whatsapp: "https://wa.me/92518447900",
  email: "export@chamrahouse.com",
  address: "Plot 144, Sector I-9/2, Industrial Estate, Islamabad, 44000, Pakistan",
};

/** wa.me link to the export desk with a pre-filled message. */
export const whatsappLink = (text: string) => `${TRADE_DESK.whatsapp}?text=${encodeURIComponent(text)}`;

/**
 * Private-label branding and packaging options offered on contract orders.
 * Costs are PLACEHOLDERS (USD) — replace with factory pricing before launch. A setup of 0 means no one-time cost.
 */
export const CUSTOMIZATIONS = [
  { id: "deboss", group: "branding", label: "Blind Deboss / Hot-Foil Brand Monogram", perUnit: 1.5, setup: 120, setupLabel: "brass die" },
  { id: "brass", group: "branding", label: "Custom Sand-Cast Brass Mold Casting", perUnit: 3, setup: 350, setupLabel: "casting mold" },
  { id: "label", group: "branding", label: "Custom Woven Neck / Interior Fabric Label", perUnit: 0.6, setup: 80, setupLabel: "loom setup" },
  { id: "lasts", group: "branding", label: "Bespoke Lasting / Anatomical Wooden Molds", perUnit: 0, setup: 900, setupLabel: "lasts & molds" },
  { id: "box", group: "packaging", label: "Custom Printed Rigid Gift Box", perUnit: 2.2, setup: 150, setupLabel: "print plates" },
  { id: "dustbag", group: "packaging", label: "Logo-Printed Cotton Dust Bag", perUnit: 1.1, setup: 60, setupLabel: "screen setup" },
  { id: "hangtag", group: "packaging", label: "Branded Hangtag & Care Card", perUnit: 0.35, setup: 40, setupLabel: "print setup" },
  { id: "polybag", group: "packaging", label: "Recycled Poly Bag & Barcode Label", perUnit: 0.15, setup: 0, setupLabel: "" },
] as const;

export type CustomizationId = (typeof CUSTOMIZATIONS)[number]["id"];
export type Customization = (typeof CUSTOMIZATIONS)[number];

export const CUSTOMIZATION_GROUPS = [
  { id: "branding", label: "Private Label Options" },
  { id: "packaging", label: "Packaging & Presentation" },
] as const;

const optionMoney = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

/** "+$1.50 / unit · $120 brass die", leaving out whichever part is zero. */
export function customizationCost(c: Customization) {
  return [c.perUnit ? `+${optionMoney(c.perUnit)} / unit` : "", c.setup ? `${optionMoney(c.setup)} ${c.setupLabel}` : ""]
    .filter(Boolean)
    .join(" · ");
}

/** Volume discount by order size in multiples of MOQ, largest first. PLACEHOLDERS. */
const VOLUME_TIERS = [
  { minMultiple: 10, discount: 0.2 },
  { minMultiple: 5, discount: 0.14 },
  { minMultiple: 2, discount: 0.08 },
  { minMultiple: 0, discount: 0 },
];

/** Spread shown around every estimate until the desk confirms costing. */
export const QUOTE_SPREAD = 0.15;

export function estimateQuote(article: ContractArticle, qty: number, options: CustomizationId[]) {
  const { discount } = VOLUME_TIERS.find((t) => qty >= article.moq * t.minMultiple)!;
  const chosen = CUSTOMIZATIONS.filter((c) => options.includes(c.id));
  const unit = article.unitPrice * (1 - discount) + chosen.reduce((sum, c) => sum + c.perUnit, 0);
  const setup = chosen.reduce((sum, c) => sum + c.setup, 0);
  return { unit, setup, total: unit * qty + setup, discount };
}

/** Indicative price per volume tier for an article (its MOQ unit price less VOLUME_TIERS discounts), smallest order first. */
export function volumeTiers(article: ContractArticle) {
  const asc = [...VOLUME_TIERS].reverse();
  return asc.map((t, i) => {
    const next = asc[i + 1];
    return {
      min: Math.max(article.moq, article.moq * t.minMultiple),
      max: next ? article.moq * next.minMultiple - 1 : null,
      unit: article.unitPrice * (1 - t.discount),
      discount: t.discount,
    };
  });
}

/** Value of the first spec row whose label matches, e.g. contractSpec(a.specs, /sample/i). */
export const contractSpec = (specs: [string, string][], match: RegExp) =>
  specs.find(([label]) => match.test(label))?.[1] ?? "On request";

/** Category page of a contract line: /catalog/<slug>. */
export const catalogHref = (slug: string) => `/catalog/${slug}`;

/** Category page of the contract line with this article code. */
export const articleHref = (code: string) => catalogHref(CONTRACT_ARTICLES.find((a) => a.code === code)?.slug ?? "");

export type ContractArticle = {
  code: string;
  /** URL segment of the line's category page, /catalog/<slug>. */
  slug: string;
  name: string;
  division: string;
  description: string;
  moq: number;
  unit: string;
  /** Indicative USD unit price at MOQ, FOB Islamabad. */
  unitPrice: number;
  image: string;
  imageAlt: string;
  specs: [label: string, value: string][];
  sample: string;
  /** Category name shown in the menu, footer and on /products, e.g. "Footwear". */
  line: string;
  /** Material or finish choices shown on category cards. */
  options: [label: string, value: string];
  /** Workshop photo of the line, used on /products, /manufacturing and the category page. */
  workshop: { image: string; imageAlt: string };
  /** Full category page content; lines without it get a page built from the fields above. */
  detail?: ArticleDetail;
  /** Real photos/clips for the category page gallery, replacing the workshop + finished AI images there. */
  gallery?: (MediaImage & { video?: string })[];
};

/** A selectable finish on a category page; `swatch` is a theme background utility. */
export type Finish = { name: string; swatch: string };

export type ArticleDetail = {
  title: string;
  intro: string;
  badges: { icon: string; label: string }[];
  /** Extra photos after the workshop shot. */
  gallery: { image: string; imageAlt: string; label: string }[];
  leathers: Finish[];
  hardware: Finish[];
  privateLabel: CustomizationId[];
  techSpecs: [label: string, value: string][];
  sizing?: { columns: string[]; rows: string[][] };
  provenance?: { icon: string; title: string; text: string }[];
};

/** OEM / private-label contract lines offered to trade buyers */
export const CONTRACT_ARTICLES: ContractArticle[] = [
  {
    code: "CH-101",
    slug: "footwear",
    line: "Footwear",
    name: "Goodyear Welted Boots & Derbys",
    division: "Footwear Division",
    description:
      "Hand-lasted French calf uppers, 360° Goodyear storm welt, channel-carved oak bark soles, and natural granulated cork footbed filler.",
    moq: 25,
    unit: "Pairs",
    unitPrice: 145,
    image: `${IMG}AB6AXuDLnRgKa78yn3UhiBN2nC4wNczlcaa0QL-EWObgFm063tfJYalJjOYT_kqVwEu36kIjQBn4ubILeV3JrNSo0QOywvoCCmLEVZ4W1OCczKw15EHit08yZwPcG35VDwA8i7oPu1J29dNbnMNElLHq_Fi4urYT909CRGG5lbSZKi5nkcQYxLkp9ffDFO70C4HRfnXbIYLiaYGORGhaZa3rnRXDo3FMUCvGlxAU6LFsoHw0dzmZe3xIW5sP`,
    imageAlt: "Cognac leather oxford and Chelsea boot with visible Goodyear welt stitching on an oak floor",
    specs: [
      ["Sample Lead Time", "12–14 Business Days"],
      ["Production Lead Time", "35–45 Days (Batch)"],
      ["Private Branding", "Embossed Sockliner & Custom Last"],
    ],
    sample: "Footwear Hides",
    options: ["Leather Options", "Full-Grain Calf, Pull-Up, Suede"],
    workshop: {
      image: `${IMG}AB6AXuDha00oZxywzPUaO7SrxrmP50b1wxY0fZnhU7zKGdHS_LEsopFwSRS8mLUHxlUoi8lGVVidVUYCCADQnC8jYvbIf9rFYDIdmF30FVsz9nxizaZsmWbatOVAeivVs-gO5FJfHrTH_8UJP3X_oRixlWYqChfa_hJE5Ef9x1GyFcKB82QEuVAJp-l8kiaXrsU3nZ9herA5vU0EmFRGAkxQcBGt8bama5jj6otYGfE3grc`,
      imageAlt: "Goodyear-welted leather boot in progress on a wooden last, surrounded by brass tacks, an awl, waxed linen thread and a cobbler's hammer",
    },
    gallery: [
      { image: "/media/shoes/kensington-derby-front-1080.webp", imageAlt: "Brown brogued cap-toe derbies from the footwear line", label: "Derby" },
      {
        image: "/media/shoes/whitehall-cap-toe-oxford-photo-1080.webp",
        imageAlt: "Black box-calf cap-toe oxfords from the footwear line",
        label: "Oxford",
      },
      { image: "/media/shoes/balmoral-oxford-top-1080.webp", imageAlt: "Cognac brogue oxfords, top view", label: "Brogue" },
      { image: "/media/shoes/mayfair-loafer-top-1080.webp", imageAlt: "Espresso penny loafers, top view", label: "Loafer" },
      {
        image: "/media/shoes/holborn-suede-derby-on-foot-1080.webp",
        imageAlt: "Navy suede derbies worn with chinos",
        label: "On Foot",
        video: "/media/shoes/holborn-suede-derby-on-foot.mp4",
      },
    ],
  },
  {
    code: "CH-204",
    slug: "dog-harnesses",
    line: "Dog Harnesses & Leads",
    name: "Leather Dog Harnesses, Collars & Leads",
    division: "K-9 & Tack",
    description:
      "Handmade genuine leather harnesses, collars and lead sets: padded chest plates, adjustable straps, studs, spikes and badges, made to your design.",
    moq: 50,
    unit: "Units",
    unitPrice: 38,
    image: "/media/dogs/pack-badge-harness-workbench-1080.webp",
    imageAlt: "Black and yellow leather dog harness with dog-head badges, held up at the Islamabad workbench",
    specs: [
      ["Sample Lead Time", "7 Business Days"],
      ["Production Lead Time", "25–30 Days"],
      ["Private Branding", "Custom Badges, Nameplates & Deboss"],
    ],
    sample: "Leather & Hardware",
    options: ["Colours", "Black, Brown, Tan, Red, Navy, Purple or your own"],
    workshop: {
      image: "/media/dogs/shepherd-studded-harness-workbench-1080.webp",
      imageAlt: "Black studded leather dog harness with a German Shepherd badge, held up at the Islamabad workbench",
    },
    gallery: [
      { image: "/media/dogs/shepherd-studded-harness-front-1080.webp", imageAlt: "Black studded leather harness with German Shepherd badge", label: "Studded" },
      { image: "/media/dogs/lion-brass-harness-front-1080.webp", imageAlt: "Brown leather harness with brass studs and lion badge", label: "Brass" },
      { image: "/media/dogs/classic-padded-harness-front-1080.webp", imageAlt: "Black padded leather harness with tan lining", label: "Padded" },
      { image: "/media/dogs/sandstone-harness-lead-set-front-1080.webp", imageAlt: "Tan leather harness and matching lead", label: "Set" },
      { image: "/media/dogs/crimson-spiked-collar-front-1080.webp", imageAlt: "Red spiked leather collar", label: "Collar" },
      { image: "/media/dogs/pack-badge-harness-workbench-1080.webp", imageAlt: "Black and yellow badged harness at the workbench", label: "Workbench" },
    ],
    detail: {
      title: "Handmade Leather Dog Harnesses & Collars",
      intro:
        "Padded Y-harnesses, studded and badged chest plates, spiked collars and matching lead sets, hand-cut and stitched in Islamabad from genuine leather.",
      badges: [
        { icon: "handyman", label: "Handmade" },
        { icon: "tune", label: "Adjustable Fit" },
      ],
      gallery: [],
      leathers: [
        { name: "Black", swatch: "bg-on-surface" },
        { name: "Brown", swatch: "bg-primary-container" },
        { name: "Tan", swatch: "bg-secondary" },
      ],
      hardware: [
        { name: "Nickel", swatch: "bg-surface-dim" },
        { name: "Brass", swatch: "bg-secondary-container" },
      ],
      privateLabel: ["deboss", "brass"],
      techSpecs: [
        ["Leather", "Genuine leather, padded lining on harnesses"],
        ["Construction", "Hand-cut and stitched in Islamabad"],
        ["Fit", "Adjustable neck and chest straps, sizes S–XL"],
        ["Hardware", "Nickel or brass buckles, D-rings, studs and spikes"],
        ["Decoration", "Badges, nameplates and studs to your design"],
      ],
      /** DRAFT measurements: confirm against the factory size chart. */
      sizing: {
        columns: ["Size", "Neck Circumference", "Chest Girth", "Strap Width", "D-Ring Gauge"],
        rows: [
          ["S", "32 – 40 cm", "44 – 56 cm", "18 mm", "4.0 mm"],
          ["M", "38 – 48 cm", "54 – 68 cm", "22 mm", "4.5 mm"],
          ["L", "46 – 58 cm", "66 – 84 cm", "25 mm", "5.0 mm"],
          ["XL", "54 – 68 cm", "80 – 102 cm", "28 mm", "5.5 mm"],
        ],
      },
    },
  },
  {
    code: "CH-308",
    slug: "jackets",
    line: "Jackets",
    name: "Outerwear Aviator & Café Racer",
    division: "Garments",
    description:
      "0.9–1.1mm washed lambskin or calf hides, antiqued Swiss Riri zippers, heavy-gauge waxed nylon stitching, and custom silk/cupro jacquard lining.",
    moq: 15,
    unit: "Pieces",
    unitPrice: 210,
    image: `${IMG}AB6AXuAC1oPjK--7I65-R9WRfIsDTlBGNE7oE9uiWd2lYE_vpG-0z-kxZraDWjjIQIUV9qbfPAjNARhF86piistia2oJkI4MVqYQD2ZW8qRe4GfghwiZtMGN1-58yq1rNnP054bsHMAXbF-orQJsXXP3T1o6RvpfV00_agHVJIroTJAXxXhVBHrl94CliHJvKwSqvYoTSsdBbv08YFNHVHFd1YwiEK9O1ljyh3FdkwHNqE3hTVZJFVFff2wo`,
    imageAlt: "Umber lambskin aviator jacket with shearling collar on a mahogany valet stand",
    specs: [
      ["Sample Lead Time", "10–12 Business Days"],
      ["Production Lead Time", "30–40 Days"],
      ["Private Branding", "Woven Neck Label, Custom Pullers"],
    ],
    sample: "Lambskin & Lining Swatches",
    options: ["Leather Options", "Lambskin, Shearling, Drum-Dyed Goat"],
    workshop: {
      image: `${IMG}AB6AXuA8-lvHQHUis_gV1i6cRbAeBhIciZvB0_gW1fI-rM61OgkqEDp-a6JLVWx6m-y5jHcyd-ArkR7MadmNAgbDLY0yF5pjEtfSzUu6y02gp5_xLgxBRFq_iH1NC6cmxBkRROao_Riwi2h0JDvdp37Z44qzkwj8A_YHhBB-T9Z_uN8D1J83n_LMtx1eU3H3PBdK_g2dqE7P37osII7K6wtW8g0eEOMgJiVpWjSc_vTBOtk`,
      imageAlt: "Brown lambskin aviator jacket laid out on a wooden pattern-cutting table with sleeve patterns, brass pattern weights, shears and shearling collar pieces",
    },
  },
  {
    code: "CH-412",
    slug: "belts-straps",
    line: "Belts & Straps",
    name: "Belts & Horology Watch Straps",
    division: "Small Goods",
    description:
      "Vegetable-tanned full-grain bridle leather, hand-creased French edges, beeswax edge burnishing, and surgical stainless or sand-cast buckles.",
    moq: 100,
    unit: "Pcs",
    unitPrice: 14,
    image: `${IMG}AB6AXuCPqud05xo_1r-K7k8iioP2elcu4egTfFCy73_Z1Fx1SG5y71sndnhBt1RVDJTbE--ISAoV4mg1D_KmZy95gEBqwgEGsfB3x_OXKmxcMlIfgs4iAxATHrGjghnQhadmJS2GzqNJAV-DjMeKJYEWumuItM9DnkfTCmALmHpTaGYXedSXCjrNVFjVWQB2SKITSlNB2xjc8Q7R8Xgf-I7deH4HV-6iNGeM0uX783pAZfxpdt8HaL91WPLa`,
    imageAlt: "Bridle leather watch straps and dress belts with brass buckles on a jeweler's cloth",
    specs: [
      ["Sample Lead Time", "5 Business Days"],
      ["Production Lead Time", "20–25 Days"],
      ["Private Branding", "Hot Foil / Blind Deboss / Custom Buckle"],
    ],
    sample: "Bridle Leather Straps",
    options: ["Leather Options", "Pit-Tanned Veg Bend, Pueblo, Shell Cordovan"],
    workshop: {
      image: `${IMG}AB6AXuAwa2iXw-iaVdSyuUFov9uy3co4me4hVNWfBV5s6xPp0hj0_VSzGbIZSclMpdpZfCLsGQY2AecSOyqdXg0dudxeHME4PL3RG_uaKUB_fGo0cTeI-GGK-T1fLDq-XkVkk7kNo9ZqHP3qx-hJ3ppMwtH7U2qEUr9IeGKyveUomxQI0h9F_P5VfXgx4-UCDCoChvHhqI1_f6r0lziREmqyXdcTwpZk1z7D8_TG54aQuRE`,
      imageAlt: "Vegetable-tanned belts and watch straps with a wooden edge slicker, beeswax and a tray of solid brass buckles on the workbench",
    },
  },
  {
    code: "CH-515",
    slug: "bags",
    line: "Bags",
    name: "Waxed Canvas & Saddle Duffles",
    division: "Luggage",
    description:
      "24oz Scottish dry-finish waxed canvas reinforced with 3.5mm Tuscan vegetable hide, hand-peened solid copper saddlery rivets, and heavy YKK Excella zippers.",
    moq: 30,
    unit: "Pcs",
    unitPrice: 95,
    image: `${IMG}AB6AXuCcbpIgSNPdJOCvwYZDKEOwc7JK_UJ6TicKbeHMX3mLn2kmCgmIx42qfmTIF5astq48hY1lvHZi1YO8U5KK96zioxDslY7pDUqSPiz1AziJ_jsmR_Ink0GxHT8Q07CztaOYw7yRV2Pbgb1_2Prnpy9wp2XO91xN7qvjHuOJUjFU8wV8CVBZeewLNb54wm6CluZllSJvZ3SnOXqbnlMHtKrczKhZCzJcYX9YuLukgIx1J6OGgG8an9vz`,
    imageAlt: "Vegetable-tanned leather duffle bag with brass buckles against a vintage steamer trunk",
    specs: [
      ["Sample Lead Time", "8 Business Days"],
      ["Production Lead Time", "30–35 Days"],
      ["Private Branding", "Luggage Tag Deboss & Rivet Logo"],
    ],
    sample: "Waxed Canvas & Hides",
    options: ["Leather Options", "Bridle Trim + Waxed Canvas, Full-Grain Saddle"],
    workshop: {
      image: `${IMG}AB6AXuBt0piRdFGzPr7zHjRHEJsghdwCKF16h1cpA00l7GdCWcFUvoW9bHavw1jOh2uJdIbONZSlXTz9tPHoaMdhVppNQ9CMOd1Mwlho8ICdYlSP3oBAyBUoaN5BdVF8YsDkpz43HCzQGxliNP5c8BmQcYIBSJzdPpL1U6JUHgE-_m6wvJD8P5i-3Q30QM8NJ83WwblBnv8yMt7KTl8plNbz8FXvvCwLi8W8Q5ihGto3Xeg`,
      imageAlt: "Weekender duffle in dark cognac bridle leather and olive waxed canvas on a wooden cutting table, with brass D-rings, rolled handles and linen thread spools",
    },
  },
  {
    code: "CH-620",
    slug: "brass-hardware",
    line: "Brass Hardware",
    name: "Sand-Cast Brass Saddlery Hardware",
    division: "Foundry",
    description:
      "Pure molten brass hand-poured in fine sand molds. Zero zinc pot-metal alloys. Available in high-buff foundry polish, antique bronze patina, or matte nickel plate.",
    moq: 200,
    unit: "Pcs",
    unitPrice: 4.5,
    image: `${IMG}AB6AXuBqEboT7u1wVD02K1gporw9B1xu4ZhqPweWezoYPvYcScHTGaug0ENznwzbxgCFdnofObPqYeHrzNxOxvyK9MqcgELlPRW5nnUGIw8uL_oMGxMsKqy0JUK-lfsb077gBqta3PhyxrRZsFdQQVPA8cR9V12i_HBG-rl6YAGcC3y-K6BjEU_-AzZmgWqvvBrkmE4u3LuiORiUgDEoEnlE_GLAeAWDvYWgr1-kHUFrH1bI3jLpfV-w3EF5`,
    imageAlt: "Foundry craftsman pouring molten brass into sand casting molds for saddlery buckles",
    specs: [
      ["Sample Mold Tooling", "7 Business Days"],
      ["Production Lead Time", "18–22 Days"],
      ["Private Tooling", "Custom CNC 3D Logo Engraving"],
    ],
    sample: "Solid Brass Castings",
    options: ["Finish Options", "Raw Tumbled, Antique Bronze, Brushed Nickel"],
    workshop: {
      image: `${IMG}AB6AXuAK1OZtyF0oEqYobweuC2AWwAYTTUUTeeykLHt01NjuCzMOc2bkBUyVUeipG36FJN84xwoft2zNkNjIeG7Ja4ngALirbgY_rANZXFs1bL1JDWxq_KqKSgKkJZFwjm6vJcCbRjmnHj-vHQIMljPdT9Z-03HgdTcV6kPGL4kGiQAoCDNlHi1EQrLE-PtvGhORomWfMZjKFG7BgVMqhfKbf2Q4VGNJcZB2_nrkCAKGI_E`,
      imageAlt: "Sand-cast brass buckles, roller bars, D-rings and trigger snaps on an oiled walnut foundry tray beside casting sand and files",
    },
  },
];

/** A photo on a product or category page; `label` names the angle in the thumbnail strip. */
export type MediaImage = { image: string; imageAlt: string; label: string };

/** Our own product photography and video, rendered into public/media (see TODO.md for the build script notes). */
export type ProductMedia = {
  gallery: MediaImage[];
  /** Turntable or product clip, also played on the shop card on hover (none for products without real footage). */
  video?: string;
  /** On-foot clip shown on the product page when we have one. */
  onFootVideo?: string;
  /** Product shot on pure white: shown uncropped and blended into the card background. */
  cutout: boolean;
};

const DOG_MEDIA = "/media/dogs";
const DOG_VIEWS = { front: "Front", angle: "Angle", detail: "Detail", side: "Side" } as const;

/**
 * `image`, `imageAlt` and `media` for a dog product whose stills live in public/media/dogs/<slug>-*: studio cutouts
 * (`views`) and, when we have one, a phone photo taken at the workbench.
 */
function dogMedia(
  slug: string,
  alt: string,
  views: (keyof typeof DOG_VIEWS)[],
  workbench = false,
): Pick<Product, "image" | "imageAlt" | "media"> {
  const still = (view: string) => `${DOG_MEDIA}/${slug}-${view}-1080.webp`;
  const gallery: MediaImage[] = views.map((v) => ({ image: still(v), imageAlt: `${alt}, ${DOG_VIEWS[v].toLowerCase()} view`, label: DOG_VIEWS[v] }));
  if (workbench) gallery.push({ image: still("workbench"), imageAlt: `${alt}, at the Islamabad workbench`, label: "Workbench" });
  return { image: gallery[0].image, imageAlt: alt, media: { gallery, cutout: views.length > 0 } };
}

/** DRAFT spec rows shared by the dog products; `extra` rows come first. */
const dogSpecs = (extra: [string, string][]): [string, string][] => [
  ...extra,
  ["Leather", "Handmade from genuine leather"],
  ["Fit", "Adjustable straps and buckles; sizes S–XL"],
  ["Your Brand", "Badges, nameplates, colours and deboss to your design"],
];

const SHOE_MEDIA = "/media/shoes";
const TURNTABLE = [
  ["top", "Top"],
  ["front", "Front"],
  ["back", "Heel"],
] as const;
const PRODUCT_CLIP = [
  ["front", "Front"],
  ["pair", "Pair"],
  ["angle", "Angle"],
] as const;

/** `image`, `imageAlt` and `media` for a shoe whose stills and clips live in public/media/shoes/<slug>-*. */
function shoeMedia(
  slug: string,
  alt: string,
  views: typeof TURNTABLE | typeof PRODUCT_CLIP,
  onFoot = false,
  photo = false,
): Pick<Product, "image" | "imageAlt" | "media"> {
  const still = (view: string) => `${SHOE_MEDIA}/${slug}-${view}-1080.webp`;
  const gallery: MediaImage[] = views.map(([view, label]) => ({ image: still(view), imageAlt: `${alt}, ${label.toLowerCase()} view`, label }));
  if (photo) gallery.push({ image: still("photo"), imageAlt: `${alt}, studio photo`, label: "Studio" });
  if (onFoot) gallery.push({ image: still("on-foot"), imageAlt: `${alt}, worn`, label: "On Foot" });
  return {
    image: gallery[0].image,
    imageAlt: alt,
    media: {
      gallery,
      video: `${SHOE_MEDIA}/${slug}.mp4`,
      onFootVideo: onFoot ? `${SHOE_MEDIA}/${slug}-on-foot.mp4` : undefined,
      cutout: views === TURNTABLE,
    },
  };
}

export type Product = {
  id: string;
  category: Category;
  collection: string;
  tag: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  material: string;
  swatches: string[];
  /** DRAFT copy for review: label/value rows on the product page. */
  specs?: [label: string, value: string][];
  /** Real photos and video; products without it still use the AI image. */
  media?: ProductMedia;
  addedOrder: number;
};

/** Leather tones offered across the range, keyed by swatch hex. */
export const TONES: Record<string, { name: string; short: string }> = {
  "#8E431E": { name: "Chestnut Cognac", short: "Chestnut" },
  "#3B251E": { name: "Espresso Brown", short: "Espresso" },
  "#1C1A19": { name: "Midnight Onyx", short: "Onyx" },
  "#5E583A": { name: "Highland Olive Tan", short: "Olive Tan" },
  "#4A1C22": { name: "Oxblood Burgundy", short: "Oxblood" },
  "#1F2A44": { name: "Navy Suede", short: "Navy" },
  "#B5773F": { name: "Saddle Tan", short: "Tan" },
  "#9B1B1E": { name: "Crimson Red", short: "Red" },
  "#E0B020": { name: "Mustard Yellow", short: "Yellow" },
  "#6B3FA0": { name: "Violet Purple", short: "Purple" },
  "#22304F": { name: "Navy Leather", short: "Navy" },
};

/** Size runs per category, chosen on the product page and recorded on the quote line. */
export const SIZE_RUNS: Record<Category, { label: string; sizes: string[] }> = {
  shoes: { label: "UK Size", sizes: ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"] },
  jackets: { label: "Chest Size", sizes: ["S", "M", "L", "XL", "XXL"] },
  canine: { label: "Size", sizes: ["S", "M", "L", "XL"] },
};

/** Product detail page. */
export const productHref = (p: Pick<Product, "id">) => `/products/${p.id}`;

export const CATEGORY_LABELS: Record<Category, string> = {
  shoes: "Footwear",
  canine: "Dog Harnesses & Leads",
  jackets: "Jackets",
};

/** Contract line whose category page lists a product category. */
const CATEGORY_ARTICLE: Record<Category, string> = { shoes: "CH-101", canine: "CH-204", jackets: "CH-308" };

/** Category page listing products of this category. */
export const categoryHref = (c: Category) => articleHref(CATEGORY_ARTICLE[c]);

/** Products listed on a contract line's category page. */
export const lineProducts = (code: string) => PRODUCTS.filter((p) => CATEGORY_ARTICLE[p.category] === code);

export const PRODUCTS: Product[] = [
  {
    id: "kensington-derby",
    category: "shoes",
    collection: "Footwear",
    tag: "Goodyear Welted",
    name: "The Kensington Derby",
    description: "Rich brown Tuscan calf derby with a brogued cap toe and an oil-treated, water-resistant sole.",
    ...shoeMedia("kensington-derby", "Kensington Derbies in rich brown calfskin with a brogued cap toe and open lacing", PRODUCT_CLIP, true),
    material: "Tuscan Calfskin",
    specs: [
      ["Upper", "Rich brown Tuscan calfskin, brogued cap toe"],
      ["Construction", "Goodyear welted, hand-lasted in Islamabad"],
      ["Sole", "Oil-treated, water-resistant leather sole"],
      ["Care", "Wax polish monthly; rest on cedar shoe trees"],
    ],
    swatches: ["#3B251E", "#8E431E", "#1C1A19"],
    addedOrder: 3,
  },
  {
    id: "atelier-aviator",
    category: "jackets",
    collection: "Outerwear",
    tag: "Shearling Collar",
    name: "The Aviator Jacket",
    description: "Lambskin shearling collar, heavy antique brass zips, lined in Scottish brushed tartan flannel.",
    image: `${IMG}AB6AXuDw9B1DYr1zv0O3qlgoImwCyHAL8JHpAcaFcO17foVcxznMWSP9tCexImRW0pggNbXU_FseJBmerclqMGXVGsBEsKFNZW3VdjRvvFWVuphgqJmhO3YMbWIllcVa3zeQI6ongVeJCmHJtRzOozp1TVB-G9XrX6Jx3oWLPBoZ3aSxSCNgHl-OPF-0ObzijPLTW-tUWU6tuB7MP8r0UApr42dLoB_uVDF68v-XmKtW3E_whoFVBDX_0K4A`,
    imageAlt: "Atelier Aviator jacket in espresso cowhide with cream shearling collar and antique brass hardware",
    material: "Espresso Cowhide",
    specs: [
      ["Shell", "Espresso cowhide"],
      ["Collar & Lining", "Lambskin shearling collar; brushed tartan flannel lining"],
      ["Hardware", "Heavy antique brass zips"],
      ["Fit", "Made to order; final measurements confirmed by the export desk"],
    ],
    swatches: ["#3B251E", "#1C1A19"],
    addedOrder: 6,
  },
  {
    id: "mayfair-loafer",
    category: "shoes",
    collection: "Footwear",
    tag: "French Calfskin",
    name: "The Mayfair Penny Loafer",
    description: "Burnished espresso French calf with channel soles and brass heel nails for lasting wear.",
    ...shoeMedia("mayfair-loafer", "Mayfair Penny Loafers in burnished espresso calfskin", TURNTABLE),
    material: "French Calfskin",
    specs: [
      ["Upper", "Burnished espresso French calfskin"],
      ["Sole", "Channelled leather sole"],
      ["Heel", "Brass heel nails for lasting wear"],
      ["Care", "Wax polish monthly; resoling through the export desk"],
    ],
    swatches: ["#3B251E", "#8E431E"],
    addedOrder: 2,
  },
  {
    id: "heritage-moto",
    category: "jackets",
    collection: "Outerwear",
    tag: "1.4mm Cowhide",
    name: "The Heritage Moto Jacket",
    description: "Diamond quilted articulated shoulders, reinforced kidney panel, and zippered gussets.",
    image: `${IMG}AB6AXuCW0wBuAM5e4hXtcjeg52khrw9L1Cv_0H0lMPv0X_KIXwJ5CkF_XdRLd4UrKSfrKSjXxLb3jtHIEhG6E8yrY_p90RZOaDw1NWpYo0qKDOir9oAOIAvR7-rgv1koNkSnQbqrY8jPI_8mNn6prbRGXPvL8MQIiW0AbWXdrzX-_C4iyOl8_w-QYaO1YJC7Nr1d8-DVKXXMOtBRBjRNDmMUlL6omV6vrk4FjuzIesItUefzoM7Eydfzlsc1`,
    imageAlt: "Heritage Moto jacket in oiled midnight black cowhide with quilted shoulders and brass asymmetric zip",
    material: "Oiled Cowhide",
    specs: [
      ["Shell", "1.4mm oiled cowhide"],
      ["Construction", "Diamond-quilted articulated shoulders, reinforced kidney panel"],
      ["Details", "Zippered gussets"],
      ["Fit", "Limited batch; size confirmed by the export desk before cutting"],
    ],
    swatches: ["#1C1A19", "#3B251E"],
    addedOrder: 5,
  },
  {
    id: "balmoral-oxford",
    category: "shoes",
    collection: "Footwear",
    tag: "Burnished Calf",
    name: "The Balmoral Oxford",
    description: "Hand-burnished cognac calf with brogue detailing, closed lacing and a bevelled fiddleback waist.",
    ...shoeMedia("balmoral-oxford", "Balmoral Oxfords in burnished cognac calf with brogue detailing and closed lacing", TURNTABLE),
    material: "Burnished Calfskin",
    specs: [
      ["Upper", "Hand-burnished cognac calfskin with brogue detailing"],
      ["Lacing", "Closed Balmoral lacing"],
      ["Sole", "Leather sole with bevelled fiddleback waist"],
      ["Care", "Wax polish monthly; rest on cedar shoe trees"],
    ],
    swatches: ["#8E431E", "#1C1A19"],
    addedOrder: 4,
  },
  // New footwear from our own product media. PLACEHOLDER prices and DRAFT specs: confirm before launch (TODO.md).
  {
    id: "regent-patina-oxford",
    category: "shoes",
    collection: "Footwear",
    tag: "Hand Patina",
    name: "The Regent Patina Oxford",
    description: "Black calf cap-toe oxford with a hand-applied burgundy patina across the vamp and toe.",
    ...shoeMedia("regent-patina-oxford", "Regent Patina Oxford in black calf with a burgundy hand patina", TURNTABLE),
    material: "Patina Calfskin",
    specs: [
      ["Upper", "Black calfskin with hand-applied burgundy patina"],
      ["Style", "Cap-toe oxford, closed lacing"],
      ["Sole", "Black leather sole"],
      ["Care", "Neutral wax polish only, to protect the patina"],
    ],
    swatches: ["#1C1A19", "#4A1C22"],
    addedOrder: 8,
  },
  {
    id: "belgravia-bit-loafer",
    category: "shoes",
    collection: "Footwear",
    tag: "Pebble Grain",
    name: "The Belgravia Bit Loafer",
    description: "Black pebble-grain loafer with a slim metal bit and a stacked tan heel.",
    ...shoeMedia("belgravia-bit-loafer", "Belgravia Bit Loafers in black pebble-grain leather with a metal bit and stacked tan heel", TURNTABLE),
    material: "Pebble-Grain Calf",
    specs: [
      ["Upper", "Black pebble-grain calfskin"],
      ["Detail", "Metal bit across the vamp"],
      ["Heel", "Stacked heel with natural tan edge"],
      ["Care", "Brush off dust; condition monthly"],
    ],
    swatches: ["#1C1A19"],
    addedOrder: 9,
  },
  {
    id: "chelsea-horsebit-loafer",
    category: "shoes",
    collection: "Footwear",
    tag: "Lug Sole",
    name: "The Chelsea Horsebit Loafer",
    description: "Chocolate pebble-grain loafer with a gold-tone horsebit on a cushioned rubber sole.",
    ...shoeMedia("chelsea-horsebit-loafer", "Chelsea Horsebit Loafers in chocolate pebble-grain leather with a gold-tone horsebit and gum rubber sole", TURNTABLE),
    material: "Pebble-Grain Calf",
    specs: [
      ["Upper", "Chocolate pebble-grain calfskin"],
      ["Detail", "Gold-tone horsebit hardware"],
      ["Sole", "Cushioned gum rubber sole"],
      ["Care", "Brush off dust; condition monthly"],
    ],
    swatches: ["#3B251E"],
    addedOrder: 10,
  },
  {
    id: "marylebone-tassel-loafer",
    category: "shoes",
    collection: "Footwear",
    tag: "Burnished Calf",
    name: "The Marylebone Tassel Loafer",
    description: "Burnished brown calf loafer with a tasselled lace and brogued cap toe.",
    ...shoeMedia("marylebone-tassel-loafer", "Marylebone Tassel Loafers in burnished brown calf with tassels and a brogued cap toe", TURNTABLE),
    material: "Burnished Calfskin",
    specs: [
      ["Upper", "Hand-burnished brown calfskin"],
      ["Detail", "Tasselled lace; brogued cap toe"],
      ["Sole", "Black leather sole"],
      ["Care", "Wax polish monthly; rest on cedar shoe trees"],
    ],
    swatches: ["#3B251E", "#8E431E"],
    addedOrder: 11,
  },
  {
    id: "knightsbridge-gusset-brogue",
    category: "shoes",
    collection: "Footwear",
    tag: "Slip-On",
    name: "The Knightsbridge Gusset Brogue",
    description: "Espresso burnished brogue with elastic side gussets: the look of a lace-up, the ease of a slip-on.",
    ...shoeMedia("knightsbridge-gusset-brogue", "Knightsbridge Gusset Brogues in burnished espresso calf with elastic side gussets and brogued toe", TURNTABLE),
    material: "Burnished Calfskin",
    specs: [
      ["Upper", "Hand-burnished espresso calfskin"],
      ["Fastening", "Elastic side gussets, no laces"],
      ["Detail", "Brogued cap toe"],
      ["Care", "Wax polish monthly; rest on cedar shoe trees"],
    ],
    swatches: ["#3B251E"],
    addedOrder: 12,
  },
  {
    id: "soho-crossover-loafer",
    category: "shoes",
    collection: "Footwear",
    tag: "Soft Grain",
    name: "The Soho Crossover Loafer",
    description: "Unlined-look black grained loafer with a crossover strap and a slim, flexible profile.",
    ...shoeMedia("soho-crossover-loafer", "Soho Crossover Loafers in black grained leather with a crossover strap", TURNTABLE),
    material: "Grained Calfskin",
    specs: [
      ["Upper", "Black grained calfskin"],
      ["Detail", "Crossover saddle strap"],
      ["Sole", "Slim black leather sole"],
      ["Care", "Brush off dust; condition monthly"],
    ],
    swatches: ["#1C1A19"],
    addedOrder: 13,
  },
  {
    id: "windsor-oxblood-oxford",
    category: "shoes",
    collection: "Footwear",
    tag: "Oxblood Calf",
    name: "The Windsor Oxblood Oxford",
    description: "Deep oxblood calf oxford with a clean seamed toe and hand-burnished shading.",
    ...shoeMedia("windsor-oxblood-oxford", "Windsor Oxblood Oxfords in deep burgundy burnished calf with closed lacing", TURNTABLE),
    material: "Burnished Calfskin",
    specs: [
      ["Upper", "Oxblood calfskin, hand-burnished"],
      ["Style", "Oxford, closed lacing"],
      ["Sole", "Black leather sole"],
      ["Care", "Burgundy or neutral wax polish monthly"],
    ],
    swatches: ["#4A1C22"],
    addedOrder: 14,
  },
  {
    id: "hampstead-two-tone-oxford",
    category: "shoes",
    collection: "Footwear",
    tag: "Suede & Calf",
    name: "The Hampstead Two-Tone Oxford",
    description: "Chocolate suede quarters paired with a polished cognac calf cap toe and heel.",
    ...shoeMedia("hampstead-two-tone-oxford", "Hampstead Two-Tone Oxfords with chocolate suede quarters and a polished cognac calf cap toe", TURNTABLE),
    material: "Suede & Calfskin",
    specs: [
      ["Upper", "Chocolate suede with polished cognac calf cap and heel"],
      ["Style", "Cap-toe oxford, closed lacing"],
      ["Sole", "Black leather sole"],
      ["Care", "Suede brush and protector spray; wax the calf panels"],
    ],
    swatches: ["#3B251E", "#8E431E"],
    addedOrder: 15,
  },
  {
    id: "holborn-suede-derby",
    category: "shoes",
    collection: "Footwear",
    tag: "Navy Suede",
    name: "The Holborn Suede Derby",
    description: "Navy suede cap-toe derby with open lacing: dressed up or down, from tailoring to chinos.",
    ...shoeMedia("holborn-suede-derby", "Holborn Suede Derbies in navy suede with a cap toe and open lacing", PRODUCT_CLIP, true),
    material: "Calf Suede",
    specs: [
      ["Upper", "Navy calf suede"],
      ["Style", "Cap-toe derby, open lacing"],
      ["Sole", "Black leather sole"],
      ["Care", "Suede brush and protector spray"],
    ],
    swatches: ["#1F2A44"],
    addedOrder: 16,
  },
  {
    id: "whitehall-cap-toe-oxford",
    category: "shoes",
    collection: "Footwear",
    tag: "Box Calf",
    name: "The Whitehall Cap-Toe Oxford",
    description: "The black cap-toe oxford every wardrobe needs: polished box calf and closed lacing.",
    ...shoeMedia("whitehall-cap-toe-oxford", "Whitehall Cap-Toe Oxfords in polished black box calf", PRODUCT_CLIP, true, true),
    material: "Box Calf",
    specs: [
      ["Upper", "Polished black box calf"],
      ["Style", "Cap-toe oxford, closed lacing"],
      ["Sole", "Black leather sole"],
      ["Care", "Black wax polish monthly; rest on cedar shoe trees"],
    ],
    swatches: ["#1C1A19"],
    addedOrder: 17,
  },
  {
    id: "temple-wholecut-oxford",
    category: "shoes",
    collection: "Footwear",
    tag: "Wholecut",
    name: "The Temple Wholecut Oxford",
    description: "A plain-toe black oxford with clean lines and a high polish for formal dress.",
    ...shoeMedia("temple-wholecut-oxford", "Temple Plain-Toe Oxfords in polished black calf", PRODUCT_CLIP),
    material: "Polished Calf",
    specs: [
      ["Upper", "Polished black calfskin"],
      ["Style", "Plain-toe oxford, closed lacing"],
      ["Sole", "Black leather sole"],
      ["Care", "Black wax polish monthly; rest on cedar shoe trees"],
    ],
    swatches: ["#1C1A19"],
    addedOrder: 18,
  },
  {
    id: "ranger-tan-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Padded Chest Plate",
    name: "The Ranger Harness",
    description: "Tan genuine leather Y-harness with a padded chest plate, adjustable neck and girth straps and a nickel D-ring.",
    ...dogMedia("ranger-tan-harness", "Ranger dog harness in tan leather with a padded chest plate and nickel D-ring", ["front", "angle", "detail"], true),
    material: "Tan Leather",
    specs: dogSpecs([["Style", "Y-harness with padded chest plate"], ["Hardware", "Nickel buckles and D-ring"]]),
    swatches: ["#B5773F"],
    addedOrder: 19,
  },
  {
    id: "shepherd-studded-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Studded",
    name: "The Shepherd Studded Harness",
    description: "Black leather harness with a studded chest plate and a German Shepherd badge, made for walking and training.",
    ...dogMedia("shepherd-studded-harness", "Shepherd harness in black leather with a studded chest plate and German Shepherd badge", ["front", "angle", "detail"], true),
    material: "Black Leather",
    specs: dogSpecs([["Style", "Studded chest plate with metal badge"], ["Hardware", "Nickel studs, buckles and D-ring"]]),
    swatches: ["#1C1A19"],
    addedOrder: 20,
  },
  {
    id: "pack-badge-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Dog-Head Badges",
    name: "The Pack Harness",
    description: "Black leather harness lined in yellow, with four dog-head badges across the chest plate.",
    ...dogMedia("pack-badge-harness", "Pack harness in black leather with yellow lining and four dog-head badges", ["front", "angle", "detail"], true),
    material: "Black & Yellow Leather",
    specs: dogSpecs([["Style", "Two-tone chest plate with four badges"], ["Hardware", "Nickel badges and buckles"]]),
    swatches: ["#1C1A19", "#E0B020"],
    addedOrder: 21,
  },
  {
    id: "violet-padded-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Padded Lining",
    name: "The Violet Padded Harness",
    description: "Heavy-duty black leather harness with a soft purple padded lining and adjustable buckles.",
    ...dogMedia("violet-padded-harness", "Heavy-duty black leather dog harness with purple padded lining", ["front", "angle", "detail"], true),
    material: "Black & Purple Leather",
    specs: dogSpecs([["Style", "Strap harness with padded lining"], ["Hardware", "Nickel roller buckles and D-ring"]]),
    swatches: ["#1C1A19", "#6B3FA0"],
    addedOrder: 22,
  },
  {
    id: "concho-padded-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Concho",
    name: "The Concho Harness",
    description: "Dark brown padded harness with contrast stitching and a decorative concho at the chest.",
    ...dogMedia("concho-padded-harness", "Concho harness in dark brown padded leather with contrast stitching and a chest concho", ["front", "angle", "detail"]),
    material: "Brown Leather",
    specs: dogSpecs([["Style", "Padded Y-harness with chest concho"], ["Hardware", "Nickel buckles and D-ring"]]),
    swatches: ["#3B251E"],
    addedOrder: 23,
  },
  {
    id: "classic-padded-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Tan Lining",
    name: "The Classic Padded Harness",
    description: "Black leather Y-harness lined in tan, with a padded chest plate and nickel hardware.",
    ...dogMedia("classic-padded-harness", "Classic padded harness in black leather with tan lining", ["front", "angle", "detail", "side"]),
    material: "Black Leather",
    specs: dogSpecs([["Style", "Padded Y-harness, two-tone"], ["Hardware", "Nickel buckles and D-ring"]]),
    swatches: ["#1C1A19", "#B5773F"],
    addedOrder: 24,
  },
  {
    id: "navy-studded-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Studs & Spikes",
    name: "The Navy Studded Harness",
    description: "Navy leather harness with a studded chest plate and spiked side straps.",
    ...dogMedia("navy-studded-harness", "Navy leather dog harness with a studded chest plate and spiked straps", ["front", "angle", "detail", "side"]),
    material: "Navy Leather",
    specs: dogSpecs([["Style", "Studded chest plate, spiked straps"], ["Hardware", "Nickel studs and spikes"]]),
    swatches: ["#22304F"],
    addedOrder: 25,
  },
  {
    id: "red-panel-spiked-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Brass Spikes",
    name: "The Red Panel Harness",
    description: "Black harness with a red chest panel, brass spikes and studs, and a skull badge.",
    ...dogMedia("red-panel-spiked-harness", "Black leather dog harness with a red chest panel, brass spikes and a skull badge", ["front", "angle", "detail", "side"]),
    material: "Black & Red Leather",
    specs: dogSpecs([["Style", "Two-tone chest panel with badge"], ["Hardware", "Brass spikes, studs and buckles"]]),
    swatches: ["#1C1A19", "#9B1B1E"],
    addedOrder: 26,
  },
  {
    id: "lion-brass-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Lion Badge",
    name: "The Lion Brass Harness",
    description: "Brown leather harness with brass studs and spikes and a lion-head badge at the chest.",
    ...dogMedia("lion-brass-harness", "Brown leather dog harness with brass studs, spikes and a lion-head badge", ["front", "angle", "detail", "side"]),
    material: "Brown Leather",
    specs: dogSpecs([["Style", "Studded chest plate with lion badge"], ["Hardware", "Brass studs, spikes and buckles"]]),
    swatches: ["#8E431E"],
    addedOrder: 27,
  },
  {
    id: "contrast-stitch-harness",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Contrast Stitch",
    name: "The Contrast Stitch Harness",
    description: "Black leather Y-harness with tan padding, white contrast stitching and a ring-mounted chest plate.",
    ...dogMedia("contrast-stitch-harness", "Black leather Y-harness with tan padding and white contrast stitching", ["front", "angle", "detail", "side"]),
    material: "Black Leather",
    specs: dogSpecs([["Style", "Padded Y-harness, contrast stitching"], ["Hardware", "Nickel buckles and D-ring"]]),
    swatches: ["#1C1A19", "#B5773F"],
    addedOrder: 28,
  },
  {
    id: "baron-shield-set",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Harness + Collar",
    name: "The Baron Shield Set",
    description: "Black harness with a shield chest plate and studs, paired with a matching studded collar carrying a nameplate.",
    ...dogMedia("baron-shield-set", "Baron set: black leather harness with shield chest plate and matching studded nameplate collar", ["front", "angle", "detail", "side"]),
    material: "Black Leather",
    specs: dogSpecs([["In the Set", "Harness and matching collar"], ["Hardware", "Nickel shield plate, studs and nameplate"]]),
    swatches: ["#1C1A19"],
    addedOrder: 29,
  },
  {
    id: "sandstone-harness-lead-set",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Harness + Lead",
    name: "The Sandstone Set",
    description: "Tan leather harness with a padded collar section and star rivets, paired with a matching lead.",
    ...dogMedia("sandstone-harness-lead-set", "Sandstone set: tan leather harness with star rivets and matching lead", ["front", "angle", "detail", "side"]),
    material: "Tan Leather",
    specs: dogSpecs([["In the Set", "Harness and matching lead"], ["Hardware", "Star rivets, nickel buckles and snap hook"]]),
    swatches: ["#B5773F"],
    addedOrder: 30,
  },
  {
    id: "sentinel-spiked-collar",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Spiked",
    name: "The Sentinel Spiked Collar",
    description: "Wide black padded collar with nickel spikes and a German Shepherd badge.",
    ...dogMedia("sentinel-spiked-collar", "Sentinel collar in wide black padded leather with nickel spikes and a German Shepherd badge", ["front", "angle", "detail"], true),
    material: "Black Leather",
    specs: dogSpecs([["Style", "Wide padded collar with badge"], ["Hardware", "Nickel spikes, buckle and D-ring"]]),
    swatches: ["#1C1A19"],
    addedOrder: 31,
  },
  {
    id: "crimson-spiked-collar",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Spiked",
    name: "The Crimson Spiked Collar",
    description: "Wide red leather collar, black-lined, with nickel spikes and a D-ring.",
    ...dogMedia("crimson-spiked-collar", "Crimson collar in wide red leather with black lining and nickel spikes", ["front", "angle", "detail"], true),
    material: "Red Leather",
    specs: dogSpecs([["Style", "Wide collar with spikes"], ["Hardware", "Nickel spikes, buckle and D-ring"]]),
    swatches: ["#9B1B1E", "#1C1A19"],
    addedOrder: 32,
  },
  {
    id: "braided-brown-collar",
    category: "canine",
    collection: "Dog Harnesses & Leads",
    tag: "Braided",
    name: "The Braided Collar",
    description: "Brown leather collar with a braided edge, nickel buckle and D-ring.",
    ...dogMedia("braided-brown-collar", "Braided collar in brown leather with a nickel buckle and D-ring", [], true),
    material: "Brown Leather",
    specs: dogSpecs([["Style", "Braided-edge collar"], ["Hardware", "Nickel buckle and D-ring"]]),
    swatches: ["#8E431E"],
    addedOrder: 33,
  },
];

/** [min, max] business days. */
export type DayRange = [number, number];

/** DHL Express air from Islamabad, duties pre-paid. */
export const TRANSIT_DAYS = {
  uk: [3, 5],
  eu: [4, 6],
  us: [4, 6],
} satisfies Record<string, DayRange>;

export function formatDays([min, max]: DayRange) {
  return min === max ? `${min}` : `${min}–${max}`;
}

/** Products on the home page "Featured Products" grid, in order. */
export const FEATURED_IDS = [
  "kensington-derby",
  "mayfair-loafer",
  "balmoral-oxford",
  "chelsea-horsebit-loafer",
  "ranger-tan-harness",
  "sentinel-spiked-collar",
  "atelier-aviator",
  "heritage-moto",
];

/** Contract line a product belongs to (its MOQ, unit and lead times). */
export const productLine = (p: Pick<Product, "category">) =>
  CONTRACT_ARTICLES.find((a) => a.code === CATEGORY_ARTICLE[p.category])!;

/** Catalogue number of a product within its line, e.g. CH-101-03. */
export function artNo(p: Pick<Product, "id" | "category">) {
  const line = productLine(p);
  const index = lineProducts(line.code).findIndex((o) => o.id === p.id);
  return `${line.code}-${String(index + 1).padStart(2, "0")}`;
}

/** What a quote line refers to: name, code, photo, page and MOQ. Undefined if the item no longer exists. */
export function quoteSubject(item: Pick<QuoteItem, "kind" | "ref">) {
  if (item.kind === "product") {
    const p = PRODUCTS.find((o) => o.id === item.ref);
    if (!p) return undefined;
    const line = productLine(p);
    return {
      code: artNo(p),
      name: p.name,
      image: p.image,
      imageAlt: p.imageAlt,
      cutout: p.media?.cutout ?? false,
      href: productHref(p),
      moq: line.moq,
      unit: line.unit.toLowerCase(),
    };
  }
  const a = CONTRACT_ARTICLES.find((o) => o.code === item.ref);
  if (!a) return undefined;
  const photo = a.gallery?.[0] ?? { image: a.image, imageAlt: a.imageAlt };
  return {
    code: a.code,
    name: `${a.line}: ${a.name}`,
    image: photo.image,
    imageAlt: photo.imageAlt,
    cutout: false,
    href: catalogHref(a.slug),
    moq: a.moq,
    unit: a.unit.toLowerCase(),
  };
}

/** One text line per quote item, for the quote email and WhatsApp. */
export function quoteLines(items: QuoteItem[]) {
  return items.flatMap((item) => {
    const s = quoteSubject(item);
    if (!s) return [];
    const details = item.details.map((d) => `${d.label}: ${d.value}`).join(", ");
    return [`• ${s.code} ${s.name} × ${item.qty} ${s.unit}${details ? ` (${details})` : ""}`];
  });
}

/** wa.me link to the export desk, pre-filled with the quote list (or a general opener when it is empty). */
export function whatsappQuoteLink(items: QuoteItem[]) {
  const lines = quoteLines(items);
  const text = lines.length
    ? `Hello ${BRAND} export desk, please quote factory costing for:\n${lines.join("\n")}`
    : `Hello ${BRAND} export desk, I'd like to discuss a private-label order.`;
  return whatsappLink(text);
}
