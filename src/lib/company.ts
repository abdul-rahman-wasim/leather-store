import { IMG, STOCK } from "./catalog";

/** Factory facts shown on About. DRAFT: facility size, headcount and certificates await confirmation (TODO.md §2, §3). */
export const CREDENTIALS = [
  {
    icon: "domain",
    title: "45,000 SQ FT Facility",
    text: "Dedicated pattern drafting, hydraulic clicker cutting, hide skiving, and two-needle bench stitch floor located at Sector I-9/2 Industrial Area, Islamabad.",
    footnote: "Single-Roof Execution",
  },
  {
    icon: "engineering",
    title: "180+ Master Guild Artisans",
    text: "Multi-generational leatherwrights specialized in Goodyear welt lasting, saddlery awl hand-stitching, French beveling, and anatomical equestrian drafting.",
    footnote: "Zero Casual Outwork",
  },
  {
    icon: "verified_user",
    title: "SEDEX SMETA & ISO 9001",
    text: "4-Pillar SMETA audited working conditions, ethical wages, environmental water recycling, and ISO 9001:2015 audited inspection gates on every lot.",
    footnote: "REACH Chemical Compliant",
  },
  {
    icon: "flight",
    title: "Export Corridors",
    text: "Direct Air Freight via Islamabad Int'l Airport (ISB) to Heathrow (LHR), Frankfurt (FRA), and JFK. Ocean cargo via Port Qasim & Karachi to Tilbury & Rotterdam.",
    footnote: "DDP Customs Pre-Cleared",
  },
];

/** Material and bench standards shown on Home and About. */
export const PROVENANCE = [
  {
    eyebrow: "Raw Material Integrity",
    title: "60-Day Mimosa Immersion",
    text: "Full-grain bovine and equine hides steeped in mimosa, quebracho, and chestnut barks. 100% free of synthetic chromium salts, guaranteeing an earthy bouquet that darkens gracefully over decades.",
    footnote: "REACH Annex XVII Certified",
    image: STOCK.tannery.src,
    alt: STOCK.tannery.alt,
  },
  {
    eyebrow: "Bench Standards",
    title: "Indestructible Saddle Stitch",
    text: "Every harness tension yoke and boot welt is hand-perforated with traditional diamond awls and lock-stitched using twin needles and waxed Irish linen thread. Unbreakable under shear stress.",
    footnote: "10-Year Contract Warranty",
    image: `${IMG}AB6AXuAWU2Bk-NbGiVBXW0-Dw9Nka-Og9TKSYCwDFQupFWedbAAM7ZKKOfjAzE8TxfhxV5A4lvvTrmEHlOS-FN2xzapz8NMSkn78LhQvPKhgjolfV8GLwqxfPgWcep8xTPrc60zDUtx5jZKLf6UJfX8SY13aZhI8ncKo49Y3rF4PliWzkBHGfz_nwhLodxm5cZmd7O9xa74d5_uOwkgITYg9X-AOMougV_9Ipgxmx-9py_0j91PVVyY0YEpK`,
    alt: "Two-needle hand saddle stitching with waxed linen thread on saddle brown leather",
  },
  {
    eyebrow: "Foundry Metallurgy",
    title: "Virgin Sand-Cast Brass",
    text: "D-rings, roller buckles, and trigger snaps poured on-site in Islamabad using virgin brass ingot. Zero toxic lead leaching; mechanical pull rated up to 450 kilograms without deformation.",
    footnote: "Custom Logo Castings Available",
    image: `${IMG}AB6AXuBqEboT7u1wVD02K1gporw9B1xu4ZhqPweWezoYPvYcScHTGaug0ENznwzbxgCFdnofObPqYeHrzNxOxvyK9MqcgELlPRW5nnUGIw8uL_oMGxMsKqy0JUK-lfsb077gBqta3PhyxrRZsFdQQVPA8cR9V12i_HBG-rl6YAGcC3y-K6BjEU_-AzZmgWqvvBrkmE4u3LuiORiUgDEoEnlE_GLAeAWDvYWgr1-kHUFrH1bI3jLpfV-w3EF5`,
    alt: "Foundry craftsman pouring molten brass into sand casting molds",
  },
];

/** Certificates named on Home and in the footer. DRAFT until confirmed (TODO.md §2). */
export const CERTIFICATES = [
  { short: "SEDEX", name: "Sedex SMETA" },
  { short: "ISO 9001", name: "ISO 9001:2015" },
  { short: "REACH", name: "REACH" },
];
