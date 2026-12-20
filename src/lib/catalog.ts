import { imgUrl } from "./images";

export type Category = "shoes" | "canine" | "jackets";
export type Currency = "USD" | "GBP";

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

/** wa.me link to the export desk, pre-filled with the RFQ articles (or a general opener when none are attached). */
export function whatsappRfqLink(codes: string[]) {
  const items = CONTRACT_ARTICLES.filter((a) => codes.includes(a.code));
  const text = items.length
    ? `Hello ${BRAND} export desk, please quote factory costing for:\n${items
        .map((a) => `• ${a.code} ${a.name} (MOQ ${a.moq} ${a.unit})`)
        .join("\n")}`
    : `Hello ${BRAND} export desk, I'd like to discuss a contract manufacturing order.`;
  return whatsappLink(text);
}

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

export const articleHref = (code: string) => `/articles/${code.toLowerCase()}`;

export type ContractArticle = {
  code: string;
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
  /** Category this line is filed under on /categories, e.g. "Footwear". */
  line: string;
  /** Material or finish choices shown on category cards. */
  options: [label: string, value: string];
  /** Workshop photo of the line, used on /categories, /workshop and the article page. */
  workshop: { image: string; imageAlt: string };
  /** Caption for the home page "Live Bench Production" strip; lines without one are left out of it. */
  bench?: { label: string; caption: string };
  /** Full article page content; lines without it get a page built from the fields above. */
  detail?: ArticleDetail;
  /** Real photos/clips for the article page gallery, replacing the workshop + finished AI images there. */
  gallery?: (MediaImage & { video?: string })[];
};

/** A selectable finish on an article page; `swatch` is a theme background utility. */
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
    bench: { label: "Footwear", caption: "Hand-Welting Goodyear Boots on Wooden Lasts" },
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
    line: "Canine & Equestrian",
    name: "Canine Ergonomic Y-Harness",
    division: "K-9 & Tack",
    description:
      "Heavyweight Sedgwick-tanned English bridle leather, padded lambskin sternum guard, and solid sand-cast English brass hardware rated to 450 kg pull.",
    moq: 50,
    unit: "Units",
    unitPrice: 38,
    image: `${IMG}AB6AXuCjp1yyAQjqG3l7TZRzmYwTLZVEg-5SWzq3MAZY2LtilfhkF6_v6NdhreY6OQhUQJmmq2pVn10Rt1foSnqRi5VTTwVUNhUK_YBFj8Oljg__ifOY4o67Z3uZtYO-O3vcuiHlaezYek120YlrgiWduZr8-iaIqNElrWqnQ4NZL0rMrUKadZsTOPXpuV6B38Tv0m86VJcDAm1lwl4SK7zbfzyXJ2GQaLeJcc0r2U7DpN9yFE6DP6U9xxVj`,
    imageAlt: "Sporting dog wearing a saddle cognac bridle leather harness with brass hardware",
    specs: [
      ["Sample Lead Time", "7 Business Days"],
      ["Production Lead Time", "25–30 Days"],
      ["Private Branding", "Brass Buckle Casting & Blind Stamp"],
    ],
    sample: "Bridle Leather & Hardware",
    options: ["Leather Options", "English Bridle, Latigo, Waxed Harness"],
    workshop: {
      image: `${IMG}AB6AXuDh45-vTSqDz4GTlksj2pXq8kb1C_wOWT3P7AOv-RIoqMacCSqTXD2NYCm7lN2m13j7nDVyxx5ku5SdKEv_CkqUPHigqgnCCRpfKUpWBA0IrfW2MvAaf3kijtycCnk68M3VGNYrud5NUKyO1HuLQUUV6ankqYB9TyostV3XxS_HakY4ArndvY4r7WnxkBM4J4yE5IMtSjRc9T_VF6pGef7qk8hIwbmHO35MQNcbd_o`,
      imageAlt: "Bridle leather canine Y-harness clamped in a wooden stitching pony beside waxed linen thread, stitching awls and sand-cast brass D-rings",
    },
    bench: { label: "Canine Tack", caption: "Two-Needle Saddle Stitching Bridle Harnesses" },
    detail: {
      title: "Anatomical Bridle Leather Canine Y-Harness",
      intro:
        "Engineered for unrestricted scapular articulation. Cut from 4.2mm full-grain vegetable-tanned bridle butt and hand-stitched with waxed Irish linen.",
      badges: [
        { icon: "verified", label: "REACH Compliant" },
        { icon: "fitness_center", label: "450kg Tensile Rated" },
      ],
      gallery: [
        {
          label: "Saddle Stitch",
          image: `${IMG}AB6AXuDagXI_GNv9YhKT8Ve2FoEnAjtsT2w8u8WvRvLEggKjae5zS08hmOdquozMzWTo1IUbJoiUZuFLkHY_f8HD4s5lC2LO0ZvTK3zNxEZrJjsLIOON43w-BByFwSzyOwgHhwphDLPbgjHxLDLwfKxju-vML3rKRb4BfIWQWBUSU7Kvwrw6TzRj9js62uwbjUSY4cP55FZGQpkxYpzYiYcfE2aJR1M6o1wUvV1jdtpsGOM`,
          imageAlt: "Macro view of two-needle hand saddle stitching with waxed linen thread along a thick cognac bridle leather edge",
        },
        {
          label: "Brass Foundry",
          image: `${IMG}AB6AXuBjfQFSbKSBSQIV9j-FCF1pFm75ZWFmexfU-VgOosd15vsuOhZrLYrYX48SmQgIlWpVOyMW2dQuQqg5b2sIr684dMHjjTi-A6H4-wlf-INx9g8XuukXTtti9niwCqjfB6VlSD4KuepcUIL2NLr6M5Na0p3EW_mOrMRgS9sl8wncFIxKziQZ5RVpiKT3eY3CRUJQYyy3RsGIs4EH5hIKI5yuB1-dn_POn9V3UfwIXLk`,
          imageAlt: "Sand-cast antique brass D-ring and roller buckle riveted to a dark espresso bridle leather strap",
        },
      ],
      leathers: [
        { name: "Cognac", swatch: "bg-secondary" },
        { name: "Espresso", swatch: "bg-primary-container" },
        { name: "Forest Bark", swatch: "bg-tertiary-container" },
      ],
      hardware: [
        { name: "Sand-Cast Antique Brass", swatch: "bg-secondary-container" },
        { name: "Brushed Nickel", swatch: "bg-surface-dim" },
      ],
      privateLabel: ["deboss", "brass"],
      techSpecs: [
        ["Hide Grade", "4.2mm Full-Grain Bridle Butt"],
        ["Tannage", "Oak-Bark & Mimosa Pit Tanned"],
        ["Stitching", "7 SPI Two-Needle Waxed Linen"],
        ["Hardware Tensile", "450kg Certified Pull Load"],
        ["Edge Treatment", "3-Stage Beeswax & Tokonole Burnish"],
      ],
      sizing: {
        columns: ["Size", "Neck Circumference", "Chest Girth", "Strap Width", "D-Ring Gauge"],
        rows: [
          ["S", "32 – 40 cm", "44 – 56 cm", "18 mm", "4.0 mm"],
          ["M", "38 – 48 cm", "54 – 68 cm", "22 mm", "4.5 mm"],
          ["L", "46 – 58 cm", "66 – 84 cm", "25 mm", "5.0 mm"],
          ["XL", "54 – 68 cm", "80 – 102 cm", "28 mm", "5.5 mm"],
        ],
      },
      provenance: [
        {
          icon: "eco",
          title: "LWG Gold-Rated Hides",
          text: "Every butt is traceable to a batch-certified tannery lot, with zero heavy-metal runoff.",
        },
        {
          icon: "handyman",
          title: "Two-Needle Saddle Stitch",
          text: "Lock-stitched by hand at 7 stitches per inch; if one loop abrades, the remaining seam holds under load.",
        },
        {
          icon: "hardware",
          title: "Sand-Cast Brass Foundry",
          text: "Solid non-welded D-rings and roller buckles individually tension-tested to 450kg prior to assembly.",
        },
        {
          icon: "qr_code_2",
          title: "Islamabad Batch Ledger",
          text: "Each production run is serialized with craftsman initials, hide lot number, and tensile test certificate.",
        },
      ],
    },
  },
  {
    code: "CH-308",
    line: "Outerwear",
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
    bench: { label: "Outerwear", caption: "Pattern Cutting & Shearling Collar Assembly" },
  },
  {
    code: "CH-412",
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
    bench: { label: "Small Goods", caption: "Beeswax Edge Burnishing Belts & Watch Straps" },
  },
  {
    code: "CH-515",
    line: "Luggage",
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

export const HARNESS_SLUG = "highlands-ergonomic-harness";

export function formatPrice(usd: number, gbp: number, currency: Currency) {
  const value = currency === "USD" ? usd : gbp;
  const symbol = currency === "USD" ? "$" : "£";
  return `${symbol}${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** A photo on a product or article page; `label` names the angle in the thumbnail strip. */
export type MediaImage = { image: string; imageAlt: string; label: string };

/** Our own product photography and video, rendered into public/media (see TODO.md for the build script notes). */
export type ProductMedia = {
  gallery: MediaImage[];
  /** Turntable or product clip, also played on the shop card on hover. */
  video: string;
  /** On-foot clip shown on the product page when we have one. */
  onFootVideo?: string;
  /** Product shot on pure white: shown uncropped and blended into the card background. */
  cutout: boolean;
};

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
  priceUsd: number;
  priceGbp: number;
  image: string;
  imageAlt: string;
  material: string;
  swatches: string[];
  stock: string;
  commission?: boolean;
  /** DRAFT copy for review: label/value rows on the product page. */
  specs?: [label: string, value: string][];
  /** Dedicated page that overrides the generic /products/<id> route. */
  href?: string;
  /** Real photos and video; products without it still use the AI image. */
  media?: ProductMedia;
  addedOrder: number;
};

/** Leather tones offered across the retail range, keyed by swatch hex. */
export const TONES: Record<string, { name: string; short: string }> = {
  "#8E431E": { name: "Chestnut Cognac", short: "Chestnut" },
  "#3B251E": { name: "Espresso Brown", short: "Espresso" },
  "#1C1A19": { name: "Midnight Onyx", short: "Onyx" },
  "#5E583A": { name: "Highland Olive Tan", short: "Olive Tan" },
  "#4A1C22": { name: "Oxblood Burgundy", short: "Oxblood" },
  "#1F2A44": { name: "Navy Suede", short: "Navy" },
};

/** Size runs per category, chosen on the product page and recorded on the cart line. */
export const SIZE_RUNS: Record<Category, { label: string; sizes: string[] }> = {
  shoes: { label: "UK Size", sizes: ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"] },
  jackets: { label: "Chest Size", sizes: ["S", "M", "L", "XL", "XXL"] },
  canine: { label: "Harness Size", sizes: ["S", "M", "L"] },
};

/** Product detail page: a dedicated route (`href`), the generic /products/<id> page for footwear, or none. */
export const productHref = (p: Pick<Product, "id" | "href" | "category">) =>
  p.href ?? (p.category === "shoes" ? `/products/${p.id}` : undefined);

/** Shop sub-routes: /shop/<filter>. */
export const SHOP_FILTERS = ["shoes", "canine", "jackets", "preview"] as const;

export const CATEGORY_LABELS: Record<Category, string> = {
  shoes: "Footwear",
  canine: "Canine Field",
  jackets: "Outerwear",
};

export const PRODUCTS: Product[] = [
  {
    id: "kensington-derby",
    category: "shoes",
    collection: "Footwear",
    tag: "Goodyear Welted",
    name: "The Kensington Derby",
    description: "Rich brown Tuscan calf derby with a brogued cap toe and an oil-treated, water-resistant sole.",
    priceUsd: 420,
    priceGbp: 340,
    ...shoeMedia("kensington-derby", "Kensington Derbies in rich brown calfskin with a brogued cap toe and open lacing", PRODUCT_CLIP, true),
    stock: "In Stock • Ready to Ship",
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
    id: "highlands-harness",
    category: "canine",
    collection: "Canine Field",
    tag: "Bridle Hide",
    name: "The Highlands Harness",
    description: "English bridle hide anatomically shaped to avoid chest pressure with solid sand-cast brass.",
    priceUsd: 165,
    priceGbp: 135,
    image: `${IMG}AB6AXuCXkYiPtyRSZSXVNGOE7xwNvPmonfTi5ISINM9Cz9vUa0XCezmv1inMS9z-R26IyeizG7pm_q1iMky9Q9mmdgm1RObYlxI6enjoyH5RUBw-GT83xpowU_gpLgcW7jXwux1BcTQFa7OTg-GMA6j_QNm5MMwnYR_gNDcsM8iGGCXilIZyjZh2BwION7_DXtXsX6ak7VrcfDBeB6wax6xEZfawDgqo9iC4iEswiaWIChjnvcU0meOhZDWW`,
    imageAlt: "Highlands Ergonomic Canine Harness in chestnut bridle leather with antique brass hardware on Scottish tweed",
    stock: "Bespoke Debossing",
    material: "Tuscan Saddle Hide",
    swatches: ["#8E431E", "#3B251E", "#5E583A"],
    href: `/products/${HARNESS_SLUG}`,
    addedOrder: 8,
  },
  {
    id: "atelier-aviator",
    category: "jackets",
    collection: "Outerwear",
    tag: "Shearling Collar",
    name: "The Aviator Jacket",
    description: "Lambskin shearling collar, heavy antique brass zips, lined in Scottish brushed tartan flannel.",
    priceUsd: 980,
    priceGbp: 795,
    image: `${IMG}AB6AXuDw9B1DYr1zv0O3qlgoImwCyHAL8JHpAcaFcO17foVcxznMWSP9tCexImRW0pggNbXU_FseJBmerclqMGXVGsBEsKFNZW3VdjRvvFWVuphgqJmhO3YMbWIllcVa3zeQI6ongVeJCmHJtRzOozp1TVB-G9XrX6Jx3oWLPBoZ3aSxSCNgHl-OPF-0ObzijPLTW-tUWU6tuB7MP8r0UApr42dLoB_uVDF68v-XmKtW3E_whoFVBDX_0K4A`,
    imageAlt: "Atelier Aviator jacket in espresso cowhide with cream shearling collar and antique brass hardware",
    stock: "Made to Order • 14 Days",
    material: "Espresso Cowhide",
    specs: [
      ["Shell", "Espresso cowhide"],
      ["Collar & Lining", "Lambskin shearling collar; brushed tartan flannel lining"],
      ["Hardware", "Heavy antique brass zips"],
      ["Fit", "Made to order; final measurements confirmed by the export desk"],
    ],
    swatches: ["#3B251E", "#1C1A19"],
    commission: true,
    addedOrder: 6,
  },
  {
    id: "mayfair-loafer",
    category: "shoes",
    collection: "Footwear",
    tag: "French Calfskin",
    name: "The Mayfair Penny Loafer",
    description: "Burnished espresso French calf with channel soles and brass heel nails for lasting wear.",
    priceUsd: 395,
    priceGbp: 320,
    ...shoeMedia("mayfair-loafer", "Mayfair Penny Loafers in burnished espresso calfskin", TURNTABLE),
    stock: "In Stock",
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
    id: "edinburgh-field-set",
    category: "canine",
    collection: "Canine Field",
    tag: "Includes Lead",
    name: "Edinburgh Field Set",
    description: "Waxed saddle harness paired with matching 6ft lead and debossed brass hardware.",
    priceUsd: 195,
    priceGbp: 160,
    image: `${IMG}AB6AXuDOAeIAzbBXmp5WmhhvdfzrdEOPYjVdgmaHicQqlRik7lPiKO1nuiz0gY9RVv2Fr4q7crgI8CKCpB41AtqzHGhFRu9nAvhdzmeXTrlDcJ7vRql3i0lY9uT15EQo4RXu8lwSKjhxkrq6yGXOTEKf9u_8kZ-4El0FKJZdrkPez_gm4NPLAJQXzYeCHqMsfurmfkmC4lT9i3-gmUrt09ZEt3_r27JZXzYN36J1Yoa00GCNPxpjuEYY_uZq`,
    imageAlt: "Edinburgh Field harness and matching six-foot lead in chestnut cognac leather on a dark wood table",
    stock: "Complete Set",
    material: "Waxed Bridle Leather",
    specs: [
      ["Leather", "Waxed bridle leather, hand-edged and burnished"],
      ["In the Set", "Saddle harness with matching 6ft lead"],
      ["Hardware", "Debossed solid brass"],
      ["Care", "Wipe after wet walks; condition with beeswax balm monthly"],
    ],
    swatches: ["#8E431E", "#5E583A"],
    addedOrder: 7,
  },
  {
    id: "heritage-moto",
    category: "jackets",
    collection: "Outerwear",
    tag: "1.4mm Cowhide",
    name: "The Heritage Moto Jacket",
    description: "Diamond quilted articulated shoulders, reinforced kidney panel, and zippered gussets.",
    priceUsd: 890,
    priceGbp: 720,
    image: `${IMG}AB6AXuCW0wBuAM5e4hXtcjeg52khrw9L1Cv_0H0lMPv0X_KIXwJ5CkF_XdRLd4UrKSfrKSjXxLb3jtHIEhG6E8yrY_p90RZOaDw1NWpYo0qKDOir9oAOIAvR7-rgv1koNkSnQbqrY8jPI_8mNn6prbRGXPvL8MQIiW0AbWXdrzX-_C4iyOl8_w-QYaO1YJC7Nr1d8-DVKXXMOtBRBjRNDmMUlL6omV6vrk4FjuzIesItUefzoM7Eydfzlsc1`,
    imageAlt: "Heritage Moto jacket in oiled midnight black cowhide with quilted shoulders and brass asymmetric zip",
    stock: "Limited Batch",
    material: "Oiled Cowhide",
    specs: [
      ["Shell", "1.4mm oiled cowhide"],
      ["Construction", "Diamond-quilted articulated shoulders, reinforced kidney panel"],
      ["Details", "Zippered gussets"],
      ["Fit", "Limited batch; size confirmed by the export desk before cutting"],
    ],
    swatches: ["#1C1A19", "#3B251E"],
    commission: true,
    addedOrder: 5,
  },
  {
    id: "balmoral-oxford",
    category: "shoes",
    collection: "Footwear",
    tag: "Burnished Calf",
    name: "The Balmoral Oxford",
    description: "Hand-burnished cognac calf with brogue detailing, closed lacing and a bevelled fiddleback waist.",
    priceUsd: 450,
    priceGbp: 365,
    ...shoeMedia("balmoral-oxford", "Balmoral Oxfords in burnished cognac calf with brogue detailing and closed lacing", TURNTABLE),
    stock: "In Stock",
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
  {
    id: "city-minimalist",
    category: "canine",
    collection: "Canine Field",
    tag: "Lightweight",
    name: "The City Minimalist Harness",
    description: "Clean streamlined cut with soft leather lining and quick-release hardware.",
    priceUsd: 140,
    priceGbp: 110,
    image: `${IMG}AB6AXuA86ul4TctVM8KJEI6POmcqXr-M1Almb26foSJMFn3wychq6ZpL1qrNuEmKWYNmoMQX2A2feChcf6grQixW9LzhAOaWBXNuNmtROTWN_s2q9mo0c0tGG3KMmN7_IzyIV5MoxRbZP7OAEkYAp_PqOvCnayKeXhqvvAJDIoQHsC64ZTWPQehdhbIihJwPmj_au0B56VsQ3zXVUxxoge8s18ORZbo5qUreD8AJVcXx-Uv35ksBQ-Em8evv`,
    imageAlt: "City Minimalist dog harness in olive tan leather with polished nickel hardware on natural linen",
    stock: "Ready for Dispatch",
    material: "Olive Tan Leather",
    specs: [
      ["Leather", "Olive tan leather with soft leather lining"],
      ["Cut", "Clean, streamlined city harness"],
      ["Hardware", "Quick-release buckle"],
      ["Care", "Wipe clean; condition with beeswax balm monthly"],
    ],
    swatches: ["#5E583A", "#1C1A19"],
    addedOrder: 1,
  },
  // New footwear from our own product media. PLACEHOLDER prices and DRAFT specs: confirm before launch (TODO.md).
  {
    id: "regent-patina-oxford",
    category: "shoes",
    collection: "Footwear",
    tag: "Hand Patina",
    name: "The Regent Patina Oxford",
    description: "Black calf cap-toe oxford with a hand-applied burgundy patina across the vamp and toe.",
    priceUsd: 465,
    priceGbp: 375,
    ...shoeMedia("regent-patina-oxford", "Regent Patina Oxford in black calf with a burgundy hand patina", TURNTABLE),
    stock: "In Stock",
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
    priceUsd: 385,
    priceGbp: 310,
    ...shoeMedia("belgravia-bit-loafer", "Belgravia Bit Loafers in black pebble-grain leather with a metal bit and stacked tan heel", TURNTABLE),
    stock: "In Stock",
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
    priceUsd: 375,
    priceGbp: 300,
    ...shoeMedia("chelsea-horsebit-loafer", "Chelsea Horsebit Loafers in chocolate pebble-grain leather with a gold-tone horsebit and gum rubber sole", TURNTABLE),
    stock: "In Stock",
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
    priceUsd: 395,
    priceGbp: 320,
    ...shoeMedia("marylebone-tassel-loafer", "Marylebone Tassel Loafers in burnished brown calf with tassels and a brogued cap toe", TURNTABLE),
    stock: "In Stock",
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
    priceUsd: 425,
    priceGbp: 345,
    ...shoeMedia("knightsbridge-gusset-brogue", "Knightsbridge Gusset Brogues in burnished espresso calf with elastic side gussets and brogued toe", TURNTABLE),
    stock: "In Stock",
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
    priceUsd: 365,
    priceGbp: 295,
    ...shoeMedia("soho-crossover-loafer", "Soho Crossover Loafers in black grained leather with a crossover strap", TURNTABLE),
    stock: "In Stock",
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
    priceUsd: 445,
    priceGbp: 360,
    ...shoeMedia("windsor-oxblood-oxford", "Windsor Oxblood Oxfords in deep burgundy burnished calf with closed lacing", TURNTABLE),
    stock: "In Stock",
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
    priceUsd: 455,
    priceGbp: 370,
    ...shoeMedia("hampstead-two-tone-oxford", "Hampstead Two-Tone Oxfords with chocolate suede quarters and a polished cognac calf cap toe", TURNTABLE),
    stock: "In Stock",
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
    priceUsd: 395,
    priceGbp: 320,
    ...shoeMedia("holborn-suede-derby", "Holborn Suede Derbies in navy suede with a cap toe and open lacing", PRODUCT_CLIP, true),
    stock: "In Stock",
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
    priceUsd: 425,
    priceGbp: 345,
    ...shoeMedia("whitehall-cap-toe-oxford", "Whitehall Cap-Toe Oxfords in polished black box calf", PRODUCT_CLIP, true, true),
    stock: "In Stock",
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
    priceUsd: 435,
    priceGbp: 350,
    ...shoeMedia("temple-wholecut-oxford", "Temple Plain-Toe Oxfords in polished black calf", PRODUCT_CLIP),
    stock: "In Stock",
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
];

export type Teaser = {
  id: string;
  stage: string;
  collection: string;
  tag: string;
  name: string;
  description: string;
  estUsd: number;
  estGbp: number;
  status: string;
  image: string;
  imageAlt: string;
};

export const TEASERS: Teaser[] = [
  {
    id: "glen-coe-duffle",
    stage: "Autumn Batch • 30 Units",
    collection: "Travel & Field",
    tag: "2.2mm Pull-Up",
    name: "The Glen Coe Duffle",
    description: "Waxed Scottish cotton lining with solid brass padlock and monogram tag.",
    estUsd: 720,
    estGbp: 580,
    status: "Bench Finalization",
    image: `${IMG}AB6AXuDIxBtvH9EkGPSR0WEtduKz9lXjzjibZm7u19F7byIZGw3p8JtcQalybfTw895e8gy9y6ESAJR6nu1ZULhBMIVlChDy6kJHg3SGidN8rfAqND0Agp8PA_NbG0Pk7tf3JFKYb6psjt2u_kaNjQiP36AbPZqZcEWRVQ78PNZAKdq2GDMvBlcrLEx2XjGxjL7xlQyCpgQCatcUTmJnU0uL_B3Ch2dqrfhmLYGwpWFQFANeVRpweoXcFDWt`,
    imageAlt: "Glen Coe Weekender Duffle in heavy leather with cast brass hardware",
  },
  {
    id: "bridle-belts",
    stage: "Burnishing Phase",
    collection: "Accessories",
    tag: "English Oak Bark",
    name: "Oak-Bark Bridle Belts",
    description: "Hand-beveled edges burnished with organic beeswax and sand-cast brass hardware.",
    estUsd: 180,
    estGbp: 145,
    status: "50 Available",
    image: `${IMG}AB6AXuDp4tCO_dd74PzibM3KKCZ0DV9k2NZRJ4DKoZUZbh6AF-OcPiWevFsdACAQ-6thdnd9sv_sbuOl_Dbj8X6u2TOtTJwSAFKGOGBhOtbw5hS1QxohnMML0ja0EglrcC3xDs9IFc19fskJnBytelB5VvNv4Bc8kMd6undec4IVNTXBLDiFBQwImI1O2ANNzOA_kl-HAE9a8ZZnc6c1xo-YN3jGPiY7z-TSvPLtb0nWXe1zsSi7G96faqPs`,
    imageAlt: "Rolled leather belts with sand-cast brass buckles on an antique workbench",
  },
  {
    id: "valet-folio",
    stage: "Pattern Stage",
    collection: "Everyday Goods",
    tag: "Alcantara Lining",
    name: "The Valet & Tech Folio",
    description: 'Holds up to 14" tablets, fountain pens, and passports with microfiber protection.',
    estUsd: 260,
    estGbp: 210,
    status: "40 Available",
    image: `${IMG}AB6AXuCNQYq7IFe41Oj_nNRmUyjqMF9aTqV6bGL9lleBj6PH5N_vwMDWyQxHAvZHXTi0MdR-2U502QLVkJd1fe3x7ElnFOxwppmp-XJlxuipgb5isHZd7VfJ0ZZhNBrsuViLWlINAIWYAVWSIHYQaSAOHQm2EyTwzWcekZcQ_pfK4d0UWum7qj1yHQ3YuZKlpT6k_YzpBTKF4Cw-IXixYx_1sdlf1PFrQ4jOiWuANZRYS4Aq6E21pnVK1Btk`,
    imageAlt: "Zip-around leather tech folio and matching valet tray on an oak desk",
  },
];

export type CartDetail = { label: string; value: string; highlight?: string };

export type CartItemInput = {
  productId: string;
  name: string;
  collection: string;
  image: string;
  imageAlt: string;
  priceUsd: number;
  priceGbp: number;
  material: string;
  details: CartDetail[];
  blurb?: string;
  editLabel?: { label: string; icon: string };
};

export type CartItem = CartItemInput & { key: string; qty: number };

/** [min, max] business days. */
export type DayRange = [number, number];

/** Islamabad bench time before dispatch, by productId. Anything unlisted ships from stock. */
const MAKE_DAYS: Record<string, DayRange> = {
  "edinburgh-field-set": [2, 3],
  "highlands-harness": [5, 7],
  "highlands-suite": [5, 7],
  "heritage-moto": [10, 14],
  "atelier-aviator": [14, 18],
};
const STOCK_DAYS: DayRange = [1, 2];

/** DHL Express air from Islamabad, duties pre-paid. */
export const TRANSIT_DAYS = {
  uk: [3, 5],
  scot: [4, 6],
  eu: [4, 6],
  us: [4, 6],
} satisfies Record<string, DayRange>;

export function makeDays(productId: string): DayRange {
  return MAKE_DAYS[productId] ?? STOCK_DAYS;
}

/** Bench time for a whole order: it ships together once the slowest piece is finished. */
export function orderMakeDays(productIds: string[]): DayRange {
  return productIds.map(makeDays).reduce<DayRange>((a, b) => [Math.max(a[0], b[0]), Math.max(a[1], b[1])], STOCK_DAYS);
}

export function addDays(a: DayRange, b: DayRange): DayRange {
  return [a[0] + b[0], a[1] + b[1]];
}

export function formatDays([min, max]: DayRange) {
  return min === max ? `${min}` : `${min}–${max}`;
}

export const BALM: CartItemInput = {
  productId: "highlands-balm",
  name: "Highlands Leather Protection Balm & Beeswax Bar",
  collection: "Edinburgh Apothecary Pairing",
  image: `${IMG}AB6AXuBpnQumKhAhjRGUeO2wuqdFv1G3jXJnTjSmNnxieJJgWhHkd4A5tGmhJJ9oIulevA5mgCN52Lcj0s8pVfxs33ZhnTYCJSiwqRn1lX0YZDM4N4JK7X-a3DAJqF2RBLsx0YXMWmP9PSaaEwdxADhRCJFGQR_zLii802yqwTSMLYmnV-w9R2jMxqlmS-xDA0p26-MZHtPZG5H6_9T1HICOipsisJa4HLJn7l_yDiBcygvtwwCoCAglZbfn`,
  imageAlt: "Glass jar of organic Scottish beeswax and lanolin leather protection balm with a wooden spatula",
  priceUsd: 24,
  priceGbp: 20,
  material: "Conditioning Balm",
  details: [],
  blurb: "Organic Scottish beeswax, cold-pressed neatsfoot oil, and highland pine resin. 120ml poured stoneware vessel.",
};

export const RECOMMENDED: CartItemInput[] = [
  {
    productId: "brass-shoehorn",
    name: "Solid Cast Brass Shoehorn",
    collection: "Atelier Accessories",
    image: `${IMG}AB6AXuDqEDjyALtar-TeTGH5Sf1tC-x2GRxxDq-a-BuOykBJVv7a4t8tlj6xC4ZyZL2aafPU-9yk9VNQaO3JruUslZz9VnchfHXryJnwVpxxxM002lAMUHmYAFu49trFL5m53fiBiKyiYebXpSejRwUVFfC7cz7hZZGHAFhqs4kprVHa6JUnkouxR8HbqCHL_JtxpvwTxMtc8XNlhHV-JhkpiFKFdVV3ouMoiHUaeoukQycWIj7s6JSksRkU`,
    imageAlt: `Solid hand-cast heavy brass shoehorn engraved with the ${BRAND} hallmark`,
    priceUsd: 38,
    priceGbp: 30,
    material: "Sand-Cast Brass",
    details: [{ label: "Lanyard", value: "Saddle Leather" }],
  },
  {
    productId: "highland-lead",
    name: "Highland 6ft Walking Lead",
    collection: "The Canine Collection",
    image: `${IMG}AB6AXuAxk5A36q2fRdvzT5L-HTMjn2oYQvsa31vqc2PSK75TM_ZiW2KzBXp1YvtZAWL7axXC2U5wowSjgll4QL9UYWOSSHe4NsBUZka8fVHW3b_v23YZjotRJcyOEw9iEelwqmjUwi4_y7XSKhWVS4NQqBRWQ6Wxz6hWD8mYzJgr7MrK24fBryvwroogaSHsWqfbxJHmuakJh7RVYl_E5EkikGDTaVeKUZ_uhY4nTJVYXYjUnwML4BukfnGH`,
    imageAlt: "Braided bridle leather six-foot dog walking lead with heavy brass trigger clasp coiled on stone",
    priceUsd: 85,
    priceGbp: 70,
    material: "Bridle Leather",
    details: [
      { label: "Color", value: "Cognac Tan" },
      { label: "Length", value: "6ft" },
    ],
  },
];

export const SEED_CART: CartItem[] = [
  {
    key: "seed-harness",
    qty: 1,
    productId: "highlands-harness",
    name: "The Highlands Ergonomic Canine Leather Harness",
    collection: "The Canine Collection",
    image: `${IMG}AB6AXuBdXU0oslp1QbLd8nZI5LA_8qJwPkdLk0UM4nHllE873Ej7DSn6UiFzq29xQYNX8060YLhhwkcavT5CrKX2tr5GdB0EUAJX2OS7s6RDLN_KH_JIBntqS4-soZZcU8bHAycE8YIpNnQqnl4nmQ9feLwO_uLqWwccB8zr2AL4LHhf7B24LbynPn8PRb792dphvSs7-JSsD6wodoOgOaQDqAqlZB05WHHzI9t0QtMxiIKU3huUEDvCuJDI`,
    imageAlt: "Cognac tan hand-stitched bridle leather dog harness with brass hardware on a travertine workbench",
    priceUsd: 165,
    priceGbp: 135,
    material: "Tuscan Saddle Hide",
    details: [
      { label: "Harness Shade", value: "Cognac Tan" },
      { label: "Dimension", value: "Medium (20-28 in)" },
      { label: "Hardware", value: "Brushed Solid Brass" },
      { label: "Blind Deboss", value: "", highlight: "BARNABY" },
    ],
    editLabel: { label: "Edit Monogram", icon: "edit" },
  },
  {
    key: "seed-derby",
    qty: 1,
    productId: "kensington-derby",
    name: "The Kensington Derby Shoe",
    collection: "Mayfair Footwear Edition",
    image: `${IMG}AB6AXuBrkPgu9lwwZsv5ia8QOYth2exUpj8CKX3wqN7tpglE48PZopRAJTym_T2rQFLbLFIAphbMuH3JkYeV_5Z694qDjuGKsbYMX6xEIIscX0JgpHJt-JUdDgDzr5O1T54uMYj6TlJLxjGwY69VY_bkqXrOUUO7sYH6HmWMXpT4J_Ai8BeSLelTehGZi14M2hN2EI9i5gQTgF-hs4vItbwTo4S5v6_klniRcRJwxU4FiX4mgW81s1pe-kch`,
    imageAlt: "Hand-burnished deep chestnut derby shoes in vegetable tanned calfskin on an alabaster and oak plinth",
    priceUsd: 420,
    priceGbp: 340,
    material: "Tuscan Calfskin",
    details: [
      { label: "Hide Burnish", value: "Chestnut Calfskin" },
      { label: "Bespoke Size", value: "43 EU / 10 US" },
      { label: "Welting", value: "Hand-Channeled Goodyear" },
      { label: "Shoe Trees", value: "Solid Aromatic Cedar" },
    ],
  },
  { ...BALM, key: "seed-balm", qty: 1 },
];
